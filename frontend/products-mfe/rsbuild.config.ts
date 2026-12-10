import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
    plugins: [
        pluginReact(),
        pluginModuleFederation({
            name: 'products_mfe',
            library: {
                type: 'var',
                name: 'products_mfe',
            },
            filename: 'remoteEntry.js',
            exposes: {
                './ProductList': './src/components/ProductList.tsx',
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: '^19.0.0',
                },
                'react-dom': {
                    singleton: true,
                    requiredVersion: '^19.0.0',
                },
            }
        }),
    ],
    server: {
        port: 3001,
        strictPort: true,
    },
    dev: {
        client: {
            protocol: "ws",
            host: "localhost",
            port: 3001,
        },
    },
});