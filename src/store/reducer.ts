import { createReducer } from '@reduxjs/toolkit';
import { changeActiveOffer, changeCity, changeSortType, setAuthorizationStatus, setUserInfo } from './action';
import { fetchOffers } from './api-actions';
import { checkAuth, login } from './auth-actions';
import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';
import { AuthorizationStatus, type AuthorizationStatus as AuthorizationStatusType } from '../types/authorization-status';
import { type UserInfo } from '../types/user';

export type State = {
  city: string;
  offers: Offer[];
  isOffersLoading: boolean;
  sortType: SortType;
  activeOfferId: string | null;
  authorizationStatus: AuthorizationStatusType;
  user: UserInfo | null;
};

export const initialState: State = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  sortType: 'Popular',
  activeOfferId: null,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
};

const reducer = createReducer(initialState, (builder) => {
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
    })
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserInfo, (state, action) => {
      state.user = action.payload;
    })
    .addCase(checkAuth.pending, (state) => {
      state.authorizationStatus = AuthorizationStatus.Unknown;
    })
    .addCase(checkAuth.fulfilled, (state, action) => {
      state.user = action.payload;
    })
    .addCase(checkAuth.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.user = null;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.authorizationStatus = AuthorizationStatus.Auth;
      state.user = action.payload;
    })
    .addCase(login.rejected, (state) => {
      state.authorizationStatus = AuthorizationStatus.NoAuth;
      state.user = null;
    });
});

export default reducer;
