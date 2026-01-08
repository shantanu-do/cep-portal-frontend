import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Icon } from 'leaflet';

// Fix for default marker icon in leaflet with webpack/vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const sites = [
    { id: 1, name: "HQ - New York", coords: [40.7128, -74.0060], status: "normal", usage: "1200 kWh" },
    { id: 2, name: "Factory - Texas", coords: [31.9686, -99.9018], status: "high", usage: "4500 kWh" },
    { id: 3, name: "Office - London", coords: [51.5074, -0.1278], status: "normal", usage: "800 kWh" },
    { id: 4, name: "Warehouse - California", coords: [36.7783, -119.4179], status: "low", usage: "200 kWh" },
];

export default function MapView() {
    return (
        <div className="bg-white p-0 rounded-xl shadow-sm border border-gray-100 h-full overflow-hidden flex flex-col">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-white z-[1000] relative">
                <h3 className="font-bold text-gray-900">Site Performance Map</h3>
                <div className="flex gap-2 text-xs">
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> High Cost</span>
                    <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Efficient</span>
                </div>
            </div>
            <div className="flex-1 relative isolate">
                <MapContainer center={[30, -40]} zoom={2} scrollWheelZoom={false} style={{ height: "100%", width: "100%" }} className="z-0">
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    {sites.map(site => (
                        <Marker key={site.id} position={site.coords as [number, number]}>
                            <Popup>
                                <div className="p-1">
                                    <p className="font-bold text-sm">{site.name}</p>
                                    <p className="text-xs text-gray-500">Usage: {site.usage}</p>
                                    <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold mt-1 bg-blue-100 text-blue-700 uppercase">{site.status}</span>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
}
