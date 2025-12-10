<script setup lang="ts">
import dayjs from 'dayjs';
import { useComments } from '@/composables/kanban/useComments';
import { useCreateComment } from '@/composables/kanban/useCreateComment';

const { dealId } = defineProps<{ dealId: string }>();

const { data: comments, refetch, isLoading } = useComments(dealId);
const { commentRef, addComment } = useCreateComment({ dealId, refetch });
</script>

<template>
  <UiInput
    v-model="commentRef"
    placeholder="Leave a comment"
    @keyup.enter="addComment"
    class="mt-6"
  />

  <UiSkeleton v-if="isLoading" class="mt-5 h-[76px] w-full rounded" />
  <div v-else-if="comments.length" class="overflow-y-auto">
    <div
      v-for="comment in comments"
      :key="comment.id"
      class="mt-5 flex items-start"
    >
      <Icon name="radix-icons:chat-bubble" class="mt-1 mr-3" size="20" />
      <div class="border-border w-full rounded bg-black/20 p-3">
        <div class="mb-2 text-sm text-white/50">
          {{ dayjs(comment.createdAt).format('HH:mm') }}
        </div>
        <p>{{ comment.text }}</p>
      </div>
    </div>
  </div>
  <div v-else class="mt-4 text-center text-sm">There are no comments</div>
</template>
