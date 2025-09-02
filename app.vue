<template>
  <!-- <NuxtErrorBoundary> -->
  <UApp :toaster="toaster">
    <NuxtLayout>
      <NuxtLoadingIndicator />
      <NuxtPage />
    </NuxtLayout>
  </UApp>
  <!-- </NuxtErrorBoundary> -->
</template>

<script setup>
// import { useFirestore, useCollection } from "vuefire";
// import { collection } from "firebase/firestore";

// Получение даты из firestore
// const db = useFirestore();
// const trips = useCollection(collection(db, "data"), {
//   once: true,
//   maxRefDepth: 0,
// });
// tripsStore.trips = trips.value[0];

const tripsStore = useTripsStore();
const { data } = await useFetch("/api/data/");
tripsStore.trips = data.value;

const toaster = { position: "top-right", duration: 3500, expand: false };
</script>
