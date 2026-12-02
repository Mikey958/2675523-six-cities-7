import { type Offer } from '../types/offer';
import { type SortType } from '../types/sort-type';

function sortOffers(offers: Offer[], sortType: SortType): Offer[] {
  switch (sortType) {
    case 'Price: low to high':
      return [...offers].sort((offerA, offerB) => offerA.price - offerB.price);
    case 'Price: high to low':
      return [...offers].sort((offerA, offerB) => offerB.price - offerA.price);
    case 'Top rated first':
      return [...offers].sort((offerA, offerB) => offerB.rating - offerA.rating);
    case 'Popular':
      return offers;
  }
}

export default sortOffers;
