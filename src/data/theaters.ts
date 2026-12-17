import type { HallId } from './archetypes';

export type Theater = {
  id: string;
  name: string;
  city: string;
  halls: HallId[];
};

export const CHAIN = { id: 'paribu', name: 'Paribu Cineverse' };

export const THEATERS: Theater[] = [
  { id: 'zorlu',         name: 'Zorlu Center',       city: 'İstanbul', halls: ['standard', 'imax', 'goldclass', 'starium'] },
  { id: 'istinye',       name: 'İstinyePark',        city: 'İstanbul', halls: ['standard', 'imax', 'goldclass'] },
  { id: 'kanyon',        name: 'Kanyon',             city: 'İstanbul', halls: ['standard', 'goldclass'] },
  { id: 'akbati',        name: 'Akbatı',             city: 'İstanbul', halls: ['standard', 'imax', 'fourdx'] },
  { id: 'cevahir',       name: 'Cevahir',            city: 'İstanbul', halls: ['standard'] },
  { id: 'marmara-park',  name: 'Marmara Park',       city: 'İstanbul', halls: ['standard', 'screenx'] },
  { id: 'vadistanbul',   name: 'Vadistanbul',        city: 'İstanbul', halls: ['standard', 'fourdx'] },
  { id: 'ankamall',      name: 'AnkaMall',           city: 'Ankara',   halls: ['standard', 'imax'] },
  { id: 'panora',        name: 'Panora',             city: 'Ankara',   halls: ['standard', 'goldclass'] },
  { id: 'kentpark',      name: 'Kentpark',           city: 'Ankara',   halls: ['standard', 'screenx'] },
  { id: 'mallofantalya', name: 'Mall of Antalya',    city: 'Antalya',  halls: ['standard', 'imax'] },
  { id: 'forum-izmir',   name: 'Forum Bornova',      city: 'İzmir',    halls: ['standard', 'goldclass'] },
  { id: 'mavibahce',     name: 'Mavibahçe',          city: 'İzmir',    halls: ['standard', 'fourdx'] },
  { id: 'piazza',        name: 'Piazza',             city: 'Samsun',   halls: ['standard'] },
];

export const CITIES = Array.from(new Set(THEATERS.map((t) => t.city))).sort();

// Current hype. Drop an MP4 for each film in /public/trailers/ (same-origin, no CORS).
// The screen falls back to a title poster if the file is missing.
export type Movie = { id: string; title: string; trailerUrl: string };
export const MOVIES: Movie[] = [
  { id: 'dune2',    title: 'Dune: Part Two', trailerUrl: '/trailers/dune2.mp4' },
  { id: 'doomsday', title: 'Doomsday',       trailerUrl: '/trailers/doomsday.mp4' },
];
