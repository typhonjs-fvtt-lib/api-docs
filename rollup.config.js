// /**
//  * @type {import('rollup').RollupOptions}
//  */
// export default {
//    input: 'src/plugin/foundry-links/index.js',
//    external: ['typedoc', /node_modules\/typedoc\/dist\/*/],
//    output: {
//       file: 'dist/plugin/foundry-links/index.js',
//       format: 'es',
//       generatedCode: { constBindings: true },
//       sourcemap: true
//    }
// };
//
/**
 * @type {import('rollup').RollupOptions}
 */
export default [
   {
      input: 'src/plugin/foundry-links/index.js',
      external: ['typedoc', /node_modules\/typedoc\/dist\/*/],
      output: {
         file: 'dist/plugin/foundry-links/index.js',
         format: 'es',
         generatedCode: { constBindings: true },
         sourcemap: true
      }
   },

   {
      input: 'src/plugin/fvtt-router/index.js',
      external: ['typedoc'],
      output: {
         file: 'dist/plugin/fvtt-router/index.js',
         format: 'es',
         generatedCode: { constBindings: true },
         sourcemap: true
      }
   }
];