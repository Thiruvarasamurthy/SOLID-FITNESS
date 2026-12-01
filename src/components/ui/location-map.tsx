'use client';

import { useCallback, useState } from 'react';

export function LocationMap({
  embedUrl,
  title,
  placeholder,
  copy,
}: {
  embedUrl: string | null;
  title: string;
  placeholder: string;
  copy: { note: string; load: string; noscript: string };
}) {
  const [loaded, setLoaded] = useState(false);
  const focusMap = useCallback((node: HTMLIFrameElement | null) => {
    // Transfer focus at replacement, never on an asynchronous network load.
    node?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="location-map">
      {embedUrl ? (
        loaded ? (
          <iframe
            src={embedUrl}
            title={title}
            referrerPolicy="no-referrer"
            allowFullScreen
            tabIndex={0}
            ref={focusMap}
          />
        ) : (
          <div className="map-placeholder">
            <p>{copy.note}</p>
            <button
              type="button"
              className="button"
              onClick={() => setLoaded(true)}
            >
              {copy.load}
            </button>
            <noscript>{copy.noscript}</noscript>
          </div>
        )
      ) : (
        <div className="map-placeholder">
          <p>{placeholder}</p>
        </div>
      )}
    </div>
  );
}
