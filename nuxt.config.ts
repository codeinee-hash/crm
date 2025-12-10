import tailwindcss from '@tailwindcss/vite';
import Icons from 'unplugin-icons/vite';

export default defineNuxtConfig({
  compatibilityDate: '2025-12-03',
  css: ['@/assets/css/tailwind.css'],
  components: [
    { path: '@/components/ui-kit', prefix: 'Ui' },
    { path: '@/components/layout', prefix: 'Layout' },
    { path: '@/components/auth', prefix: 'Auth' },
    { path: '@/components/customer', prefix: 'Customer' },
    { path: '@/components/kanban', prefix: 'Kanban' },
  ],
  vite: {
    plugins: [tailwindcss(), Icons({ compiler: 'vue3', autoInstall: true })],
  },
  modules: [
    '@nuxt/image',
    '@nuxt/icon',
    'shadcn-nuxt',
    '@pinia/nuxt',
    ['@vee-validate/nuxt', { autoImports: true }],
    [
      '@nuxtjs/google-fonts',
      {
        families: {
          Lato: {
            wght: [300, 400, 500, 600, 700],
            ital: [300],
          },
        },
      },
    ],
  ],
  shadcn: {
    prefix: 'Ui',
    componentDir: './components/ui-kit',
  },
  pinia: {
    storesDirs: ['./stores/**', './custom-folder/stores/**'],
  },
  runtimeConfig: {
    public: {
      appwriteEndpoint: process.env.NUXT_PUBLIC_APPWRITE_ENDPOINT,
      appwriteProjectId: process.env.NUXT_PUBLIC_APPWRITE_PROJECT_ID,
      appwriteDbId: process.env.NUXT_PUBLIC_APPWRITE_DB_ID,
      appwriteDeals: process.env.NUXT_PUBLIC_APPWRITE_DEALS,
      appwriteCustomers: process.env.NUXT_PUBLIC_APPWRITE_CUSTOMERS,
      appwriteComments: process.env.NUXT_PUBLIC_APPWRITE_COMMENTS,
      appwriteStorageId: process.env.NUXT_PUBLIC_APPWRITE_STORAGE_ID,
    },
  },
});
