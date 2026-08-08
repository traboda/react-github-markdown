import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
import terser from '@rollup/plugin-terser';
import json from '@rollup/plugin-json';

import dts from 'rollup-plugin-dts';
import postcss from 'rollup-plugin-postcss';
import nodePolyfills from 'rollup-plugin-polyfill-node';

const external = [/^react/, /^react-dom/, /^@primer\/react/];

const sharedPlugins = [
  resolve(),
  commonjs(),
  postcss({
    modules: true,
    minimize: true,
  }),
  terser(),
  nodePolyfills(),
  json(),
];

export default [
  {
    input: 'src/index.ts',
    output: {
      dir: 'dist/cjs',
      format: 'cjs',
      sourcemap: true,
      entryFileNames: 'index.js',
    },
    plugins: [
      typescript({
        tsconfig: './tsconfig.json',
        exclude: ['**/stories/**'],
        declaration: false,
        outDir: 'dist/cjs',
      }),
      ...sharedPlugins,
    ],
    external,
  },
  {
    input: 'src/index.ts',
    output: {
      dir: 'dist/esm',
      format: 'esm',
      sourcemap: true,
      entryFileNames: 'index.js',
    },
    plugins: [
      typescript({
        tsconfig: './tsconfig.json',
        exclude: ['**/stories/**'],
        declaration: true,
        declarationDir: 'dist/esm/types',
        outDir: 'dist/esm',
      }),
      ...sharedPlugins,
    ],
    external,
  },
  {
    input: 'dist/esm/types/index.d.ts',
    output: [{ file: 'dist/index.d.ts', format: 'esm' }],
    plugins: [dts()],
  },
];
