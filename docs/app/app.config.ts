export default defineAppConfig({
  ui: {
    colors: {
      primary: 'sky',
      neutral: 'zinc'
    },
    footer: {
      slots: {
        root: 'border-t border-default',
        left: 'text-sm text-muted'
      }
    }
  },
  seo: {
    siteName: 'Vue 3 Marquee'
  },
  header: {
    title: '',
    to: '/',
    logo: {
      alt: '',
      light: '',
      dark: ''
    },
    search: true,
    colorMode: true,
    links: [
      {
        icon: 'i-simple-icons-npm',
        to: 'https://www.npmjs.com/package/vue3-marquee',
        target: '_blank',
        'aria-label': 'vue3-marquee on npm'
      },
      {
        icon: 'i-simple-icons-github',
        to: 'https://github.com/megasanjay/vue3-marquee',
        target: '_blank',
        'aria-label': 'GitHub'
      }
    ]
  },
  footer: {
    credits: 'Made with ❤️ by Sanjay Soundarajan',
    colorMode: false,
    links: [
      {
        icon: 'i-simple-icons-x',
        to: 'https://x.com/megasanjay',
        target: '_blank',
        'aria-label': 'Sanjay Soundarajan on X'
      },
      {
        icon: 'i-simple-icons-github',
        to: 'https://github.com/megasanjay/vue3-marquee',
        target: '_blank',
        'aria-label': 'vue3-marquee on GitHub'
      }
    ]
  },
  toc: {
    title: 'On this page',
    bottom: {
      title: 'Links',
      edit: 'https://github.com/megasanjay/vue3-marquee/edit/main/docs/content',
      links: [
        {
          icon: 'i-lucide-star',
          label: 'Star on GitHub',
          to: 'https://github.com/megasanjay/vue3-marquee',
          target: '_blank'
        },
        {
          icon: 'i-lucide-bug',
          label: 'Report an issue',
          to: 'https://github.com/megasanjay/vue3-marquee/issues/new',
          target: '_blank'
        }
      ]
    }
  }
})
