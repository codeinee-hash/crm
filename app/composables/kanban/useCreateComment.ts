import { useMutation, useQueryClient } from '@tanstack/vue-query';
import { useNuxtApp } from 'nuxt/app';
import { v4 as uuid } from 'uuid';

type CreateCommentArgs = {
  dealId: sring;
  refetch: () => void;
};

export function useCreateComment({ dealId, refetch }: CreateCommentArgs) {
  const { $appwrite, $appConfig } = useNuxtApp();

  const commentRef = ref('');

  const { mutate } = useMutation({
    mutationKey: ['add-comment', commentRef.value],
    mutationFn: async () => {
      $appwrite.DB.createDocument(
        $appConfig.dbId,
        $appConfig.commentsId,
        uuid(),
        {
          text: commentRef.value,
          deal: dealId,
        }
      );
    },
    onSuccess: () => {
      refetch();
      commentRef.value = '';
    },
  });

  const addComment = () => {
    if (commentRef.value.trim()) {
      mutate();
    }
  };

  return {
    commentRef,
    addComment,
  };
}
