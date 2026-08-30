import type { TripCity, TripCountry, TripData, Trips } from "../model/trip";

/**
 * Поиск по дереву маршрутов по человекочитаемым `name` из параметров роута.
 * Логика домена нужна сразу нескольким страницам (country, city, trip),
 * поэтому живёт в сущности, а не в конкретной странице.
 */
export const findCountry = (
  trips: Trips | undefined,
  countryName: string
): TripCountry | undefined =>
  trips?.countries?.find((country) => country.name === countryName);

export const findCity = (
  trips: Trips | undefined,
  countryName: string,
  cityName: string
): TripCity | undefined =>
  findCountry(trips, countryName)?.cities?.find(
    (city) => city.name === cityName
  );

export const findTrip = (
  trips: Trips | undefined,
  countryName: string,
  cityName: string,
  tripName: string
): TripData | undefined =>
  findCity(trips, countryName, cityName)?.trips?.find(
    (trip) => trip.name === tripName
  );
