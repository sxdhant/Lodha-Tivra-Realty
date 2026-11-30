'use client';

import { useState } from 'react';
import { BloomField } from '@/components/BloomField';
import { useResidenceUI } from '@/components/ResidenceProvider';
import { residences } from '@/lib/residences';

// Schematic map: the Outer Ring Road reference point at the centre, distance compressed by a square root so the
// outer residences fit. Coordinates are rounded so server and client render the same values.
const CENTRE = 300;
const SCALE = 60;
const RINGS_KM = [15, 10, 5];

const round = (value: number) => Math.round(value * 10) / 10;
const radius = (km: number) => SCALE * Math.sqrt(km);
const place = (km: number, bearing: number) => {
  const angle = (bearing * Math.PI) / 180;
  return {
    x: round(CENTRE + radius(km) * Math.sin(angle)),
    y: round(CENTRE - radius(km) * Math.cos(angle)),
  };
};

// A project with no distance yet has no pin, and is listed after the rest.
const pins = residences.flatMap((r) => (r.map ? [{ residence: r, map: r.map, ...place(r.map.km, r.map.bearing) }] : []));
const byDistance = [...residences].sort((a, b) => (a.map?.km ?? Infinity) - (b.map?.km ?? Infinity));

export function WhereWeBuild() {
  const { openResidence } = useResidenceUI();
  const [highlighted, setHighlighted] = useState<string | null>(null);

  return (
    <section className="where" id="where" aria-labelledby="where-title">
      <BloomField />
      <div className="wrap grid">
        <div className="where__head">
          <h2 className="where__title" id="where-title">
            Locations
          </h2>
          <p className="where__intro">
            Distances are measured from the Outer Ring Road. Lodha Azur is at Akshayanagar, off Bannerghatta Road to the south,
            Lodha Haven is on Hosa Road, off HSR Layout, and Lodha Elanza is further out on Sarjapur Road. Lodha Whitefield, at Hope Farm Junction, is coming soon, and Lodha Beaumont Estate is at Sadahalli, near the airport to the north.
          </p>
        </div>

        <figure className="where__map">
          <svg className="map" viewBox="0 0 600 600" role="img" aria-labelledby="map-title map-desc">
            <title id="map-title">Schematic map of residences around Bengaluru</title>
            <desc id="map-desc">
              Each residence is placed by its direction and distance from the Outer Ring Road, with rings at 5, 10
              and 15 kilometres. Distances are compressed toward the edge so the outer residences fit.
            </desc>
            <g className="map__rings">
              {RINGS_KM.map((km) => (
                <circle key={km} cx={CENTRE} cy={CENTRE} r={round(radius(km))} />
              ))}
            </g>
            <g className="map__ring-labels">
              {RINGS_KM.map((km) => (
                <text key={km} x={CENTRE} y={round(CENTRE - radius(km) + 22)}>
                  {km} km
                </text>
              ))}
            </g>
            <g className="map__north">
              <path d="M560 78V44M554 52l6-8 6 8" />
              <text x="560" y="96">
                N
              </text>
            </g>
            <g className="map__centre">
              <path d="M293 300h14M300 293v14" />
              <text x="312" y="320">
                Outer Ring Road
              </text>
            </g>
            {pins.map(({ residence: r, map, x, y }) => {
              const left = map.label === 'left';
              return (
                <g
                  key={r.id}
                  className={`map__pin${highlighted === r.id ? ' is-active' : ''}`}
                  onPointerEnter={() => setHighlighted(r.id)}
                  onPointerLeave={() => setHighlighted(null)}
                  onClick={() => openResidence(r.id)}
                >
                  <circle className="map__halo" cx={x} cy={y} r="13" />
                  <circle className="map__dot" cx={x} cy={y} r="5" />
                  <text x={round(left ? x - 13.5 : x + 13.5)} y={round(y + 5)} textAnchor={left ? 'end' : undefined}>
                    {r.name}
                  </text>
                  <text
                    className="map__km"
                    x={round(left ? x - 13.5 : x + 13.5)}
                    y={round(y + 5)}
                    dy="1.3em"
                    textAnchor={left ? 'end' : undefined}
                  >
                    {map.km}&nbsp;km
                  </text>
                </g>
              );
            })}
          </svg>
        </figure>

        <div className="where__places">
          <ul className="where__list">
            {byDistance.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  className={highlighted === r.id ? 'is-active' : undefined}
                  aria-haspopup="dialog"
                  onPointerEnter={() => setHighlighted(r.id)}
                  onPointerLeave={() => setHighlighted(null)}
                  onFocus={() => setHighlighted(r.id)}
                  onBlur={() => setHighlighted(null)}
                  onClick={(event) => openResidence(r.id, event.currentTarget)}
                >
                  <span className="where__name">{r.name}</span>
                  <span className="where__area">{r.area}</span>
                  <span className="where__distance">{r.map ? `${r.map.km}\u00a0km` : (r.orrTime ?? r.statusLabel)}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="where__note">Approximate distances from the Outer Ring Road.</p>
        </div>
      </div>
    </section>
  );
}
