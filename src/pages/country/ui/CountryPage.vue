<template>
  <h1 class="text-4xl tab:text-5xl font-medium">Выберите город</h1>
  <List :items="currentCities" />
  <NuxtLink class="underline" to="/"> Назад </NuxtLink>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { findCountry, useTripsStore } from "@/entities/trip";
import { List } from "@/shared/ui";

const route = useRoute();
const tripsStore = useTripsStore();

const currentCities = computed(
  () => findCountry(tripsStore.trips, String(route.params.country))?.cities ?? []
);
</script>
