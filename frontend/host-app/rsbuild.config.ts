import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginModuleFederation } from '@module-federation/rsbuild-plugin';
import tailwindcssPostcss from '@tailwindcss/postcss';

export default defineConfig({
    plugins: [
        pluginReact(),
        pluginModuleFederation({
            name: 'host-app',
            remotes: {
                products_mfe: 'products_mfe@http://localhost:3001/remoteEntry.js',
                cart_mfe: 'cart_mfe@http://localhost:3002/remoteEntry.js',
            },
            shared: {
                react: {
                    singleton: true,
                    requiredVersion: '^19.0.0',
                    eager: true
                },
                'react-dom': {
                    singleton: true,
                    requiredVersion: '^19.0.0',
                    eager: true
                },
            }
        }),
    ],
    server: {
        port: 3000,
        strictPort: true,
    },
    dev: {
        protocol: 'ws',
        host: 'localhost',
        port: 3000,
    },
    tools: {
        postcss: (config) => {
            config.postcssOptions?.plugins?.push(tailwindcssPostcss);
        },
    },
});