import { defineStore } from "pinia";
import type { Trips } from "~/types/index.types";

export const useTripsStore = defineStore("trips", () => {
  const trips = ref<Trips>({ countries: [] });

  return { trips };
});
