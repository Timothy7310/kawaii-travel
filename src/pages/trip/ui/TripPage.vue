<template>
    <h1 class="text-2xl font-medium">{{ currentTrip?.title }}</h1>
    <ClientOnly>
        <TripMap
            v-if="currentPoints.length > 0"
            :tour-route="currentPoints"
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
import { TripMap } from "@/widgets/trip-map";
import { useTripsStore } from "@/entities/trip";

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
