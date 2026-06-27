// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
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
        }
    ]
});
