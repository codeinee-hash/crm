<script setup lang="ts">
import { useUploadAvatar } from '@/composables/customer/useUploadAvatar';

interface InputFileEvent extends Event {
  target: HTMLInputElement;
}

const props = defineProps<{
  modelValue: string;
  isPending?: boolean;
}>();

const emit = defineEmits<{
  'update:modelValue': [url: string];
}>();

const { mutate: upload, isPending } = useUploadAvatar();

const onFileChange = (e: InputFileEvent) => {
  const file = e?.target?.files[0];
  if (file) {
    upload(file, {
      onSuccess: url => emit('update:modelValue', url),
    });
  }
};
</script>

<template>
  <div class="grid w-full max-w-sm items-center gap-1.5">
    <img
      v-if="props.modelValue"
      :src="props.modelValue"
      alt="Avatar"
      width="50"
      height="50"
      class="my-4 rounded-full"
    />
    <label>
      <div class="mb-2 text-sm">Логотип</div>
      <UiInput
        type="file"
        accept="image/*"
        :disabled="isPending"
        @change="onFileChange"
      />
    </label>
  </div>
</template>
