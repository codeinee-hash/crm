import { useMutation } from '@tanstack/vue-query';
import { useNuxtApp } from 'nuxt/app';
import { v4 as uuid } from 'uuid';

export function useUploadAvatar() {
  const { $appwrite, $appConfig } = useNuxtApp();

  return useMutation({
    mutationKey: ['upload-avatar'],
    mutationFn: async (file: File) => {
      const uploaded = await $appwrite.storage.createFile(
        $appConfig.storageId,
        uuid(),
        file
      );
      return $appwrite.storage.getFileDownload(
        $appConfig.storageId,
        uploaded.$id
      );
    },
  });
}
