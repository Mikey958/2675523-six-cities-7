import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { changeActiveOffer, changeCity, changeSortType, setAuthorizationStatus, setUserInfo } from '../../store/action';
import { type AppDispatch, type RootState } from '../../store';
import { dropToken } from '../../services/token';
import { AuthorizationStatus } from '../../types/authorization-status';
import { type SortType } from '../../types/sort-type';
import sortOffers from '../../utils/sort-offers';
import CitiesList from '../cities-list/cities-list';
import Map from '../map/map';
import OffersList from '../offers-list/offers-list';
import SortingOptions from '../sorting-options/sorting-options';
import Spinner from '../spinner/spinner';

const cities = ['Paris', 'Cologne', 'Brussels', 'Amsterdam', 'Hamburg', 'Dusseldorf'];

function MainPage() {
  const dispatch = useDispatch<AppDispatch>();
  const currentCity = useSelector((state: RootState) => state.city);
  const offers = useSelector((state: RootState) => state.offers);
  const isOffersLoading = useSelector((state: RootState) => state.isOffersLoading);
  const sortType = useSelector((state: RootState) => state.sortType);
  const activeOfferId = useSelector((state: RootState) => state.activeOfferId);
  const authorizationStatus = useSelector((state: RootState) => state.authorizationStatus);
  const user = useSelector((state: RootState) => state.user);
  const cityOffers = useMemo(() => offers.filter((offer) => offer.city === currentCity), [currentCity, offers]);
  const sortedOffers = useMemo(() => sortOffers(cityOffers, sortType), [cityOffers, sortType]);

  if (isOffersLoading || authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  const handleSignOut = () => {
    dropToken();
    dispatch(setUserInfo(null));
    dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
  };

  return (
    <div className="page page--gray page--main">
      <header className="header">
        <div className="container">
          <div className="header__wrapper">
            <div className="header__left">
              <Link className="header__logo-link header__logo-link--active" to="/">
                <img className="header__logo" src="/markup/img/logo.svg" alt="6 cities logo" width="81" height="41" />
              </Link>
            </div>
            <nav className="header__nav">
              <ul className="header__nav-list">
                {authorizationStatus === AuthorizationStatus.Auth && user ? (
                  <>
                    <li className="header__nav-item user">
                      <Link className="header__nav-link header__nav-link--profile" to="/favorites">
                        <div className="header__avatar-wrapper user__avatar-wrapper">
                          {user.avatarUrl && <img className="header__avatar user__avatar" src={user.avatarUrl} width="20" height="20" alt="" />}
                        </div>
                        <span className="header__user-name user__name">{user.email}</span>
                        <span className="header__favorite-count">{offers.filter((offer) => offer.isFavorite).length}</span>
                      </Link>
                    </li>
                    <li className="header__nav-item">
                      <button className="header__nav-link button" type="button" onClick={handleSignOut}>
                        <span className="header__signout">Sign out</span>
                      </button>
                    </li>
                  </>
                ) : (
                  <li className="header__nav-item">
                    <Link className="header__nav-link" to="/login">
                      <span className="header__login">Sign in</span>
                    </Link>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      <main className="page__main page__main--index">
        <h1 className="visually-hidden">Cities</h1>
        <div className="tabs">
          <section className="locations container">
            <CitiesList
              cities={cities}
              currentCity={currentCity}
              onCityClick={(city) => dispatch(changeCity(city))}
            />
          </section>
        </div>
        <div className="cities">
          <div className="cities__places-container container">
            <section className="cities__places places">
              <h2 className="visually-hidden">Places</h2>
              <b className="places__found">{cityOffers.length} places to stay in {currentCity}</b>
              <SortingOptions
                sortType={sortType}
                onSortTypeChange={(nextSortType: SortType) => dispatch(changeSortType(nextSortType))}
              />
              {cityOffers.length > 0 ? (
                <OffersList
                  offers={sortedOffers}
                  activeOfferId={activeOfferId}
                  onActiveOfferChange={(offerId) => dispatch(changeActiveOffer(offerId))}
                />
              ) : (
                <div className="cities__places-list places__list tabs__content">
                  <p>No places to stay available</p>
                </div>
              )}
            </section>
            <div className="cities__right-section">
              <Map offers={cityOffers} activeOfferId={activeOfferId} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default MainPage;
