<template>
  <BaseLogo />
  <BaseContainer v-if="currentTrip" inner-classes="flex-col gap-4">
    <h1 class="text-2xl font-medium">{{ currentTrip?.title }}</h1>
    <ClientOnly>
      <BaseMap
        v-if="currentPoints.length > 0"
        :tour-route="currentPoints"
        class="h-[80vh] w-full rounded-2xl overflow-hidden bg-gray-800 animate-pulse"
      />
      <template #placeholder>
        <div
          class="h-[80vh] w-full rounded-2xl overflow-hidden bg-gray-800 animate-pulse"
        ></div>
      </template>
    </ClientOnly>
    <NuxtLink
      class="underline"
      :to="`/${$route.params.country}/${$route.params.city}`"
    >
      Назад
    </NuxtLink>

    <audio
      v-show="$route.query.test"
      class="w-full"
      controls
      :src="currentTrip.points[0].audio"
    >
      Ваш браузер не поддерживает встроенное аудио. Попробуйте скачать его
      <a :href="currentTrip.points[0].audio" download>по ссылке</a>.
    </audio>

    <audio
      v-show="$route.query.test"
      class="w-full"
      controls="true"
      type="audio/mpeg"
      :src="currentTrip.points[0].audio"
    >
      Ваш браузер не поддерживает встроенное аудио. Попробуйте скачать его
      <a :href="currentTrip.points[0].audio" download>по ссылке</a>.
    </audio>

    <audio
      v-show="$route.query.test"
      class="w-full"
      controls="true"
      type="audio/mpeg"
      :src="currentTrip.points[0].audio"
    ></audio>
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();
const tripsStore = useTripsStore();

const country = computed(() => route.params.country);
const city = computed(() => route.params.city);
const trip = computed(() => route.params.trip);

const currentTrip = computed(() => {
  if (!tripsStore.trips?.countries?.length) return null;

  return tripsStore.trips.countries
    .find((x) => x.name === country.value)
    ?.cities.find((x) => x.name === city.value)
    ?.trips.find((x) => x.name === trip.value);
});

const currentPoints = computed(() => currentTrip.value?.points ?? []);
</script>
