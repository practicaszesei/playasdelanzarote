<script setup>
import { onMounted, watch, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n'; 
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const props = defineProps(['playas', 'centroEspecifico']);
const router = useRouter();
const { t, locale } = useI18n(); // traductor y locale
const map = ref(null);
const markersGroup = ref(null);

const dibujarMarcadores = () => {
  if (!map.value || !props.playas) return;

  // Limpiar marcadores anteriores
  markersGroup.value.clearLayers();

  props.playas.forEach(playa => {
    const { coordinates } = playa.geometry;
    const { Nombre, OBJECTID } = playa.properties;

    if (coordinates) {
      const marker = L.marker([coordinates[1], coordinates[0]]).addTo(markersGroup.value);
      const btnId = `btn-mapa-${OBJECTID}`;

      //usar t() para traducir
      marker.bindPopup(`
        <div style="text-align:center; min-width: 140px;">
          <b style="font-size:1.1rem; display:block; margin-bottom:8px;">${Nombre}</b>
          <button id="${btnId}" style="background:#2563eb; color:white; padding:8px 12px; border-radius:6px; border:none; cursor:pointer; font-weight:bold; width:100%;">
            ${t('map.viewDetails')} 
          </button>
        </div>
      `);

      marker.on('popupopen', () => {
        const btn = document.getElementById(btnId);
        if (btn) {
          btn.onclick = () => {
            router.push(`/playas/${Nombre}`);
          };
        }
      });
    }
  });
};

onMounted(() => {
  map.value = L.map('map-container').setView([28.98, -13.62], 10);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
  }).addTo(map.value);

  markersGroup.value = L.layerGroup().addTo(map.value);
  dibujarMarcadores();
});

//Redibujar marcadores si cambia el idioma para actualizar los textos del Popup
watch(locale, () => {
  dibujarMarcadores();
});

watch(() => props.playas, () => {
  dibujarMarcadores();
}, { deep: true });

watch(() => props.centroEspecifico, (nuevaPlaya) => {
  if (nuevaPlaya && map.value) {
    const coords = nuevaPlaya.geometry.coordinates;
    map.value.flyTo([coords[1], coords[0]], 14);
  }
});
</script>

<template>
  <div id="map-container" class="h-full w-full z-0"></div>
</template>

<style>
.leaflet-popup-content-wrapper {
  border-radius: 12px;
  padding: 4px;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}
.leaflet-popup-content {
  margin: 12px;
}
</style>