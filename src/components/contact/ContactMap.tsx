import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { hospital } from '../../data/site';

const MAP_QUERY = 'Blue Area, Islamabad, Pakistan';
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=12&hl=en&output=embed`;
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

export function ContactMap() {
  return (
    <div className="contact-map">
      <div className="contact-map__stage">
        <iframe
          title="Google map of the Blue Area, Islamabad area, used as an illustrative reference for the fictional Aurelia Care Hospital"
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="contact-map__caption">
          <MapPin size={14} aria-hidden="true" />
          Google Maps · Blue Area, Islamabad
        </div>
      </div>
      <div className="contact-map__directions">
        <span className="contact-map__directions-icon" aria-hidden="true">
          <Navigation size={19} />
        </span>
        <div>
          <h3>Getting here</h3>
          <p>
            {hospital.address.line1}, {hospital.locationPrompt}. The address is fictional and the
            map is centred on Blue Area, Islamabad only as a real-world geographic reference.
          </p>
          <dl className="contact-map__facts">
            <div>
              <dt>Parking</dt>
              <dd>Illustrative basement parking, levels P1–P2</dd>
            </div>
            <div>
              <dt>Access</dt>
              <dd>Step-free entrance from the Jinnah Avenue side</dd>
            </div>
            <div>
              <dt>Metro</dt>
              <dd>Metrobus 7th Avenue station, an 8-minute walk</dd>
            </div>
          </dl>
          <a href={MAP_LINK} className="text-link" target="_blank" rel="noreferrer noopener">
            Open in Google Maps
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
