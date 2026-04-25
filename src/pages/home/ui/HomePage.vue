<template>
  <h1 class="text-4xl tab:text-5xl font-medium">Выберите страну</h1>
  <List :items="tripsStore?.trips?.countries" />
</template>

<script setup lang="ts">
import { useTripsStore } from "@/entities/trip";

const tripsStore = useTripsStore();
</script>
