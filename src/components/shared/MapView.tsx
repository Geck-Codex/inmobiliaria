import { useEffect, useMemo, useState } from 'react';
import L from 'leaflet';
import {
  MapContainer,
  Marker,
  TileLayer,
  Tooltip,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import { Search } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import type { Property } from '../../data/properties';
import { formatMXNShort } from '../../lib/format';

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

interface Props {
  properties: Property[];
  activeId?: string | null;
  onHover?: (id: string | null) => void;
  onSelect?: (p: Property) => void;
  /** Si se pasa, muestra el botón "Buscar en esta zona" al mover el mapa. */
  onSearchArea?: (bounds: MapBounds) => void;
  /** Reencuadra automáticamente a las propiedades visibles (default true). */
  autoFit?: boolean;
  className?: string;
}

function priceIcon(p: Property, active: boolean) {
  const bg = active ? 'rgb(var(--c-brand))' : 'rgb(var(--c-surface))';
  const fg = active ? 'rgb(var(--c-brand-fg))' : 'rgb(var(--c-ink))';
  const ring = active ? 'rgb(var(--c-brand))' : 'rgb(var(--c-line))';
  return L.divIcon({
    className: 'inmo-marker',
    html: `<span style="
      display:inline-flex;align-items:center;justify-content:center;
      padding:4px 9px;border-radius:9999px;font:600 12px/1 var(--font-sans);
      background:${bg};color:${fg};border:1.5px solid ${ring};
      box-shadow:0 2px 8px rgb(0 0 0 / .25);white-space:nowrap;
      transform:scale(${active ? 1.12 : 1});transition:transform .15s;cursor:pointer;">
      ${formatMXNShort(p.price)}
    </span>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

/** Reencuadra el mapa cuando cambian las propiedades visibles. */
function FitBounds({
  properties,
  enabled,
}: {
  properties: Property[];
  enabled: boolean;
}) {
  const map = useMap();
  useEffect(() => {
    if (!enabled || !properties.length) return;
    const bounds = L.latLngBounds(
      properties.map((p) => [p.lat, p.lng] as [number, number])
    );
    map.fitBounds(bounds, { padding: [48, 48], maxZoom: 12, animate: true });
  }, [properties, map, enabled]);
  return null;
}

/** Detecta movimientos del mapa para activar el botón "buscar en esta zona". */
function MoveWatcher({ onMoved }: { onMoved: (b: MapBounds) => void }) {
  useMapEvents({
    moveend: (e) => {
      const b = e.target.getBounds();
      onMoved({
        north: b.getNorth(),
        south: b.getSouth(),
        east: b.getEast(),
        west: b.getWest(),
      });
    },
  });
  return null;
}

export function MapView({
  properties,
  activeId,
  onHover,
  onSelect,
  onSearchArea,
  autoFit = true,
  className,
}: Props) {
  const [moved, setMoved] = useState(false);
  const [bounds, setBounds] = useState<MapBounds | null>(null);

  const center = useMemo<[number, number]>(() => {
    if (!properties.length) return [37.0902, -95.7129]; // centro EE.UU.
    const lat = properties.reduce((s, p) => s + p.lat, 0) / properties.length;
    const lng = properties.reduce((s, p) => s + p.lng, 0) / properties.length;
    return [lat, lng];
  }, [properties]);

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={center}
        zoom={5}
        scrollWheelZoom={false}
        className={className}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <FitBounds properties={properties} enabled={autoFit} />
        {onSearchArea && (
          <MoveWatcher
            onMoved={(b) => {
              setBounds(b);
              setMoved(true);
            }}
          />
        )}
        {properties.map((p) => (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={priceIcon(p, p.id === activeId)}
            zIndexOffset={p.id === activeId ? 1000 : 0}
            eventHandlers={{
              mouseover: () => onHover?.(p.id),
              mouseout: () => onHover?.(null),
              click: () => onSelect?.(p),
            }}
          >
            <Tooltip direction="top" offset={[0, -8]} opacity={1}>
              <strong>{p.title}</strong>
              <br />
              {p.colonia}, {p.city}
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {onSearchArea && moved && bounds && (
        <button
          type="button"
          onClick={() => {
            onSearchArea(bounds);
            setMoved(false);
          }}
          className="absolute left-1/2 top-3 z-[500] inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-brand px-4 py-2 text-sm font-semibold text-brand-fg shadow-float transition hover:opacity-90"
        >
          <Search size={15} /> Buscar en esta zona
        </button>
      )}
    </div>
  );
}
