import { createReducer } from '@reduxjs/toolkit';
import { changeActiveOffer, changeCity, changeSortType } from './action';
import { fetchOffers } from './api-actions';
import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';

export type OffersState = {
  city: string;
  offers: Offer[];
  isOffersLoading: boolean;
  sortType: SortType;
  activeOfferId: string | null;
};

export const initialOffersState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  sortType: 'Popular',
  activeOfferId: null,
};

const offersReducer = createReducer(initialOffersState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
      state.activeOfferId = null;
    })
    .addCase(fetchOffers.pending, (state) => {
      state.isOffersLoading = true;
    })
    .addCase(fetchOffers.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersLoading = false;
    })
    .addCase(fetchOffers.rejected, (state) => {
      state.isOffersLoading = false;
    })
    .addCase(changeSortType, (state, action) => {
      state.sortType = action.payload;
    })
    .addCase(changeActiveOffer, (state, action) => {
      state.activeOfferId = action.payload;
    });
});

export default offersReducer;
