<template>
  <!-- <NuxtErrorBoundary> -->
  <UApp>
    <NuxtLayout>
      <NuxtLoadingIndicator />
      <NuxtPage />
    </NuxtLayout>
  </UApp>
  <!-- </NuxtErrorBoundary> -->
</template>

<script setup>
import { useFirestore, useCollection } from "vuefire";
import { collection } from "firebase/firestore";

const db = useFirestore();
const tripsStore = useTripsStore();

// Получение даты из firestore
const trips = useCollection(collection(db, "data"), {
  once: true,
  maxRefDepth: 0,
});

tripsStore.trips = trips.value[0];
</script>
