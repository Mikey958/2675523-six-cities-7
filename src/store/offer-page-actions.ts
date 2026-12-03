import { createAsyncThunk } from '@reduxjs/toolkit';
import axios, { type AxiosInstance } from 'axios';
import { type OfferPageData, type OfferPageState } from '../types/offer-page';
import { type ServerOfferDetails, type ServerOfferPreview, type ServerReview } from '../types/server-data';
import { adaptOfferDetails, adaptOfferPreview, adaptReview } from '../services/server-data-adapter';
import { type Review } from '../types/review';

type ThunkConfig = {
  extra: AxiosInstance;
  rejectValue: {
    isNotFound: boolean;
    message: string;
  };
};

type NewReview = {
  offerId: string;
  comment: string;
  rating: number;
};

const getErrorMessage = (error: unknown): { status: number; message: string } => {
  if (axios.isAxiosError(error)) {
    return {
      status: error.response?.status ?? 0,
      message: error.message,
    };
  }

  return {
    status: 0,
    message: 'Request failed',
  };
};

export const fetchOfferPage = createAsyncThunk<OfferPageData, string, ThunkConfig>(
  'offerPage/fetchData',
  async (offerId, { extra: api, rejectWithValue }) => {
    let offerExists = false;

    try {
      const { data: serverOffer } = await api.get<ServerOfferDetails>(`/offers/${offerId}`);
      offerExists = true;
      const [nearbyResponse, reviewsResponse] = await Promise.all([
        api.get<ServerOfferPreview[]>(`/offers/${offerId}/nearby`),
        api.get<ServerReview[]>(`/comments/${offerId}`),
      ]);

      return {
        offer: adaptOfferDetails(serverOffer),
        nearbyOffers: nearbyResponse.data.map(adaptOfferPreview),
        reviews: reviewsResponse.data.map(adaptReview),
      };
    } catch (error) {
      const requestError = getErrorMessage(error);
      return rejectWithValue({
        isNotFound: !offerExists && requestError.status === 404,
        message: requestError.message,
      });
    }
  },
  {
    condition: (offerId, { getState }) => {
      const { offerPage } = getState() as { offerPage: Pick<OfferPageState, 'isLoading' | 'requestedOfferId'> };
      return !(offerPage.isLoading && offerPage.requestedOfferId === offerId);
    },
  }
);

type PostReviewThunkConfig = {
  extra: AxiosInstance;
  rejectValue: string;
};

export const postReview = createAsyncThunk<Review, NewReview, PostReviewThunkConfig>(
  'offerPage/postReview',
  async ({ offerId, comment, rating }, { extra: api, rejectWithValue }) => {
    try {
      const { data } = await api.post<ServerReview>(`/comments/${offerId}`, { comment, rating });
      return adaptReview(data);
    } catch (error) {
      const { message } = getErrorMessage(error);
      return rejectWithValue(message);
    }
  }
);
