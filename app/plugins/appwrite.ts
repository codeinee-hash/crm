import { Client, Account, Databases, Storage } from 'appwrite';

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public;

  const client = new Client()
    .setEndpoint(config.appwriteEndpoint)
    .setProject(config.appwriteProjectId);

  const account = new Account(client);
  const DB = new Databases(client);
  const storage = new Storage(client);

  return {
    provide: {
      appwrite: { client, account, DB, storage },
      appConfig: {
        dbId: config.appwriteDbId,
        dealsId: config.appwriteDeals,
        customersId: config.appwriteCustomers,
        commentsId: config.appwriteComments,
        storageId: config.appwriteStorageId,
      },
    },
  };
});
