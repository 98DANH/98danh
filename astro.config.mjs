// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://98danh.github.io',
    base: '/98danh',
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'Unica One',
            cssVariable: '--unica'
        },
        {
            provider: fontProviders.google(),
            name: 'Gantari',
            cssVariable: '--text'
        },
        {
            provider: fontProviders.google(),
            name: 'JetBrains Mono',
            cssVariable: '--mono'
        }
    ]
});
