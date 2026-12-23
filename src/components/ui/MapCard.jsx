"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { ORG_NAME, contact, mapLink, mapQuery } from "@/content/site";
import "./MapCard.css";

/** Google Maps loads only when the visitor asks for it, which keeps pages fast. */
export default function MapCard({ zoom = 14 }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="map-card">
      {open ? (
        <iframe
          title={`${ORG_NAME} on Google Maps`}
          src={`https://maps.google.com/maps?q=${mapQuery}&z=${zoom}&output=embed`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map-card-cover">
          <MapPin size={28} aria-hidden="true" />
          <p>{contact.address}</p>
          <div className="map-card-actions">
            <button type="button" onClick={() => setOpen(true)}>
              Show map
            </button>
            <a href={mapLink} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
