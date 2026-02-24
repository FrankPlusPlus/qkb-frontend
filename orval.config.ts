import { defineConfig } from 'orval';

export default defineConfig({
  api: {
    input: {
      // This file is downloaded by `npm run api:download`
      target: './openapi.json',
    },
    output: {
      client: 'fetch',
      mode: 'single',
      target: 'src/api/generated/endpoints.ts',
      schemas: 'src/api/generated/model',
      prettier: true,
      clean: true,
      override: {
        mutator: {
          path: 'src/api/custom-fetch.ts',
          name: 'customFetch',
        },
        fetch: {
          // Make generated functions return the payload directly (e.g. `Pet[]`) instead of `{ status, data }`
          includeHttpResponseReturnType: false,
          // Throw on non-2xx responses
          forceSuccessResponse: true,
        },
      },
    },
  },
});
