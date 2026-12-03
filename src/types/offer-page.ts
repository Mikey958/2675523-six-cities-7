import { type Offer, type OfferDetails } from './offer';
import { type Review } from './review';

export type OfferPageData = {
  offer: OfferDetails;
  nearbyOffers: Offer[];
  reviews: Review[];
};

export type OfferPageState = {
  data: OfferPageData | null;
  isLoading: boolean;
  isNotFound: boolean;
  loadingError: string | null;
  requestedOfferId: string | null;
  requestId: string | null;
  submittingCommentOfferId: string | null;
  commentError: {
    offerId: string;
    message: string;
  } | null;
};
