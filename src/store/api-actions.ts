import { createAsyncThunk } from '@reduxjs/toolkit';
import { type AxiosInstance } from 'axios';
import { type Offer } from '../types/offer';

type ServerOffer = Omit<Offer, 'id' | 'city' | 'description' | 'location'> & {
  id: number;
  city: {
    name: string;
    location: {
      latitude: number;
      longitude: number;
      zoom: number;
    };
  };
  description: string;
  location: {
    latitude: number;
    longitude: number;
    zoom: number;
  };
};

export const fetchOffers = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'offers/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<ServerOffer[]>('/offers');

    return data.map((serverOffer) => ({
      ...serverOffer,
      id: String(serverOffer.id),
      city: serverOffer.city.name,
      description: [serverOffer.description],
      location: {
        latitude: serverOffer.location.latitude,
        longitude: serverOffer.location.longitude,
      },
    }));
  }
);
