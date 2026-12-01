import { gymConfig } from '@/content/gym-config';
import { LocationMap } from '@/components/ui/location-map';
import { httpsUrl } from '@/lib/format';
import { isPreview } from '@/lib/preview';

export function Location() {
  const location = gymConfig.location;
  const hours = location.hours ?? (isPreview ? location.hoursPlaceholder : null);
  const directions = httpsUrl(location.directionsUrl);
  const business = httpsUrl(location.googleBusinessUrl);
  const candidate = httpsUrl(location.embedUrl);
  const embed = candidate ? new URL(candidate) : null;
  const verifiedEmbed =
    location.embedVerified &&
    embed &&
    ['www.google.com', 'maps.google.com'].includes(embed.hostname) &&
    embed.pathname.startsWith('/maps/embed')
      ? candidate
      : null;
  return (
    <section
      id="location" data-bg-section="location"
      className="training location"
      aria-labelledby="location-title"
      tabIndex={-1}
    >
      <h2 id="location-title">{location.heading}</h2>
      <div className="location-grid">
        <div>
          <address>{gymConfig.address}</address>
          {hours && (
            <p className="location-hours">
              {location.hoursLabel}: {hours}
            </p>
          )}
          <div className="contact-actions">
            {directions && (
              <a className="button" href={directions}>
                {gymConfig.story.directions}
              </a>
            )}
            {business && (
              <a className="button button-secondary" href={business}>
                {location.businessLabel}
              </a>
            )}
          </div>
        </div>
        <LocationMap
          embedUrl={verifiedEmbed}
          title={`${gymConfig.identity.name} ${gymConfig.identity.branch} ${location.mapTitle}`}
          placeholder={location.mapPlaceholder}
          copy={{
            note: location.mapNote,
            load: location.loadMap,
            noscript: location.mapNoscript,
          }}
        />
      </div>
    </section>
  );
}
