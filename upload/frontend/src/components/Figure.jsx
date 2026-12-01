// A NUMBER THAT IS NOT READY YET
//
// While a count is still loading from the API, this renders a shimmering bar
// of roughly the right width instead of "0". A zero on a page about donors and
// units would say the register is empty; the bar says "still counting".

export default function Figure({ value, ready = true, width = '2.4ch', format = true }) {
  const missing = value === null || value === undefined || Number.isNaN(value);

  if (!ready || missing) {
    return (
      <span className="fig-wait" style={{ width }} role="status" aria-label="Loading">
        <span className="sr-only">Loading</span>
      </span>
    );
  }

  return (
    <>
      {format && typeof value === 'number' ? value.toLocaleString('en-GB') : value}
    </>
  );
}
