import { execFileSync } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = resolve(root, 'src/services/api/generated')
const contractUrl =
  process.argv[2] ||
  process.env.OPENAPI_URL ||
  'https://raw.githubusercontent.com/fedorakooo/Auto-Dealer-System-Backend/main/docs/openapi.json'
const contractPath = resolve(outputDir, 'openapi.json')
const typesPath = resolve(outputDir, 'schema.d.ts')

const response = await fetch(contractUrl)
if (!response.ok) {
  throw new Error(`Unable to download OpenAPI contract (${response.status}): ${contractUrl}`)
}

const contract = await response.json()
await mkdir(outputDir, { recursive: true })
await writeFile(contractPath, `${JSON.stringify(contract, null, 2)}\n`)

const operations = Object.fromEntries(
  Object.entries(contract.paths).flatMap(([path, methods]) =>
    Object.entries(methods)
      .filter(([method]) => ['get', 'post', 'put', 'patch', 'delete'].includes(method))
      .map(([method, definition]) => [
        definition.operationId,
        { method: method.toUpperCase(), path },
      ]),
  ),
)

await writeFile(
  resolve(outputDir, 'operations.js'),
  `// Generated from ${contractUrl}. Do not edit manually.\nexport const operations = ${JSON.stringify(operations, null, 2)}\n`,
)
await writeFile(
  resolve(outputDir, 'client.js'),
  `// Generated from ${contractUrl}. Do not edit manually.\nimport { operations } from './operations.js'\n\nexport function createGeneratedApiClient(api) {\n  return {\n    request(operationId, { path = {}, params, data, config } = {}) {\n      const operation = operations[operationId]\n      if (!operation) throw new Error(\`Unknown OpenAPI operation: \${operationId}\`)\n      const url = operation.path.replace(/\\{([^}]+)\\}/g, (_, key) => encodeURIComponent(path[key]))\n      return api.request({ ...config, method: operation.method, url, params, data })\n    },\n  }\n}\n`,
)

execFileSync(process.platform === 'win32' ? 'openapi-typescript.cmd' : 'openapi-typescript', [contractPath, '-o', typesPath], {
  cwd: root,
  stdio: 'inherit',
})
