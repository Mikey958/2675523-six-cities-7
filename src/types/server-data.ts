import { type OfferType } from './offer';

export type ServerLocation = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type ServerCity = {
  name: string;
  location: ServerLocation;
};

export type ServerOfferPreview = {
  id: number;
  title: string;
  type: OfferType;
  price: number;
  rating: number;
  isPremium: boolean;
  isFavorite: boolean;
  previewImage: string;
  city: ServerCity;
  location: ServerLocation;
};

export type ServerOfferDetails = ServerOfferPreview & {
  images: string[];
  description: string;
  bedrooms: number;
  maxAdults: number;
  goods: string[];
  host: {
    name: string;
    avatarUrl: string;
    isPro: boolean;
  };
};

export type ServerReview = {
  id: number | string;
  date: string;
  user: {
    name: string;
    avatarUrl: string;
    isPro: boolean;
  };
  rating: number;
  comment: string;
};
