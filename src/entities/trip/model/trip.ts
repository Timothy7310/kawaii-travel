import { defineStore } from "pinia";
import { ref } from "vue";

export type TripPointImageSource = {
  link: string;
  name: string;
};

export type TripPointImage = {
  src: string;
  alt?: string;
  source?: TripPointImageSource;
};

export type TripPoint = {
  audio: string;
  coordinates: [number, number];
  orderNumber?: string;
  title?: string;
  text?: string;
  images?: TripPointImage[];
};

export type TripData = {
  id: number;
  name: string;
  points: TripPoint[];
  show: boolean;
  title: string;
  url: string;
};

export type TripCity = {
  id: number;
  name: string;
  show: boolean;
  title: string;
  trips: TripData[];
  url: string;
};

export type TripCountry = {
  cities: TripCity[];
  id: number;
  name: string;
  show: boolean;
  title: string;
  url: string;
};

export type Trips = {
  countries: TripCountry[];
};

export const useTripsStore = defineStore("trips", () => {
  const trips = ref<Trips>({ countries: [] });

  return { trips };
});
