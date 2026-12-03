import { combineReducers } from '@reduxjs/toolkit';
import offersReducer, { initialOffersState } from './offers-reducer';
import userReducer, { initialUserState } from './user-reducer';
import offerPageReducer, { initialOfferPageState } from './offer-page-reducer';

const reducer = combineReducers({
  catalog: offersReducer,
  user: userReducer,
  offerPage: offerPageReducer,
});

export type State = ReturnType<typeof reducer>;

export const initialState: State = {
  catalog: initialOffersState,
  user: initialUserState,
  offerPage: initialOfferPageState,
};

export default reducer;
