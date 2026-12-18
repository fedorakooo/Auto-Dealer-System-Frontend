// Generated from https://raw.githubusercontent.com/fedorakooo/Auto-Dealer-System-Backend/main/docs/openapi.json. Do not edit manually.
import { operations } from './operations.js'

export function createGeneratedApiClient(api) {
  return {
    request(operationId, { path = {}, params, data, config } = {}) {
      const operation = operations[operationId]
      if (!operation) throw new Error(`Unknown OpenAPI operation: ${operationId}`)
      const url = operation.path.replace(/\{([^}]+)\}/g, (_, key) => encodeURIComponent(path[key]))
      return api.request({ ...config, method: operation.method, url, params, data })
    },
  }
}
