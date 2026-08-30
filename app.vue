<template>
  <UApp :toaster="toaster">
    <NuxtLayout>
      <NuxtLoadingIndicator />
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
import { useTripsStore } from "@/entities/trip";
import type { Trips } from "@/entities/trip";

// Инициализация приложения: загружаем дерево маршрутов один раз на старте.
const tripsStore = useTripsStore();
const { data } = await useFetch<Trips>("/api/data/");

if (data.value) tripsStore.trips = data.value;

const toaster = { position: "top-right" as const, duration: 3500, expand: false };
</script>
