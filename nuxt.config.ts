export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/content'],
  css: ['~/assets/css/main.css'],
  devtools: { enabled: false },
  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      titleTemplate: '%s',
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
      script: [
        {
          innerHTML:
            "try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark');if(localStorage.getItem('sidebar')==='closed')document.documentElement.classList.add('sidebar-closed')}catch(e){}",
          tagPosition: 'head',
        },
      ],
    },
  },
  content: {
    renderer: { alias: { param: 'DocParam' } },
    experimental: { sqliteConnector: 'native' },
    build: {
      markdown: {
        toc: { depth: 3, searchDepth: 3 },
        highlight: {
          theme: { default: 'github-light', dark: 'github-dark' },
          langs: ['objc', 'c', 'bash', 'sql', 'xml', 'json', 'yaml', 'makefile'],
        },
      },
    },
  },
  nitro: {
    serverAssets: [{ baseName: 'docs', dir: '../content' }],
    prerender: { crawlLinks: true, routes: ['/', '/search.json'] },
  },
})
