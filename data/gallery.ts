import { images } from "@/data/images";
import type { GalleryCategory, GalleryItem } from "@/types";

export const galleryCategories: Array<GalleryCategory | "All"> = [
  "All",
  "Rescue",
  "Daily Life",
  "Festivals",
  "Volunteers",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    category: "Rescue",
    title: "Nandini's first morning",
    aspect: "portrait",
    image: {
      ...images.cowForest,
      alt: "Nandini standing beneath trees on her first morning at the shelter",
    },
  },
  {
    id: "g2",
    category: "Daily Life",
    title: "The first feeding round",
    aspect: "landscape",
    image: {
      ...images.cowField,
      alt: "A cow grazing during the first feeding round",
    },
  },
  {
    id: "g3",
    category: "Festivals",
    title: "Diyas for Gopashtami",
    aspect: "square",
    image: {
      ...images.diya,
      alt: "Handmade diyas lit for the Gopashtami evening",
    },
  },
  {
    id: "g4",
    category: "Volunteers",
    title: "Fodder team, Monday morning",
    aspect: "landscape",
    image: {
      ...images.volunteers,
      alt: "Volunteers carrying fodder on a Monday morning",
    },
  },
  {
    id: "g5",
    category: "Rescue",
    title: "A safe ride home",
    aspect: "square",
    image: {
      ...images.cowSunset,
      alt: "Cattle walking at sunset after a rescue",
    },
  },
  {
    id: "g6",
    category: "Daily Life",
    title: "Afternoon under the neem",
    aspect: "portrait",
    image: {
      ...images.cowBlueSky,
      alt: "A cow resting under a neem tree in the afternoon",
    },
  },
  {
    id: "g7",
    category: "Festivals",
    title: "Makar Sankranti puja",
    aspect: "portrait",
    image: {
      ...images.incense,
      alt: "Incense burning during Makar Sankranti puja",
    },
  },
  {
    id: "g8",
    category: "Volunteers",
    title: "The Saturday crew",
    aspect: "square",
    image: {
      ...images.volunteersGroup,
      alt: "The Saturday volunteer crew gathered at the gate",
    },
  },
  {
    id: "g9",
    category: "Daily Life",
    title: "New straw, new day",
    aspect: "landscape",
    image: {
      ...images.calves,
      alt: "A calf resting on fresh straw bedding",
    },
  },
  {
    id: "g10",
    category: "Rescue",
    title: "Shyama's first walk",
    aspect: "portrait",
    image: {
      ...images.rescue,
      alt: "Shyama taking her first careful steps after treatment",
    },
  },
  {
    id: "g11",
    category: "Volunteers",
    title: "Learning to approach calmly",
    aspect: "landscape",
    image: {
      ...images.care,
      alt: "A volunteer learning how to approach a cow calmly",
    },
  },
  {
    id: "g12",
    category: "Daily Life",
    title: "The green fields",
    aspect: "square",
    image: {
      ...images.pastures,
      alt: "The green paddock where the herd grazes",
    },
  },
];