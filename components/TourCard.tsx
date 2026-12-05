import Link from "next/link";
import { bg, fmtDate, greet, waLink } from "@/lib/data";
import { fmtPrice } from "@/lib/packages";

export type TourCardData = {
  slug: string; name: string; days: number; nights: number | null; blurb: string; img: string; g: string;
  next_departure: string | null; location: string; departs: string; from_cities: string; price_pkr: number | null; highlights: string[];
};

const Pin = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
const Check = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="var(--lime)" /><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#141613" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export const dn = (t: Pick<TourCardData, "days" | "nights">) => `${t.days}D / ${t.nights ?? Math.max(0, t.days - 1)}N`;

export function bookMessage(t: TourCardData) {
  const price = fmtPrice(t.price_pkr);
  return `${greet}I would like to book the ${t.name} (${dn(t).replace(/ /g, "")})${price ? ` at ${price} per person` : ""}.` +
    `${t.departs ? ` Departure: ${t.departs}.` : ""} Group size: __. Pickup city: __.`;
}

export default function TourCard({ t }: { t: TourCardData }) {
  const href = `/trips/${t.slug}`;
  const price = fmtPrice(t.price_pkr);
  const next = fmtDate(t.next_departure);
  const hl = t.highlights.slice(0, 5);
  const more = t.highlights.length - hl.length;
  return (
    <article className="trip-card tilt tour-card">
      <Link href={href} className="tour-media" style={{ background: bg(t.g, t.img) }} aria-label={`${t.name}: view all details`}>
        <span className="tour-days">{dn(t)}</span>
        {t.location && <span className="tour-loc"><Pin />{t.location}</span>}
      </Link>

      <div className="tour-body">
        <h3 className="h-sans tour-title"><Link href={href}>{t.name}</Link></h3>
        <p className="tour-blurb">{t.blurb}</p>
        {hl.length > 0 && (
          <ul className="tour-hl">
            {hl.map((h) => <li key={h}><Check /><span>{h}</span></li>)}
            {more > 0 && <li className="tour-more"><Link href={href}>+{more} more</Link></li>}
          </ul>
        )}
      </div>

      <dl className="tour-meta">
        <div><dt>Duration</dt><dd>{dn(t)}</dd></div>
        <div><dt>Departs</dt><dd>{t.departs || "On request"}{next && <small>Next: {next}</small>}</dd></div>
        <div><dt>From</dt><dd>{t.from_cities || "Rawalpindi / Islamabad"}</dd></div>
      </dl>

      <div className="tour-foot">
        <div className="tour-price">
          {price ? (
            <><small>Starting from</small><span><b>{price}</b> <em>/ person</em></span></>
          ) : (
            <><small>Pricing</small><span><b className="tour-req">Price on request</b></span></>
          )}
        </div>
        <div className="tour-actions">
          <a href={waLink(bookMessage(t))} target="_blank" rel="noopener noreferrer" className="tour-book">Book now</a>
          <Link href={href} className="btn-3d">
            <span>View All Details</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
