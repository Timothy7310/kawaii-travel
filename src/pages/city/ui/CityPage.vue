<template>
  <h1 class="text-4xl tab:text-5xl font-medium">Выбери маршрут</h1>
  <List :items="currentTrips" />
  <NuxtLink class="underline" :to="`/${$route.params.country}/`">
    Назад
  </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { findCity, useTripsStore } from "@/entities/trip";
import { List } from "@/shared/ui";

const route = useRoute();
const tripsStore = useTripsStore();

const currentTrips = computed(
  () =>
    findCity(
      tripsStore.trips,
      String(route.params.country),
      String(route.params.city)
    )?.trips ?? []
);
</script>
