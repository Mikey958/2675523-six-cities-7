import { memo } from 'react';
import { type Offer } from '../../types/offer';
import PlaceCard from '../place-card/place-card';

type OfferListItemProps = {
  offer: Offer;
  cardType: 'cities' | 'near-places';
  isActive: boolean;
  onActiveOfferChange: (offerId: string | null) => void;
};

function OfferListItem({ offer, cardType, isActive, onActiveOfferChange }: OfferListItemProps) {
  return (
    <PlaceCard
      offer={offer}
      cardType={cardType}
      isActive={isActive}
      onMouseEnter={() => onActiveOfferChange(offer.id)}
      onMouseLeave={() => onActiveOfferChange(null)}
    />
  );
}

const MemoizedOfferListItem = memo(OfferListItem);

export default MemoizedOfferListItem;
