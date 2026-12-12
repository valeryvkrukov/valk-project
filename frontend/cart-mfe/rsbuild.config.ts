import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';

export default defineConfig({
    plugins: [
        pluginReact(),
        pluginModuleFederation({
            name: 'cart_mfe',
            filename: 'remoteEntry.js',
            exposes: {
                './Cart': './src/components/Cart.tsx',
            },
            shared: {
                react: { singleton: true, requiredVersion: '^19.0.0' },
                'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
            },
        }),
    ],
    server: {
        port: 3002,
        strictPort: true,
    },
    dev: {
        client: {
            protocol: 'ws',
            host: 'localhost',
            port: 3002,
        },
    }
});