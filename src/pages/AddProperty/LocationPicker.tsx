import { Icon, type LatLngTuple } from 'leaflet';
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';
import './location-map.css';

export type PropertyLocation = LatLngTuple;

type LocationPickerProps = {
  location: PropertyLocation | null;
  onLocationChange: (location: PropertyLocation) => void;
};

const latakiaCenter: PropertyLocation = [35.531, 35.79];
const propertyMarker = new Icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function MapClickHandler({ onLocationChange }: Pick<LocationPickerProps, 'onLocationChange'>) {
  useMapEvents({
    click(event) {
      onLocationChange([event.latlng.lat, event.latlng.lng]);
    },
  });

  return null;
}

export default function LocationPicker({ location, onLocationChange }: LocationPickerProps) {
  return (
    <div className="location-map">
      <MapContainer center={latakiaCenter} zoom={13} scrollWheelZoom={false}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onLocationChange={onLocationChange} />
        {location && <Marker position={location} icon={propertyMarker} />}
      </MapContainer>
    </div>
  );
}
