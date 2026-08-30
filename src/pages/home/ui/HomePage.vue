<template>
  <h1 class="text-4xl tab:text-5xl font-medium">Выберите страну</h1>

  <List :items="countries" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useTripsStore } from "@/entities/trip";
import { List } from "@/shared/ui";

const tripsStore = useTripsStore();

const countries = computed(() => tripsStore.trips?.countries ?? []);
</script>
