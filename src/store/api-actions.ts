import { createAsyncThunk } from '@reduxjs/toolkit';
import { type AxiosInstance } from 'axios';
import { type Offer } from '../types/offer';
import { type ServerOfferPreview } from '../types/server-data';
import { adaptOfferPreview } from '../services/server-data-adapter';

export const fetchOffers = createAsyncThunk<Offer[], void, { extra: AxiosInstance }>(
  'offers/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<ServerOfferPreview[]>('/offers');
    return data.map(adaptOfferPreview);
  }
);
