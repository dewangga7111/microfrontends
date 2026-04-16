import { defineConfig } from '@rspack/cli';
import { rspack } from '@rspack/core';
import ReactRefreshPlugin from '@rspack/plugin-react-refresh';
import * as path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV !== 'production';

export default defineConfig({
  entry: './src/main.tsx',
  experiments: { css: true },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    alias: { '@': path.resolve(__dirname, 'src') },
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
      {
        test: /\.css$/,
        use: [{ loader: 'postcss-loader', options: { postcssOptions: { plugins: ['@tailwindcss/postcss'] } } }],
        type: 'css',
      },
      { test: /\.(png|jpe?g|gif|svg|webp)$/i, type: 'asset/resource' },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({ template: './index.html' }),
    new rspack.DefinePlugin({
      'process.env.API_URL': JSON.stringify(process.env.API_URL || ''),
      'process.env.WEB_TITLE': JSON.stringify(process.env.WEB_TITLE || ''),
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'roles_app',
      filename: 'remoteEntry.js',
      runtimePlugins: [path.resolve(__dirname, 'src/mf-runtime-plugin.ts')],
      remotes: {
        shared_app: 'shared_app@http://localhost:3005/remoteEntry.js',
      },
      exposes: {
        './RolesTable': './src/pages/roles/views/roles-table.tsx',
        './RoleAdd': './src/pages/roles/views/role-add.tsx',
        './RoleEdit': './src/pages/roles/views/role-edit.tsx',
        './RolePermission': './src/pages/roles/views/role-permission.tsx',
      },
      shared: {
        react: { singleton: true, eager: true },
        'react-dom': { singleton: true, eager: true },
        'react-router-dom': { singleton: true },
        '@heroui/react': { singleton: true, eager: true },
        'framer-motion': { singleton: true, eager: true },
      },
      dts: isDev ? false : { consumeTypes: true },
    }),
    isDev && new ReactRefreshPlugin(),
  ].filter(Boolean),
  output: { publicPath: 'http://localhost:3003/' },
  devServer: {
    port: 3003,
    historyApiFallback: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
});
