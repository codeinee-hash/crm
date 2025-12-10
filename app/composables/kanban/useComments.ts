import { useQuery } from '@tanstack/vue-query';
import { useNuxtApp } from 'nuxt/app';

export function useComments(dealId: string) {
  const { $appwrite, $appConfig } = useNuxtApp();

  return useQuery({
    queryKey: ['comments'],
    queryFn: () =>
      $appwrite.DB.listDocuments($appConfig.dbId, $appConfig.commentsId),
    select(data) {
      const comments = data.documents.filter(c => c.deal === dealId);
      return comments && comments.length ? comments : [];
    },
    enabled: !!dealId,
  });
}
