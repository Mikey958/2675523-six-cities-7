import { createAction } from '@reduxjs/toolkit';
import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';

export const changeCity = createAction<string>('offers/changeCity');
export const loadOffers = createAction<Offer[]>('offers/loadOffers');
export const changeSortType = createAction<SortType>('offers/changeSortType');
export const changeActiveOffer = createAction<string | null>('offers/changeActiveOffer');
