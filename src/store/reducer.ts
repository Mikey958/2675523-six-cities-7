import { createReducer } from '@reduxjs/toolkit';
import { changeActiveOffer, changeCity, changeSortType, loadOffers } from './action';
import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';

export type State = {
  city: string;
  offers: Offer[];
  sortType: SortType;
  activeOfferId: string | null;
};

export const initialState: State = {
  city: 'Paris',
  offers: [],
  sortType: 'Popular',
  activeOfferId: null,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
      state.activeOfferId = null;
    })
    .addCase(loadOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(changeSortType, (state, action) => {
      state.sortType = action.payload;
    })
    .addCase(changeActiveOffer, (state, action) => {
      state.activeOfferId = action.payload;
    });
});

export default reducer;
