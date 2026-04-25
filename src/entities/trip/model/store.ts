import { defineStore } from "pinia";
import type { Trips } from "@/shared/types";

export const useTripsStore = defineStore("trips", () => {
  const trips = ref<Trips>({ countries: [] });

  return { trips };
});
