import './spinner.css';

function Spinner() {
  return (
    <div className="page-loading" role="status" aria-label="Loading offers">
      <span className="page-loading__spinner" />
      <span className="visually-hidden">Loading offers</span>
    </div>
  );
}

export default Spinner;
