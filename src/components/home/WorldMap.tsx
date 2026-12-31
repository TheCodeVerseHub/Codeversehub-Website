import { WORLD_MAP_MASK } from "@/components/home/world-map-data";

/** Build the dot list once at module load — 1,273 land cells. */
const landDots = WORLD_MAP_MASK.flatMap((row, rowIndex) => {
  const cells: { column: number; row: number }[] = [];
  for (let column = 0; column < row.length; column += 1) {
    if (row[column] === "1") {
      cells.push({ column, row: rowIndex });
    }
  }
  return cells;
});

export default function WorldMap() {
  return (
    <div className="cvh-map-frame">
      <div className="cvh-map-head">
        <span className="cvh-map-eyebrow">Open source, built in public</span>
        <span className="cvh-map-count">Worldwide</span>
      </div>

      <div
        className="cvh-contact-map"
        role="img"
        aria-label="Dotted world map illustration"
      >
        <div className="cvh-map-dots" aria-hidden="true">
          {landDots.map(({ column, row }) => (
            <span
              key={`${column}-${row}`}
              className="cvh-map-dot"
              style={{ gridColumn: column + 1, gridRow: row + 1 }}
            />
          ))}
        </div>
      </div>

      <div className="cvh-map-legend">
        <span className="cvh-map-legend-dot" aria-hidden="true" />
        Contributions welcome from anywhere
      </div>
    </div>
  );
}
