import { useLayoutEffect } from 'react';
import { OFFLINE_CTA, useBookingIntent } from '../lib/booking-intent';
import { useContent } from '../lib/content';
import { nameLength } from '../lib/nameFit';
import { useSiteData } from '../lib/site-data';
import { Arrow } from './Arrow';
import { Wordmark } from './Wordmark';

/** Sticky, translucent; the Book button is there at every width. */
export function SiteHeader() {
  const { values } = useContent();
  const { startBooking, online } = useBookingIntent();
  const { business } = useSiteData();
  const name = !values['brand.logo'] && business.status === 'ready' ? business.data.name : null;
  // A long name gets its own setting (site.css, [data-name]); a logo has no name to set.
  const nameFit = name ? nameLength(name) : undefined;
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (nameFit) root.dataset.name = nameFit;
    else delete root.dataset.name;
  }, [nameFit]);
  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <a className="site-header__brand" href="#top" aria-label="Back to the top">
          <Wordmark />
        </a>
        <nav className="site-nav" aria-label="Sections">
          <ul>
            <li>
              <a href="#menu">{values['menu.title']}</a>
            </li>
            <li>
              <a href="#barbers">{values['team.title']}</a>
            </li>
            <li>
              <a href="#shop">{values['shop.title']}</a>
            </li>
            <li>
              <a href="#visit">{values['visit.title']}</a>
            </li>
          </ul>
        </nav>
        <a
          className="btn btn--primary btn--small site-header__cta"
          href="#book"
          onClick={(event) => {
            event.preventDefault();
            startBooking();
          }}
        >
          <span>{online ? 'Book' : OFFLINE_CTA}</span>
          <Arrow />
        </a>
      </div>
    </header>
  );
}
