import { createReducer } from '@reduxjs/toolkit';
import { changeActiveOffer, changeCity, changeSortType, setAuthorizationStatus, setUserInfo } from './action';
import { fetchOffers } from './api-actions';
import { checkAuth, login } from './auth-actions';
import { fetchOfferPage, postReview } from './offer-page-actions';
import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';
import { AuthorizationStatus, type AuthorizationStatus as AuthorizationStatusType } from '../types/authorization-status';
import { type UserInfo } from '../types/user';
import { type OfferPageState } from '../types/offer-page';

export type State = {
  city: string;
  offers: Offer[];
  isOffersLoading: boolean;
  sortType: SortType;
  activeOfferId: string | null;
  authorizationStatus: AuthorizationStatusType;
  user: UserInfo | null;
  offerPage: OfferPageState;
};

export const initialState: State = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  sortType: 'Popular',
  activeOfferId: null,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
  offerPage: {
    data: null,
    isLoading: false,
    isNotFound: false,
    loadingError: null,
    requestedOfferId: null,
    requestId: null,
    submittingCommentOfferId: null,
    commentError: null,
  },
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
    })
    .addCase(fetchOfferPage.pending, (state, action) => {
      state.offerPage.data = null;
      state.offerPage.isLoading = true;
      state.offerPage.isNotFound = false;
      state.offerPage.loadingError = null;
      state.offerPage.requestedOfferId = action.meta.arg;
      state.offerPage.requestId = action.meta.requestId;
      state.offerPage.commentError = null;
    })
    .addCase(fetchOfferPage.fulfilled, (state, action) => {
      if (state.offerPage.requestId !== action.meta.requestId) {
        return;
      }

      state.offerPage.data = action.payload;
      state.offerPage.isLoading = false;
    })
    .addCase(fetchOfferPage.rejected, (state, action) => {
      if (state.offerPage.requestId !== action.meta.requestId) {
        return;
      }

      state.offerPage.isLoading = false;
      state.offerPage.isNotFound = action.payload?.isNotFound ?? false;
      state.offerPage.loadingError = action.payload?.isNotFound ? null : action.payload?.message ?? action.error.message ?? 'Request failed';
    })
    .addCase(postReview.pending, (state, action) => {
      state.offerPage.submittingCommentOfferId = action.meta.arg.offerId;
      state.offerPage.commentError = null;
    })
    .addCase(postReview.fulfilled, (state, action) => {
      if (state.offerPage.data?.offer.id === action.meta.arg.offerId) {
        state.offerPage.data.reviews.unshift(action.payload);
      }

      if (state.offerPage.submittingCommentOfferId === action.meta.arg.offerId) {
        state.offerPage.submittingCommentOfferId = null;
      }
    })
    .addCase(postReview.rejected, (state, action) => {
      if (state.offerPage.submittingCommentOfferId === action.meta.arg.offerId) {
        state.offerPage.submittingCommentOfferId = null;
      }

      state.offerPage.commentError = {
        offerId: action.meta.arg.offerId,
        message: action.payload ?? action.error.message ?? 'Unable to submit comment',
      };
    });
});

export default reducer;
