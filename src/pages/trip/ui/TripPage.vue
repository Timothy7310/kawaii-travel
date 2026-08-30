<template>
  <h1 class="text-2xl font-medium">{{ currentTrip?.title }}</h1>
  <ClientOnly>
    <TripMap
      v-if="currentPoints.length > 0"
      :tour-route="currentPoints"
      :route-title="currentTrip?.title"
      class="h-full w-full rounded-2xl overflow-hidden bg-slate-300 dark:bg-gray-800 animate-pulse"
    />
    <template #placeholder>
      <div
        class="h-full w-full rounded-2xl overflow-hidden bg-slate-300 dark:bg-gray-800 animate-pulse"
      ></div>
    </template>
  </ClientOnly>
  <NuxtLink
    class="underline"
    :to="`/${$route.params.country}/${$route.params.city}`"
  >
    Назад
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { findTrip, useTripsStore } from "@/entities/trip";
import TripMap from "./TripMap.vue";

const route = useRoute();
const tripsStore = useTripsStore();

const currentTrip = computed(() =>
  findTrip(
    tripsStore.trips,
    String(route.params.country),
    String(route.params.city),
    String(route.params.trip)
  )
);

const currentPoints = computed(() => currentTrip.value?.points ?? []);
</script>
