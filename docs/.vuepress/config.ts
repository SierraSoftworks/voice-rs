import { defineUserConfig, PageHeader } from 'vuepress'
import { viteBundler } from "@vuepress/bundler-vite";
import { defaultTheme } from "@vuepress/theme-default";

function htmlDecode(input: string): string {
  return input.replace("&#39;", "'").replace("&amp;", "&").replace("&quot;", '"')
}

function fixPageHeader(header: PageHeader) {
  header.title = htmlDecode(header.title)
  header.children.forEach(child => fixPageHeader(child))
}

export default defineUserConfig({
  lang: 'en-GB',
  title: 'voice-orders',
  description: 'Speak a phrase, press the keys: a Linux-native voice macro tool.',

  head: [
    ['meta', { name: "description", content: "Documentation for voice-orders, a Linux-native voice macro tool which turns spoken phrases into keystrokes in your games." }],
  ],

  extendsPage(page, _app) {
    const fixedHeaders = page.headers || []
    fixedHeaders.forEach(header => fixPageHeader(header))
  },

  // The theme helper imports a VuePress `@temp` module, which only resolves when
  // it is bundled into the SSR build rather than loaded from node_modules.
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: ["@vuepress/theme-helper"] } } }),

  theme: defaultTheme({
    logo: {
      light: 'https://cdn.sierrasoftworks.com/logos/icon.png',
      dark: 'https://cdn.sierrasoftworks.com/logos/icon_light.png',
    },

    socialLinks: [
      { icon: "github", link: "https://github.com/SierraSoftworks/voice-rs" },
    ],

    editLink: {
      pattern: "https://github.com/SierraSoftworks/voice-rs/edit/main/docs/:path",
      text: "Edit this page on GitHub",
    },

    nav: [
      {
        text: "Guide",
        items: [
          { link: '/guide/README.md' },
          { link: '/guide/installation.md' },
          { link: '/guide/permissions.md' },
          { link: '/guide/validation.md' },
          { link: '/guide/steam.md' },
        ]
      },
      {
        text: "Profiles",
        link: "/profiles/",
      },
      {
        text: "Grammar",
        link: "/grammar/",
      },
      {
        text: "Keys",
        link: "/keys/",
      },
      {
        text: "Download",
        link: "https://github.com/SierraSoftworks/voice-rs/releases",
        target: "_blank"
      },
      {
        text: "Report an Issue",
        link: "https://github.com/SierraSoftworks/voice-rs/issues/new",
        target: "_blank"
      }
    ],

    sidebar: {
      '/guide/': [
        {
          text: "Guide",
          items: [
            { link: '/guide/README.md' },
            { link: '/guide/installation.md' },
            { link: '/guide/permissions.md' },
            { link: '/guide/validation.md' },
            { link: '/guide/steam.md' },
          ]
        }
      ],
      '/profiles/': [
        {
          text: "Profiles",
          items: [
            { link: '/profiles/README.md' },
          ]
        }
      ],
      '/grammar/': [
        {
          text: "Grammar",
          items: [
            { link: '/grammar/README.md' },
          ]
        }
      ],
      '/keys/': [
        {
          text: "Keys",
          items: [
            { link: '/keys/README.md' },
          ]
        }
      ]
    }
  }),
})
