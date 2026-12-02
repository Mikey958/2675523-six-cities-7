import { useState } from 'react';
import { SORT_TYPES, type SortType } from '../../types/sort-type';

type SortingOptionsProps = {
  sortType: SortType;
  onSortTypeChange: (sortType: SortType) => void;
};

function SortingOptions({ sortType, onSortTypeChange }: SortingOptionsProps) {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <form className="places__sorting" onSubmit={(event) => event.preventDefault()}>
      <span className="places__sorting-caption">Sort by</span>
      <button
        className="places__sorting-type button"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpened}
        onClick={() => setIsOpened((opened) => !opened)}
      >
        {sortType}
        <svg className="places__sorting-arrow" width="7" height="4">
          <use xlinkHref="#icon-arrow-select" />
        </svg>
      </button>
      <ul className={`places__options places__options--custom${isOpened ? ' places__options--opened' : ''}`} role="listbox">
        {SORT_TYPES.map((option) => (
          <li
            className={`places__option${option === sortType ? ' places__option--active' : ''}`}
            key={option}
            role="option"
            aria-selected={option === sortType}
            tabIndex={0}
            onClick={() => {
              onSortTypeChange(option);
              setIsOpened(false);
            }}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onSortTypeChange(option);
                setIsOpened(false);
              }
            }}
          >
            {option}
          </li>
        ))}
      </ul>
    </form>
  );
}

export default SortingOptions;
