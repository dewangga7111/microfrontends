import { defineConfig } from '@rspack/cli';
import { rspack } from '@rspack/core';
import ReactRefreshPlugin from '@rspack/plugin-react-refresh';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV !== 'production';

export default defineConfig({
  entry: './src/main.tsx',
  experiments: { css: true },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [{
          loader: 'builtin:swc-loader',
          options: {
            jsc: {
              parser: { syntax: 'typescript', tsx: true },
              transform: { react: { runtime: 'automatic', development: isDev, refresh: isDev } },
            },
          },
        }],
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: './index.html' }),
    new rspack.container.ModuleFederationPlugin({
      name: 'shared_app',
      filename: 'remoteEntry.js',
      exposes: {
        './ConfirmationContext': './src/contexts/confirmation-context',
        './ManagedPopover': './src/components/popover/managed-popover',
        './Datatable': './src/components/data-table/datatable',
        './types/table': './src/types/table',
      },
      shared: {
        react: { singleton: true, eager: true },
        'react-dom': { singleton: true, eager: true },
        '@heroui/react': { singleton: true, eager: true },
        'framer-motion': { singleton: true, eager: true },
      },
      dts: isDev ? false : { consumeTypes: true },
    }),
    isDev && new ReactRefreshPlugin(),
  ].filter(Boolean),
  output: { publicPath: 'http://localhost:3005/' },
  devServer: {
    port: 3005,
    historyApiFallback: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
});
