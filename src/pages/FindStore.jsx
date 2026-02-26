import React, { useState, useMemo } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, MapPin, Phone as PhoneIcon, Globe, Store } from 'lucide-react';
import { motion } from 'framer-motion';
import useSiteContent from '../components/home/useSiteContent';
import FooterSection from '../components/home/FooterSection';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const storeTypeLabels = {
  supermercado: 'Supermercado',
  mercado: 'Mercado',
  loja_conveniencia: 'Loja de Conveniência',
  emporio: 'Empório',
  atacado: 'Atacado',
  outro: 'Outro',
};

export default function FindStore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState(null);
  const { get } = useSiteContent();

  const { data: stores = [], isLoading } = useQuery({
    queryKey: ['stores'],
    queryFn: () => base44.entities.StoreLocation.list(),
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  const cities = useMemo(() => {
    const cityMap = {};
    stores.forEach(s => {
      const key = `${s.city}-${s.state}`;
      if (!cityMap[key]) cityMap[key] = { city: s.city, state: s.state, count: 0 };
      cityMap[key].count++;
    });
    return Object.values(cityMap).sort((a, b) => a.city.localeCompare(b.city));
  }, [stores]);

  const filteredStores = useMemo(() => {
    let result = stores;
    if (selectedCity) {
      result = result.filter(s => s.city === selectedCity.city && s.state === selectedCity.state);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(s =>
        s.store_name?.toLowerCase().includes(q) ||
        s.city?.toLowerCase().includes(q) ||
        s.state?.toLowerCase().includes(q) ||
        s.address?.toLowerCase().includes(q)
      );
    }
    return result;
  }, [stores, searchQuery, selectedCity]);

  const mapCenter = useMemo(() => {
    if (filteredStores.length > 0) {
      const validStores = filteredStores.filter(s => s.latitude && s.longitude);
      if (validStores.length > 0) {
        const avgLat = validStores.reduce((a, s) => a + s.latitude, 0) / validStores.length;
        const avgLng = validStores.reduce((a, s) => a + s.longitude, 0) / validStores.length;
        return [avgLat, avgLng];
      }
    }
    return [-23.55, -46.63];
  }, [filteredStores]);

  const mapZoom = selectedCity ? 12 : 6;

  return (
    <div>
      {/* Header */}
      <div className="bg-[#1B5E3B] pt-28 pb-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-playfair text-3xl md:text-5xl font-bold text-white"
          >
            Onde encontrar Feel Good
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-white/70 text-lg"
          >
            Encontre o ponto de venda mais próximo de você
          </motion.p>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-[#F8F6F0] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Search bar */}
          <div className="max-w-xl mx-auto mb-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Buscar por cidade, estado ou nome do mercado..."
                value={searchQuery}
                onChange={e => { setSearchQuery(e.target.value); setSelectedCity(null); }}
                className="pl-12 py-6 text-base rounded-full border-gray-200 bg-white shadow-sm focus-visible:ring-[#1B5E3B]"
              />
            </div>
          </div>

          {/* City pills */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            <button
              onClick={() => setSelectedCity(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCity ? 'bg-[#1B5E3B] text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              Todas as cidades
            </button>
            {cities.map(c => (
              <button
                key={`${c.city}-${c.state}`}
                onClick={() => { setSelectedCity(c); setSearchQuery(''); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCity?.city === c.city && selectedCity?.state === c.state
                    ? 'bg-[#1B5E3B] text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {c.city} - {c.state}
                <span className="ml-1 text-xs opacity-60">({c.count})</span>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Store list */}
            <div className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-2">
              {isLoading ? (
                <div className="flex justify-center py-10">
                  <div className="w-8 h-8 border-3 border-[#1B5E3B]/30 border-t-[#1B5E3B] rounded-full animate-spin" />
                </div>
              ) : filteredStores.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  <MapPin className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                  <p>Nenhum ponto de venda encontrado</p>
                </div>
              ) : (
                filteredStores.map(store => (
                  <motion.div
                    key={store.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          <Store className="w-4 h-4 text-[#1B5E3B]" />
                          {store.store_name}
                        </h3>
                        <Badge variant="secondary" className="mt-1 text-xs bg-[#1B5E3B]/10 text-[#1B5E3B]">
                          {storeTypeLabels[store.store_type] || store.store_type}
                        </Badge>
                      </div>
                      <span className="text-xs text-gray-400">{store.city}/{store.state}</span>
                    </div>
                    {store.address && (
                      <p className="mt-3 text-sm text-gray-500 flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-gray-400" />
                        {store.address}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-4 mt-3">
                      {store.phone && (
                        <a href={`tel:${store.phone.replace(/\D/g, '')}`}
                          className="text-sm text-[#1B5E3B] hover:underline flex items-center gap-1">
                          <PhoneIcon className="w-3 h-3" /> {store.phone}
                        </a>
                      )}
                      {store.website && (
                        <a href={store.website} target="_blank" rel="noopener noreferrer"
                          className="text-sm text-[#1B5E3B] hover:underline flex items-center gap-1">
                          <Globe className="w-3 h-3" /> Site
                        </a>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Map */}
            <div className="lg:col-span-3 h-[600px] rounded-xl overflow-hidden shadow-lg">
              <MapContainer center={mapCenter} zoom={mapZoom} className="w-full h-full" key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {filteredStores.filter(s => s.latitude && s.longitude).map(store => (
                  <Marker key={store.id} position={[store.latitude, store.longitude]}>
                    <Popup>
                      <div className="text-sm">
                        <strong>{store.store_name}</strong>
                        <br />{store.address}
                        {store.phone && <><br />{store.phone}</>}
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </section>

      <FooterSection get={get} products={products} />
    </div>
  );
}