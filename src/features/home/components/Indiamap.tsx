import { MapPin } from 'lucide-react';
import mapImage from '@/assets/images/india-map.webp';
import Image from 'next/image';

interface CityHotspot {
  name: string;
  /** Position as a percentage of image width/height, measured directly off the map asset */
  xPct: number;
  yPct: number;
}

// The Kolkata HQ address — every city pin opens this same location on Google Maps.
const HQ_ADDRESS =
  'Maco Corporation (India) Pvt. Ltd., 2/5, Sarat Bose Road, Sukh Sagar, 7th Floor Suite, No. 7A, Ballygunge Circular Rd, Sreepally, Bhowanipore, Kolkata, West Bengal 700020';

const HQ_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  HQ_ADDRESS
)}`;

// Positions measured directly from the map image's icon centers (% of image
// width/height), so hotspots line up exactly with the printed markers.
// All 8 cities — including Bhilai — now have a matching icon, connector line,
// and label baked into the map image itself.
const cities: CityHotspot[] = [
  { name: 'New Delhi', xPct: 40.48, yPct: 28.34 },
  { name: 'Vadodara', xPct: 27.29, yPct: 47.77 },
  { name: 'Kolkata', xPct: 71.06, yPct: 47.81 },
  { name: 'Mumbai', xPct: 31.29, yPct: 61.83 },
  { name: 'Bhilai', xPct: 52.5, yPct: 55.0 },
  { name: 'Hyderabad', xPct: 45.16, yPct: 65.84 },
  { name: 'Bangalore', xPct: 35.01, yPct: 76.98 },
  { name: 'Chennai', xPct: 45.42, yPct: 85.11 },
];

export default function IndiaMap() {
  return (
    <div className="relative h-full w-full">
      <Image
        src={mapImage}
        alt="Map of India showing Maco Corporation office locations"
        className="h-full w-full object-contain"
      />

      {cities.map((city) => (
        <a
          key={city.name}
          href={HQ_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${city.name} office location on Google Maps`}
          title={city.name}
          className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer"
          style={{ left: `${city.xPct}%`, top: `${city.yPct}%` }}
        >
          {/* Invisible hit-area sized to roughly cover the printed icon */}
          <span className="block h-9 w-9 rounded-full transition-colors group-hover:bg-orange-400/20 group-focus-visible:bg-orange-400/25" />
        </a>
      ))}

      <div className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full bg-slate-900/85 px-3 py-1.5 text-[11px] font-medium text-white shadow-sm backdrop-blur-sm sm:bottom-3 sm:right-3">
        <MapPin className="h-3 w-3 text-orange-400" />
        Tap a location to open in Google Maps
      </div>
    </div>
  );
}