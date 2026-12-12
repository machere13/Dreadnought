import {defineConfig} from 'vitest/config';
import {fileURLToPath} from 'node:url';
const local=(value:string)=>fileURLToPath(new URL(value,import.meta.url));
export default defineConfig({
  esbuild:{jsx:'automatic'},
  resolve:{alias:{
    '@dreadnought/ui/react':local('./tests/recipeUiBindings.ts'),
    '@dreadnought/react/logic':local('./tests/recipeUiBindings.ts'),
    '@dreadnought/react/unstyled':local('./tests/recipeAdapterBindings.ts'),
    '@dreadnought/core':local('../../packages/core/src/index.ts'),
  }},
  test:{environment:'jsdom',include:['tools/catalog/tests/compositionRecipes.test.tsx'],maxWorkers:1,testTimeout:3000},
});
