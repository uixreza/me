/* eslint-disable */
// @ts-nocheck
"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { VectorMap } from "@react-jvectormap/core";
import { worldMill } from "@react-jvectormap/world";

type IranMapProps = {
  selectedCity: string;
  onCitySelect: (cityName: string) => void;
};

// All major Iranian cities with their coordinates and province codes
const cities = [
  // Capital
  { name: "Tehran", code: "IR-07", lat: 35.6892, lng: 51.389 },

  // Major cities
  { name: "Mashhad", code: "IR-09", lat: 36.2605, lng: 59.6067 },
  { name: "Isfahan", code: "IR-04", lat: 32.6546, lng: 51.6688 },
  { name: "Shiraz", code: "IR-14", lat: 29.5918, lng: 52.5311 },
  { name: "Tabriz", code: "IR-03", lat: 38.08, lng: 46.2919 },
  { name: "Ahvaz", code: "IR-10", lat: 31.3183, lng: 48.6698 },
  { name: "Kermanshah", code: "IR-13", lat: 34.3277, lng: 47.0554 },
  { name: "Rasht", code: "IR-08", lat: 37.2808, lng: 49.5886 },
  { name: "Yazd", code: "IR-21", lat: 31.8974, lng: 54.3678 },
  { name: "Qom", code: "IR-26", lat: 34.6401, lng: 50.8764 },
  { name: "Karaj", code: "IR-07", lat: 35.8327, lng: 50.9915 },

  // Additional cities (add more as needed)
  { name: "Hamadan", code: "IR-24", lat: 34.7992, lng: 48.5149 },
  { name: "Kerman", code: "IR-15", lat: 30.2839, lng: 57.0791 },
  { name: "Zahedan", code: "IR-18", lat: 29.4963, lng: 60.8628 },
  { name: "Urmia", code: "IR-02", lat: 37.5527, lng: 45.0667 },
  { name: "Arak", code: "IR-22", lat: 34.0917, lng: 49.6892 },
  { name: "Ardabil", code: "IR-03", lat: 38.2465, lng: 48.2933 },
  { name: "Bandar Abbas", code: "IR-23", lat: 27.1864, lng: 56.2808 },
  { name: "Birjand", code: "IR-29", lat: 32.8649, lng: 59.2211 },
  { name: "Bojnord", code: "IR-31", lat: 37.475, lng: 57.329 },
  { name: "Bushehr", code: "IR-06", lat: 28.9684, lng: 50.8386 },
];

// Iran's region code
const IRAN_CODE = "IR";

// Country name mapping for clickable regions (jvectormap uses ISO codes)
const COUNTRY_NAMES: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  CA: "Canada",
  AU: "Australia",
  DE: "Germany",
  FR: "France",
  IT: "Italy",
  ES: "Spain",
  PT: "Portugal",
  NL: "Netherlands",
  BE: "Belgium",
  CH: "Switzerland",
  AT: "Austria",
  SE: "Sweden",
  NO: "Norway",
  DK: "Denmark",
  FI: "Finland",
  PL: "Poland",
  CZ: "Czech Republic",
  SK: "Slovakia",
  HU: "Hungary",
  RO: "Romania",
  BG: "Bulgaria",
  GR: "Greece",
  RU: "Russia",
  UA: "Ukraine",
  TR: "Turkey",
  AE: "United Arab Emirates",
  SA: "Saudi Arabia",
  QA: "Qatar",
  KW: "Kuwait",
  BH: "Bahrain",
  OM: "Oman",
  JO: "Jordan",
  LB: "Lebanon",
  SY: "Syria",
  IQ: "Iraq",
  EG: "Egypt",
  MA: "Morocco",
  DZ: "Algeria",
  TN: "Tunisia",
  LY: "Libya",
  NG: "Nigeria",
  ZA: "South Africa",
  KE: "Kenya",
  IN: "India",
  PK: "Pakistan",
  AF: "Afghanistan",
  BD: "Bangladesh",
  LK: "Sri Lanka",
  NP: "Nepal",
  CN: "China",
  JP: "Japan",
  KR: "South Korea",
  TW: "Taiwan",
  HK: "Hong Kong",
  SG: "Singapore",
  MY: "Malaysia",
  TH: "Thailand",
  VN: "Vietnam",
  PH: "Philippines",
  ID: "Indonesia",
  AZ: "Azerbaijan",
  GE: "Georgia",
  AM: "Armenia",
  KZ: "Kazakhstan",
  UZ: "Uzbekistan",
  MX: "Mexico",
  BR: "Brazil",
  AR: "Argentina",
  CL: "Chile",
  CO: "Colombia",
  PE: "Peru",
  VE: "Venezuela",
  NZ: "New Zealand",
};

export default function IranMap({ selectedCity, onCitySelect }: IranMapProps) {
  const mapRef = useRef(null);
  const onSelectRef = useRef(onCitySelect);
  onSelectRef.current = onCitySelect;

  // Handle marker click
  const onMarkerClick = useCallback((event: any, index: number) => {
    const city = cities[index];
    if (city) onSelectRef.current(city.name);
  }, []);

  // Handle region (country) click
  const onRegionClick = useCallback((event: any, code: string) => {
    const upper = code.toUpperCase();
    if (upper === "IR") return;
    onSelectRef.current(COUNTRY_NAMES[upper] || upper);
  }, []);

  // Static markers (style is updated imperatively to avoid map re-init)
  const markers = useMemo(
    () =>
      cities.map((city) => ({
        latLng: [city.lat, city.lng] as [number, number],
        name: city.name,
      })),
    [],
  );

  // Stable props -> map instance is created only once
  const vectorMapProps = useMemo(
    () => ({
      backgroundColor: "transparent",
      containerStyle: {
        width: "100%",
        height: "100%",
      },
      containerClassName: "map",
      focusOn: {
        x: 0.5,
        y: 0.5,
        scale: 4,
        animate: true,
        region: [IRAN_CODE],
      },
      regionFocus: {
        scale: 4,
        region: IRAN_CODE,
        animate: true,
      },
      regionStyle: {
        initial: {
          fill: "var(--bg-50)",
          fillOpacity: 0.9,
          stroke: "var(--foreground)",
          strokeWidth: 0.5,
          strokeOpacity: 0.5,
          cursor: "pointer",
        },
        hover: {
          fill: "var(--accent)",
          fillOpacity: 0.8,
          cursor: "pointer",
        },
      },
      series: {
        regions: [
          {
            values: {
              [IRAN_CODE]: "var(--accent)",
            },
            attribute: "fill",
          },
        ],
      },
      markers,
      markerStyle: {
        initial: {
          fill: "var(--bg-30)",
          stroke: "#fff",
          strokeWidth: 1,
          r: 5,
          cursor: "pointer",
        },
        hover: {
          fill: "var(--accent)",
          stroke: "#fff",
          strokeWidth: 2,
          r: 8,
          cursor: "pointer",
        },
      },
      onMarkerClick,
      onRegionClick,
      zoomOnScroll: true,
      zoomButtons: true,
    }),
    [markers, onMarkerClick, onRegionClick],
  );

  // Imperatively highlight the selected marker / country
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (map.markers) {
      cities.forEach((city, i) => {
        const shape = map.markers[i]?.element?.shape;
        if (shape) {
          shape.setStyle(
            "fill",
            selectedCity === city.name ? "var(--accent)" : "var(--bg-30)",
          );
        }
      });
    }

    if (map.regions) {
      Object.keys(map.regions).forEach((code) => {
        const shape = map.regions[code]?.element?.shape;
        if (!shape) return;
        const upper = code.toUpperCase();
        const isSelected =
          upper !== IRAN_CODE &&
          selectedCity === (COUNTRY_NAMES[upper] || upper);
        shape.setStyle(
          "fill",
          upper === IRAN_CODE
            ? "var(--accent)"
            : isSelected
              ? "var(--accent)"
              : "var(--bg-50)",
        );
      });
    }
  }, [selectedCity]);

  return (
    <div className="relative w-full h-[300px] md:h-[400px] bg-[var(--bg-70)]/50 rounded-xl overflow-hidden">
      <VectorMap map={worldMill} mapRef={mapRef} {...vectorMapProps} />

      {/* Selected place badge at the bottom corner of the map */}
      {selectedCity && (
        <div className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-2 px-3 py-1.5 bg-[var(--bg-70)]/80 backdrop-blur-md rounded-full text-xs shadow-lg border border-[var(--foreground)]/10">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
          <span className="font-medium">{selectedCity}</span>
          <button
            onClick={() => onSelectRef.current("")}
            className="text-xs opacity-60 hover:opacity-100">
            ✕
          </button>
        </div>
      )}
    </div>
  );
}