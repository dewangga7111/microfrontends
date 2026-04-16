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
  experiments: {
    css: true,
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: [
          {
            loader: 'builtin:swc-loader',
            options: {
              jsc: {
                parser: { syntax: 'typescript', tsx: true },
                transform: {
                  react: {
                    runtime: 'automatic',
                    development: isDev,
                    refresh: isDev,
                  },
                },
              },
            },
          },
        ],
      },
      {
        test: /\.css$/,
        use: [
          {
            loader: 'postcss-loader',
            options: {
              postcssOptions: {
                plugins: ['@tailwindcss/postcss'],
              },
            },
          },
        ],
        type: 'css',
      },
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: 'asset/resource',
      },
    ],
  },
  plugins: [
    new rspack.HtmlRspackPlugin({
      template: './index.html',
    }),
    new rspack.DefinePlugin({
      'process.env.API_URL': JSON.stringify(process.env.API_URL || ''),
      'process.env.WEB_TITLE': JSON.stringify(process.env.WEB_TITLE || ''),
    }),
    new rspack.container.ModuleFederationPlugin({
      name: 'host_app',
      filename: 'remoteEntry.js',
      runtimePlugins: [path.resolve(__dirname, 'src/mf-runtime-plugin.ts')],
      exposes: {
        './ConfirmationContext': './src/contexts/confirmation-context',
      },
      remotes: {
        shared_app: 'shared_app@http://localhost:3005/remoteEntry.js',
        auth_app: 'auth_app@http://localhost:3001/remoteEntry.js',
        users_app: 'users_app@http://localhost:3002/remoteEntry.js',
        roles_app: 'roles_app@http://localhost:3003/remoteEntry.js',
        dashboard_app: 'dashboard_app@http://localhost:3004/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, eager: true },
        'react-dom': { singleton: true, eager: true },
        'react-router-dom': { singleton: true, eager: true },
        'react-redux': { singleton: true, eager: true },
        '@reduxjs/toolkit': { singleton: true, eager: true },
        '@heroui/react': { singleton: true, eager: true },
        'framer-motion': { singleton: true, eager: true },
      },
      dts: isDev ? false : { consumeTypes: true },
    }),
    isDev && new ReactRefreshPlugin(),
  ].filter(Boolean),
  output: {
    publicPath: 'http://localhost:3000/',
  },
  devServer: {
    port: 3000,
    historyApiFallback: true,
    headers: { 'Access-Control-Allow-Origin': '*' },
  },
});
