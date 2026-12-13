// @ts-check
import { defineConfig } from 'astro/config';

import icon from 'astro-icon';
import expressiveCode from 'astro-expressive-code';
import { satteri } from '@astrojs/markdown-satteri';

// https://astro.build/config
export default defineConfig({
  integrations: [
    icon(),
    // Precisa vir antes de mdx(), caso você adicione MDX depois.
    expressiveCode({
      themes: ['github-light'],
      styleOverrides: {
        borderRadius: '0.25rem',
        borderColor: '#DCDCD6',
        codeBackground: '#F1F1EE',
        codeFontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
        codeFontSize: '0.85rem',
        uiFontFamily: "'DM Sans Variable', 'DM Sans', sans-serif",
        textMarkers: {
          markBackground: '#E6E6E0',
          markBorderColor: '#8A8A85',
        },
        frames: {
          editorTabBarBackground: '#EAEAE6',
          editorActiveTabBackground: '#F1F1EE',
          terminalTitlebarBackground: '#EAEAE6',
          terminalBackground: '#F1F1EE',
          frameBoxShadowCssValue: 'none',
        },
      },
    }),
  ],
  markdown: {
    // tabelas, checklists, ~~tachado~~, autolinks e notas de rodapé (GFM)
    processor: satteri({
      features: {
        gfm: {
          footnotes: {
            label: 'notas',
            backLabel: 'voltar à referência {reference}',
          },
        },
      },
    }),
  },
});
