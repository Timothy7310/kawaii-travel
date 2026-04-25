export type TripPoint = {
  audio: string;
  coordinates: [number, number];
  orderNumber?: string;
  title?: string;
  text?: string;
  images?: { src: string; alt: string; source?: { name: string; link: string } }[];
};

export type TripData = {
  id: number;
  name: string;
  points: TripPoint[];
  title: string;
  url: string;
};

export type TripCity = {
  id: number;
  name: string;
  title: string;
  trips: TripData[];
  url: string;
};

export type TripCountry = {
  cities: TripCity[];
  id: number;
  name: string;
  title: string;
  url: string;
};

export type Trips = {
  countries: TripCountry[];
};
