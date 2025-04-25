<template>
  <div>
    trip

    {{ `${JSON.stringify(currentTrip)}` }}
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const city = computed(() => route.params.city);
const trip = computed(() => route.params.trip);

const currentTrip = computed(() => {
  return (
    tripsStore.trips.countries
      .find((x) => x.name === country.value)
      ?.cities.find((x) => x.name === city.value)
      ?.trips.find((x) => x.name === trip.value) || {}
  );
});
</script>
