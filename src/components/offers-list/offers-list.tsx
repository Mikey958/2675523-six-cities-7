import { useState } from 'react';
import { type Offer } from '../../types/offer';
import PlaceCard from '../place-card/place-card';

type OffersListProps = {
  offers: Offer[];
  cardType?: 'cities' | 'near-places';
  activeOfferId?: string | null;
  onActiveOfferChange?: (offerId: string | null) => void;
};

function OffersList({
  offers,
  cardType = 'cities',
  activeOfferId,
  onActiveOfferChange,
}: OffersListProps) {
  const [localActiveOfferId, setLocalActiveOfferId] = useState<string | null>(null);
  const currentActiveOfferId = activeOfferId === undefined ? localActiveOfferId : activeOfferId;
  const listClassName = cardType === 'near-places'
    ? 'near-places__list places__list'
    : 'cities__places-list places__list tabs__content';

  const setCurrentActiveOffer = (offerId: string | null) => {
    if (activeOfferId === undefined) {
      setLocalActiveOfferId(offerId);
    }
    onActiveOfferChange?.(offerId);
  };

  return (
    <div className={listClassName}>
      {offers.map((offer) => (
        <PlaceCard
          offer={offer}
          cardType={cardType}
          key={offer.id}
          isActive={offer.id === currentActiveOfferId}
          onMouseEnter={() => setCurrentActiveOffer(offer.id)}
          onMouseLeave={() => setCurrentActiveOffer(null)}
        />
      ))}
    </div>
  );
}

export default OffersList;
