/* eslint-disable */
// app/components/IranMap.tsx
"use client";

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

export default function IranMap({ selectedCity, onCitySelect }: IranMapProps) {
  // Handle marker click
  const onMarkerClick = (event: any, index: number) => {
    const city = cities[index];
    onCitySelect(city.name);
  };

  // Create marker data with dynamic styling
  const markers = cities.map((city) => ({
    latLng: [city.lat, city.lng] as [number, number],
    name: city.name,
    style: {
      fill: selectedCity === city.name ? "#3B82F6" : "var(--bg-30)",
      stroke: "#fff",
      strokeWidth: selectedCity === city.name ? 2 : 1,
      r: selectedCity === city.name ? 8 : 5,
    },
  }));

  return (
    <div className="relative w-full h-[300px] md:h-[400px] bg-[var(--bg-70)]/50 rounded-xl overflow-hidden">
      <VectorMap
        map={worldMill}
        backgroundColor="transparent"
        containerStyle={{
          width: "100%",
          height: "100%",
        }}
        containerClassName="map"
        // Focus on Iran with zoom
        focusOn={{
          x: 0.5,
          y: 0.5,
          scale: 4,
          animate: true,
          region: [IRAN_CODE], // Focus on Iran specifically
        }}
        // Alternative: Use regionFocus to zoom on Iran
        regionFocus={{
          scale: 4,
          region: IRAN_CODE,
          animate: true,
        }}
        // Region styling
        regionStyle={{
          initial: {
            fill: "var(--bg-50)",
            fillOpacity: 0.9,
            stroke: "var(--foreground)",
            strokeWidth: 0.5,
            strokeOpacity: 0.5,
            cursor: "pointer",
          },
          hover: {
            fill: "#3B82F6",
            fillOpacity: 0.8,
            cursor: "pointer",
          },
        }}
        // Highlight Iran
        series={{
          regions: [
            {
              values: {
                [IRAN_CODE]: "#3B82F6",
              },
              attribute: "fill",
            },
          ],
        }}
        // Markers for cities
        markers={markers}
        markerStyle={{
          initial: {
            fill: "var(--bg-30)",
            stroke: "#fff",
            strokeWidth: 1,
            r: 5,
            cursor: "pointer",
          },
          hover: {
            fill: "#3B82F6",
            stroke: "#fff",
            strokeWidth: 2,
            r: 8,
            cursor: "pointer",
          },
        }}
        onMarkerClick={onMarkerClick}
        zoomOnScroll={true}
        zoomButtons={true}
      />

      {/* Interactive hint */}
      <div className="absolute bottom-2 left-2 text-[10px] opacity-40 bg-[var(--bg-70)]/50 px-2 py-1 rounded-full">
        {cities.length} cities • Click any marker
      </div>
    </div>
  );
}
