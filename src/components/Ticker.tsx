/**
 * Hallmark ticker. The items are the things actually stamped or measured on a
 * ring, not marketing lines — it reads like the strip of stock a bench works
 * from. The track is duplicated so the loop has no seam.
 */
export default function Ticker({ items }: { items: string[] }) {
  const track = [...items, ...items];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {track.map((item, i) => (
          <span className="ticker-item" key={`${item}-${i}`}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
