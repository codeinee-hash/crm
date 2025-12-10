import { Client, Account, Databases, Storage } from 'appwrite';

declare module '@nuxt/schema' {
  interface NuxtApp {
    $appwrite: {
      client: Client;
      account: Account;
      DB: Databases;
      storage: Storage;
    };
    $appConfig: {
      appWriteId: string;
      appWriteProjectName: string;
      appWriteBaseUrl: string;
      appWriteStorage: string;
      appWriteDb: string;
      appWriteDeals: string;
      appWriteCustomers: string;
      appWriteComments: string;
    };
  }
}

export {};
