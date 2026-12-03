import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { createRequire } from 'node:module'

const options = Object.fromEntries(process.argv.slice(2).map((argument) => {
  const separator = argument.indexOf('=')
  if (!argument.startsWith('--') || separator < 0) throw new Error(`Invalid option: ${argument}`)
  return [argument.slice(2, separator), argument.slice(separator + 1)]
}))
const projectRoot = path.resolve(options.root ?? process.cwd())
const sourceRoot = path.resolve(projectRoot, options.src ?? 'src')
const localeRoot = path.resolve(projectRoot, options.locales ?? 'src/i18n/locales')
const sourceLanguage = options['source-locale'] ?? 'en-US'
const require = createRequire(path.join(projectRoot, 'package.json'))
let ts
const checkedAttributes = new Set(['alt', 'aria-label', 'aria-description', 'placeholder', 'title', 'value'])
const translatedDataFields = new Set([
  'name', 'nameKey', 'label', 'labelKey', 'title', 'titleKey', 'description', 'descriptionKey',
  'detail', 'detailKey', 'text', 'textKey', 'message', 'messageKey', 'status', 'statusKey',
  'placeholder', 'placeholderKey', 'error', 'errorKey',
])
const issues = []

function addIssue(filePath, node, message) {
  const sourceFile = node.getSourceFile()
  const position = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
  issues.push(`${path.relative(projectRoot, filePath)}:${position.line + 1} ${message}`)
}

function readFlatMessages(value) {
  const messages = new Map()
  for (const [key, entry] of Object.entries(value)) {
    const valueType = typeof entry === 'string' ? 'string' : Array.isArray(entry) ? 'array' : entry === null ? 'null' : typeof entry
    messages.set(key, valueType)
  }
  return messages
}

async function readCatalogs() {
  const localeNames = await readdir(localeRoot, { withFileTypes: true })
  const catalogs = new Map()

  for (const locale of localeNames.filter((entry) => entry.isDirectory()).sort((left, right) => left.name < right.name ? -1 : left.name > right.name ? 1 : 0)) {
    const catalogPath = path.join(localeRoot, locale.name, 'common.json')
    const source = await readFile(catalogPath, 'utf8')
    const content = JSON.parse(source)
    if (!content || typeof content !== 'object' || Array.isArray(content)) {
      issues.push(`${locale.name}/common.json must contain a flat object of translation strings`)
      catalogs.set(locale.name, new Map())
    } else {
      catalogs.set(locale.name, readFlatMessages(content))
    }
  }

  return catalogs
}

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory() && !['node_modules', 'dist', 'build', 'coverage'].includes(entry.name)) {
      files.push(...await collectSourceFiles(entryPath))
    } else if (entry.isFile() && /\.(tsx|ts|jsx|js|html|vue|svelte)$/.test(entry.name)) {
      files.push(entryPath)
    }
  }

  return files.sort((left, right) => left < right ? -1 : left > right ? 1 : 0)
}

function isTranslationCall(node) {
  return ts.isCallExpression(node)
    && (ts.isIdentifier(node.expression) && node.expression.text === 't'
      || ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 't')
}

function checkTranslationKey(filePath, node, key, catalogs) {
  if (!catalogs.get(sourceLanguage).has(key)) {
    addIssue(filePath, node, `Translation key "${key}" is missing from ${sourceLanguage}/common.json`)
  }
}

function isDecorativeText(text) {
  return /^[\p{P}\p{S}\s]+$/u.test(text)
}

function scanSource(filePath, source, catalogs) {
  const extension = path.extname(filePath)
  const scriptKind = extension === '.tsx' ? ts.ScriptKind.TSX
    : extension === '.jsx' ? ts.ScriptKind.JSX
      : extension === '.js' ? ts.ScriptKind.JS : ts.ScriptKind.TS
  const sourceFile = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, scriptKind)

  function visit(node) {
    if (ts.isJsxText(node)) {
      const text = node.text.trim()
      if (text && !isDecorativeText(text)) {
        addIssue(filePath, node, `Hardcoded JSX text: "${text}"`)
      }
    }

    if (ts.isJsxAttribute(node) && checkedAttributes.has(node.name.getText(sourceFile))) {
      const initializer = node.initializer
      if (initializer && ts.isStringLiteral(initializer)) {
        addIssue(filePath, initializer, `Hardcoded ${node.name.getText(sourceFile)} attribute: "${initializer.text}"`)
      } else if (initializer && ts.isJsxExpression(initializer) && initializer.expression
        && (ts.isStringLiteral(initializer.expression) || ts.isNoSubstitutionTemplateLiteral(initializer.expression))) {
        addIssue(filePath, initializer.expression, `Hardcoded ${node.name.getText(sourceFile)} attribute: "${initializer.expression.text}"`)
      }
    }

    if (ts.isJsxExpression(node) && node.expression && !isTranslationCall(node.expression)) {
      if (ts.isStringLiteral(node.expression) || ts.isNoSubstitutionTemplateLiteral(node.expression)) {
        const text = node.expression.text.trim()
        if (text && !isDecorativeText(text)) addIssue(filePath, node.expression, `Hardcoded JSX string: "${text}"`)
      }
    }

    if (isTranslationCall(node) && node.arguments.length > 0 && ts.isStringLiteral(node.arguments[0])) {
      checkTranslationKey(filePath, node, node.arguments[0].text, catalogs)
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)

  const arrays = new Map()
  const mappedArrays = new Set()
  const objects = new Map()
  const renderedObjectFields = new Map()

  function collectArrays(node) {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && ts.isArrayLiteralExpression(node.initializer)) {
      arrays.set(node.name.text, node.initializer)
    }
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer && ts.isObjectLiteralExpression(node.initializer)) {
      objects.set(node.name.text, node.initializer)
    }
    if (ts.isCallExpression(node) && isInsideJsx(node) && ts.isPropertyAccessExpression(node.expression)
      && node.expression.name.text === 'map' && ts.isIdentifier(node.expression.expression)) {
      mappedArrays.add(node.expression.expression.text)
    }
    if (ts.isJsxExpression(node) && node.expression) {
      function collectRenderedFields(expression) {
        if (ts.isPropertyAccessExpression(expression) && ts.isIdentifier(expression.expression)) {
          const objectName = expression.expression.text
          const fieldName = expression.name.text
          if (!renderedObjectFields.has(objectName)) renderedObjectFields.set(objectName, new Set())
          renderedObjectFields.get(objectName).add(fieldName)
        }
        ts.forEachChild(expression, collectRenderedFields)
      }
      collectRenderedFields(node.expression)
    }
    ts.forEachChild(node, collectArrays)
  }

  collectArrays(sourceFile)

  for (const [arrayName, array] of arrays) {
    if (!mappedArrays.has(arrayName)) continue

    for (const element of array.elements) {
      if (ts.isStringLiteral(element)) {
        checkMappedValue(arrayName, 'item', element, element.text, catalogs, filePath)
      } else if (ts.isObjectLiteralExpression(element)) {
        for (const property of element.properties) {
          if (!ts.isPropertyAssignment(property) || !ts.isIdentifier(property.name)
            || !translatedDataFields.has(property.name.text) || !ts.isStringLiteral(property.initializer)) continue
          checkMappedValue(arrayName, property.name.text, property.initializer, property.initializer.text, catalogs, filePath)
        }
      }
    }
  }

  for (const [objectName, fieldNames] of renderedObjectFields) {
    const object = objects.get(objectName)
    if (!object) continue

    for (const property of object.properties) {
      if (!ts.isPropertyAssignment(property) || !ts.isIdentifier(property.name)
        || !fieldNames.has(property.name.text) || !ts.isStringLiteral(property.initializer)) continue
      checkMappedValue(objectName, property.name.text, property.initializer, property.initializer.text, catalogs, filePath)
    }
  }
}

function isInsideJsx(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (ts.isJsxExpression(parent)) return true
    if (ts.isSourceFile(parent)) return false
  }
  return false
}

function checkMappedValue(arrayName, fieldName, node, value, catalogs, filePath) {
  if (!catalogs.get(sourceLanguage).has(value)) {
    addIssue(filePath, node, `Mapped UI value "${value}" in ${arrayName}.${fieldName} is not a translation key`)
  }
}

function scanMarkup(filePath, source, catalogs) {
  const extension = path.extname(filePath)
  let templates = [{ content: source, offset: 0 }]

  if (extension === '.vue') {
    templates = [...source.matchAll(/<template\b[^>]*>([\s\S]*?)<\/template>/gi)].map((match) => ({
      content: match[1],
      offset: (match.index ?? 0) + match[0].indexOf(match[1]),
    }))
    if (templates.length === 0) {
      issues.push(`${path.relative(projectRoot, filePath)} has no <template> block to scan`)
      return
    }
  }

  for (const template of templates) {
    const content = template.content
      .replace(/<!--[\s\S]*?-->/g, (block) => preserveLines(block))
      .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, (block) => preserveLines(block))

    for (const match of content.matchAll(/(?:\$t|t)\(\s*(['"])(.*?)\1\s*\)|(['"])([^'"]+)\3\s*\|\s*translate/g)) {
      const key = match[2] ?? match[4]
      checkMarkupKey(filePath, source, template.offset + (match.index ?? 0), key, catalogs)
    }

    for (const match of content.matchAll(/(?:^|\s)(alt|aria-label|aria-description|placeholder|title|value)\s*=\s*(['"])(.*?)\2/gi)) {
      if (!match[3].includes('{{') && !match[3].includes('{')) {
        addMarkupIssue(filePath, source, template.offset + (match.index ?? 0), `Hardcoded ${match[1]} attribute: "${match[3]}"`)
      }
    }

    const attributeExpressionPattern = /(?:^|\s)(alt|aria-label|aria-description|placeholder|title|value)\s*=\s*\{\s*(['"])(.*?)\2\s*\}/gi
    const attributeExpressionOffsets = new Set()
    for (const match of content.matchAll(attributeExpressionPattern)) {
      const expressionOffset = (match.index ?? 0) + match[0].lastIndexOf('{')
      attributeExpressionOffsets.add(expressionOffset)
      addMarkupIssue(filePath, source, template.offset + (match.index ?? 0), `Hardcoded ${match[1]} attribute: "${match[3]}"`)
    }

    for (const match of content.matchAll(/\{\s*(['"])(.*?)\1\s*\}/g)) {
      if (attributeExpressionOffsets.has(match.index ?? 0)) continue
      addMarkupIssue(filePath, source, template.offset + (match.index ?? 0), `Hardcoded template string: "${match[2]}"`)
    }

    const withoutExpressions = content.replace(/\{\{[\s\S]*?\}\}|\{[^{}]*\}/g, (expression) => preserveLines(expression))
    for (const match of withoutExpressions.matchAll(/>([^<>{}]+)</g)) {
      const text = match[1].trim()
      if (text && !isDecorativeText(text)) {
        addMarkupIssue(filePath, source, template.offset + (match.index ?? 0), `Hardcoded template text: "${text}"`)
      }
    }
  }
}

function preserveLines(text) {
  return text.replace(/[^\n]/g, ' ')
}

function checkMarkupKey(filePath, source, offset, key, catalogs) {
  if (catalogs.get(sourceLanguage).has(key)) return
  const line = source.slice(0, offset).split('\n').length
  issues.push(`${path.relative(projectRoot, filePath)}:${line} Translation key "${key}" is missing from ${sourceLanguage}/common.json`)
}

function addMarkupIssue(filePath, source, offset, message) {
  const line = source.slice(0, offset).split('\n').length
  issues.push(`${path.relative(projectRoot, filePath)}:${line} ${message}`)
}

async function main() {
  const catalogs = await readCatalogs()
  const baseCatalog = catalogs.get(sourceLanguage)

  if (!baseCatalog) throw new Error(`Source catalog not found: ${sourceLanguage}/common.json`)

  for (const [locale, catalog] of catalogs) {
    for (const key of baseCatalog.keys()) {
      if (!catalog.has(key)) issues.push(`${locale}/common.json is missing key "${key}"`)
    }
    for (const [key, value] of catalog) {
      if (value !== 'string') issues.push(`${locale}/common.json key "${key}" must be a string, found ${value}`)
    }
  }

  const files = await collectSourceFiles(sourceRoot)
  for (const filePath of files) {
    const source = await readFile(filePath, 'utf8')
    if (/\.(tsx|ts|jsx|js)$/.test(filePath)) {
      if (!ts) ts = require('typescript')
      scanSource(filePath, source, catalogs)
    } else {
      scanMarkup(filePath, source, catalogs)
    }
  }

  if (issues.length > 0) {
    issues.sort((left, right) => left < right ? -1 : left > right ? 1 : 0)
    console.error(`i18n check found ${issues.length} issue(s):\n${issues.map((issue) => `- ${issue}`).join('\n')}`)
    process.exitCode = 1
    return
  }

  console.log(`i18n check passed for ${catalogs.size} locales and ${files.length} source files.`)
}

main().catch((error) => {
  console.error(`i18n check could not complete: ${error.message}`)
  process.exitCode = 1
})
