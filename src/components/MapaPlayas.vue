<template>
  <div class="w-full h-full relative overflow-hidden bg-gray-900">
    <div :id="mapId" class="w-full h-full"></div>
  </div>
</template>

<script>
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

// carga leaflet
const loadL = () => new Promise(r => {
  if (window.L?.markerClusterGroup) return r(window.L)
  const s = document.createElement('script')
  s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
  s.onload = () => {
    document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css' }))
    const cs = document.createElement('script')
    cs.src = 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/leaflet.markercluster.js'
    cs.onload = () => {
      document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.css' }))
      document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: 'https://unpkg.com/leaflet.markercluster@1.5.3/dist/MarkerCluster.Default.css' }))
      r(window.L)
    }
    document.head.appendChild(cs)
  }
  document.head.appendChild(s)
})

export default {
  name: 'MapaPlayas',
  props: {
    playas: { type: Array, required: true, default: () => [] },
    playaSeleccionada: { type: Object, default: null },
    altura: { type: String, default: '500px' },
    mostrarTodas: { type: Boolean, default: true },
    centrarEnPlayas: { type: Boolean, default: false },
    sinInteraccion: { type: Boolean, default: false },
    zoomInicial: { type: Number, default: 10 },
    centroInicial: { type: Array, default: () => [29.0, -13.6] },
    deshabilitarZoom: { type: Boolean, default: false }
  },
  setup(props) {
    const router = useRouter()
    const { t } = useI18n()
    const L = ref(null)
    const map = ref(null)
    const cluster = ref(null)
    const markers = ref([])
    const markerMap = new Map()
    const mapId = `map-${Math.random().toString(36).substring(2, 9)}`
    const weatherCache = new Map()
    const CACHE_DURACION = 60 * 60 * 1000 // 1h

    onMounted(async () => {
      L.value = await loadL()
      setTimeout(() => {
        const c = document.getElementById(mapId)
        if (!c) return
        delete L.value.Icon.Default.prototype._getIconUrl
        L.value.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        })
        map.value = L.value.map(c, { 
          center: props.centroInicial, 
          zoom: props.zoomInicial,
          zoomControl: !props.deshabilitarZoom,
          attributionControl: true,
          scrollWheelZoom: !props.deshabilitarZoom,
          doubleClickZoom: !props.deshabilitarZoom,
          dragging: !props.deshabilitarZoom,
          touchZoom: !props.deshabilitarZoom
        })
        L.value.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OpenStreetMap' }).addTo(map.value)
        cluster.value = L.value.markerClusterGroup({ 
          maxClusterRadius:60, spiderfyOnMaxZoom:true, showCoverageOnHover:false, zoomToBoundsOnClick:true,
          disableClusteringAtZoom:16, removeOutsideVisibleBounds:true, animate:true, animateAddingMarkers:true,
          chunkedLoading:true, chunkInterval:50, chunkDelay:20, spiderfyDistanceMultiplier:1.5,
          iconCreateFunction: (c) => {
            let size='large'; let cnt=c.getChildCount()
            if(cnt<10) size='small'; else if(cnt<50) size='medium'
            return L.value.divIcon({ html:`<div><span>${cnt}</span></div>`, className:`marker-cluster marker-cluster-${size}`, iconSize:[40,40] })
          }
        })
        setTimeout(() => map.value?.invalidateSize(), 200)
        setTimeout(addMarkers, 300)
      }, 100)
    })

    // limpia los iconos al quitar zoom
    onBeforeUnmount(() => {
      if (map.value) {
        map.value.remove()
        map.value = null
      }
    })

    // iconos rojos de ubi
    const icono = p => L.value.divIcon({
      html: `<div style="width:30px;height:30px;background:#ef4444;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 8px rgba(0,0,0,0.3);border:2px solid white;cursor:${props.sinInteraccion?'default':'pointer'}"><div style="width:12px;height:12px;background:white;border-radius:50%;position:relative;top:7px;left:7px"></div></div>`,
      className:'custom-marker', iconSize:[30,30], iconAnchor:[15,30], popupAnchor:[0,-30]
    })

    // obtiene tiempo de api
    const obtenerTiempo = async (lat,lng) => {
      const key = `${lat},${lng}`; const cached = weatherCache.get(key)
      if(cached && Date.now()-cached.timestamp<CACHE_DURACION) return cached.data
      try {
        const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=10502d8d1e1e4797bf6100739262302&q=${lat},${lng}&lang=es`)
        const data = await res.json()
        if(data.current) {
          const r = { icon:'https:'+data.current.condition.icon, temp:data.current.temp_c, text:data.current.condition.text }
          weatherCache.set(key, { data:r, timestamp:Date.now() }); return r
        }
      } catch(e) { console.error('error tiempo:',e) }
      return null
    }

    const addMarkers = () => {
      if(!map.value||!cluster.value) return
      cluster.value.clearLayers()
      markers.value.forEach(m => { if(m && m.remove) m.remove() })
      markers.value = []
      markerMap.clear()

      const lista = props.mostrarTodas ? props.playas : (props.playaSeleccionada ? [props.playaSeleccionada] : [])
      
      lista.forEach(p => {
        if(!p.geometry?.coordinates) return
        try {
          const [lng, lat] = p.geometry.coordinates
          const m = L.value.marker([lat, lng], { icon: icono(p) })
          
          if(!props.sinInteraccion) {
            // crea popup con contenido
            const popupContent = /*html*/`
              <div class="p-3 text-center min-w-[200px]">
                <h3 class="font-bold text-gray-900 mb-2 uppercase">${p.Nombre}</h3>
                <p class="text-gray-600 mb-3 uppercase">${p.Término_M||t('mapPopup.noMunicipality')}</p>
                <div class="weather-info text-sm text-gray-500 mb-3">${t('mapPopup.loadingWeather')}</div>
                <div class="flex flex-col gap-2">
                  <button onclick="window.location.href='/playas/${encodeURIComponent(p.Nombre)}'" class="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-3 rounded transition-colors uppercase tracking-wide">${t('mapPopup.details')}</button>
                  <button onclick="window.open('https://www.google.com/maps?q=&layer=c&cbll=${lat},${lng}', '_blank')" class="w-full bg-white hover:bg-gray-100 text-gray-700 font-medium py-2 px-3 rounded flex items-center justify-center gap-2 border border-gray-300 shadow-sm uppercase tracking-wide">
                    <img src="https://www.google.com/images/branding/product/ico/maps15_bnuw3a_32dp.ico" class="w-4 h-4"> ${t('mapPopup.streetView')}
                  </button>
                </div>
              </div>
            `
            m.bindPopup(popupContent)
            
            // evento cargar tiempo cuando se abre popup
            m.on('popupopen', () => {
              // obtiene elemento del popup
              const popup = m.getPopup()
              if (!popup) return
              
              const popupElement = popup.getElement()
              if (!popupElement) return
              
              const weatherDiv = popupElement.querySelector('.weather-info')
              if (!weatherDiv) return
              
              // carga tiempo
              obtenerTiempo(lat, lng).then(t => {
                if (t) {
                  weatherDiv.innerHTML = `<div class="flex items-center justify-center gap-2"><img src="${t.icon}" class="w-8 h-8"><span class="font-bold text-gray-800">${t.temp}°C</span><span class="text-gray-600">${t.text}</span></div>`
                } else {
                  weatherDiv.innerHTML = `<div class="text-red-500 text-sm">${t('mapPopup.noWeather')}</div>`
                }
              })
            })
          }
          
          cluster.value.addLayer(m)
          markers.value.push(m)
          markerMap.set(p.OBJECTID, m)
        } catch(e) {}
      })

      map.value.addLayer(cluster.value)
      
      if(!props.sinInteraccion && props.playaSeleccionada && props.centrarEnPlayas) {
        setTimeout(() => centrarPopup(props.playaSeleccionada), 500)
      }
    }

    const centrarPopup = p => {
      if(!map.value||!p?.geometry||props.sinInteraccion) return
      const [lng,lat] = p.geometry.coordinates
      map.value.setView([lat,lng],14)
      setTimeout(() => {
        const marker = markerMap.get(p.OBJECTID)
        if (marker) marker.openPopup()
      }, 400)
    }

    // watches
    watch(() => props.playas, () => setTimeout(addMarkers, 100), { deep: true })
    
    watch(() => props.playaSeleccionada, (n) => {
      if(!map.value||!n) return
      if(props.mostrarTodas) {
        setTimeout(() => {
          if(!props.sinInteraccion && props.centrarEnPlayas) centrarPopup(n)
          else if(!props.sinInteraccion) {
            const [lng,lat] = n.geometry.coordinates
            map.value.setView([lat,lng], 14)
          }
        }, 200)
      } else setTimeout(addMarkers, 200)
    })
    
    watch(() => props.mostrarTodas, () => setTimeout(addMarkers, 100))
    watch(() => props.sinInteraccion, () => setTimeout(addMarkers, 100))
    watch(() => props.zoomInicial, () => { if(map.value) map.value.setZoom(props.zoomInicial) })
    watch(() => props.centroInicial, () => { if(map.value) map.value.setView(props.centroInicial, map.value.getZoom()) })

    return { mapId }
  }
}
</script>

<style>
.custom-marker { background:transparent; border:none; z-index:1000; }
.leaflet-popup-content { margin:0 !important; padding:0 !important; }
.leaflet-popup-content-wrapper { padding:0 !important; border-radius:0.5rem !important; overflow:hidden !important; }
.leaflet-container { background:#111827 !important; font-family:inherit; z-index:1; }
.leaflet-control-attribution { background:rgba(0,0,0,0.7) !important; color:#9ca3af !important; font-size:10px !important; }
.leaflet-control-attribution a { color:#60a5fa !important; }
.leaflet-control-zoom { border:none !important; box-shadow:0 2px 10px rgba(0,0,0,0.3) !important; }
.leaflet-control-zoom a { background:rgba(31,41,55,0.9) !important; color:white !important; border:1px solid rgba(255,255,255,0.1) !important; }
.leaflet-control-zoom a:hover { background:rgba(55,65,81,0.9) !important; color:#60a5fa !important; }
.marker-cluster { background-clip:padding-box; border-radius:20px; background:transparent; z-index:100; }
.marker-cluster div { width:36px; height:36px; margin:2px 0 0 2px; text-align:center; border-radius:18px; font-weight:bold; font-size:14px; display:flex; align-items:center; justify-content:center; border:2px solid white; transition:0.2s; box-shadow:0 2px 8px rgba(0,0,0,0.3); }
.marker-cluster-small div { background:rgba(59,130,246,0.9); color:white; }
.marker-cluster-medium div { background:rgba(239,68,68,0.9); color:white; }
.marker-cluster-large div { background:rgba(168,85,247,0.9); color:white; }
.marker-cluster:hover div { transform:scale(1.1); filter:brightness(1.2); }
</style>