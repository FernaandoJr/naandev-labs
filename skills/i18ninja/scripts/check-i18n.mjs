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
const ts = require('typescript')
const checkedAttributes = new Set(['alt', 'aria-label', 'aria-description', 'placeholder', 'title', 'value'])
const issues = []

function addIssue(filePath, node, message) {
  const sourceFile = node.getSourceFile()
  const position = sourceFile.getLineAndCharacterOfPosition(node.getStart(sourceFile))
  issues.push(`${path.relative(projectRoot, filePath)}:${position.line + 1} ${message}`)
}

function flattenMessages(value, prefix = '', messages = new Map()) {
  for (const [key, entry] of Object.entries(value)) {
    const messageKey = prefix ? `${prefix}.${key}` : key
    if (typeof entry === 'string') {
      messages.set(messageKey, entry)
    } else if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
      flattenMessages(entry, messageKey, messages)
    } else {
      messages.set(messageKey, null)
    }
  }
  return messages
}

async function readCatalogs() {
  const localeNames = await readdir(localeRoot, { withFileTypes: true })
  const catalogs = new Map()

  for (const locale of localeNames.filter((entry) => entry.isDirectory())) {
    const catalogPath = path.join(localeRoot, locale.name, 'common.json')
    const source = await readFile(catalogPath, 'utf8')
    catalogs.set(locale.name, flattenMessages(JSON.parse(source)))
  }

  return catalogs
}

async function collectTypeScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name)
    if (entry.isDirectory() && !['node_modules', 'dist', 'build', 'coverage'].includes(entry.name)) {
      files.push(...await collectTypeScriptFiles(entryPath))
    } else if (entry.isFile() && /\.(tsx|ts|jsx|js)$/.test(entry.name)) {
      files.push(entryPath)
    }
  }

  return files
}

function isTranslationCall(node) {
  return ts.isCallExpression(node)
    && (ts.isIdentifier(node.expression) && node.expression.text === 't'
      || ts.isPropertyAccessExpression(node.expression) && node.expression.name.text === 't')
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
      const key = node.arguments[0].text
      for (const [locale, catalog] of catalogs) {
        if (!catalog.has(key)) addIssue(filePath, node, `Translation key "${key}" is missing from ${locale}/common.json`)
      }
    }

    ts.forEachChild(node, visit)
  }

  visit(sourceFile)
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
      if (value === null) issues.push(`${locale}/common.json key "${key}" must contain a string, not a nested object or array`)
    }
  }

  const files = await collectTypeScriptFiles(sourceRoot)
  for (const filePath of files) {
    scanSource(filePath, await readFile(filePath, 'utf8'), catalogs)
  }

  if (issues.length > 0) {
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
