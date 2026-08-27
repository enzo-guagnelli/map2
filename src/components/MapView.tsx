"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import type { Place } from "@/data/types";
import { CATEGORY_MAP } from "@/data/taxonomy";

const PARIS_CENTER: [number, number] = [48.8566, 2.3522];

function makeIcon(color: string) {
  const html = `<span style="
    display:block;
    width:12px;
    height:12px;
    border-radius:50%;
    background:${color};
  "></span>`;
  return L.divIcon({
    html,
    className: "place-marker",
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -6],
  });
}

export default function MapView({ places }: { places: Place[] }) {
  return (
    <MapContainer
      center={PARIS_CENTER}
      zoom={12}
      minZoom={9}
      scrollWheelZoom
      className="h-full w-full"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      {places.map((place) => {
        const category = CATEGORY_MAP[place.categorie];
        return (
          <Marker
            key={place.id}
            position={[place.latitude, place.longitude]}
            icon={makeIcon(category?.color ?? "#a3a3a3")}
          >
            <Popup>
              <div className="min-w-[180px]">
                {place.logo ? (
                  <img
                    src={place.logo}
                    alt={place.nom}
                    className="mb-2 h-8 w-8 rounded-md object-contain"
                  />
                ) : null}
                <p className="text-sm font-medium text-neutral-100">
                  {place.nom}
                </p>
                <p className="mt-0.5 text-xs text-neutral-400">
                  {category?.label}
                  {place.sousCategorie ? ` · ${place.sousCategorie}` : ""}
                </p>
                <p className="mt-2 text-xs text-neutral-400">
                  {place.adresse}
                </p>
                {place.linkedin ? (
                  <a
                    href={place.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block rounded-md bg-neutral-100 px-3 py-1.5 text-xs font-medium text-neutral-900 hover:bg-white"
                  >
                    LinkedIn
                  </a>
                ) : null}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
