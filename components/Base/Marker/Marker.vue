<template>
  <UDrawer v-model:open="isOpen">
    <SharedTotoroMarker
      is-animate
      :order-number="orderNumber"
      class="cursor-pointer"
    />

    <template #content>
      <div class="mx-auto w-full max-w-sm py-6 flex flex-col gap-4">
        <h2 class="text-lg font-semibold leading-none tracking-tight">
          {{ orderNumber ? `${orderNumber}.` : "" }} {{ title }}
        </h2>

        <audio v-if="audio" class="w-full" controls :src="audio">
          Ваш браузер не поддерживает встроенное аудио. Попробуйте скачать его
          <a :href="audio" download>по ссылке</a>.
        </audio>

        <UButton
          variant="outline"
          color="neutral"
          size="xl"
          class="justify-center cursor-pointer"
          @click="isOpen = false"
        >
          Закрыть
        </UButton>
        <!-- <button @click="open = false">Закрыть</button> -->
        <!-- <DrawerFooter>
                  <DrawerClose as-child>
                    <Button variant="outline">Закрыть</Button>
                  </DrawerClose>
                </DrawerFooter> -->
      </div>
    </template>
  </UDrawer>
</template>

<script setup lang="ts">
// name: 'BaseMarker'
defineProps<{ orderNumber: number; title: string; audio: string }>();

const isOpen = ref(false);
</script>
