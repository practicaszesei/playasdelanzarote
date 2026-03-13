<script setup>
    import SideBar from '@/components/SideBar.vue';
    import NavHeader from '@/components/NavHeader.vue';
    import { ref } from "vue";
    import "leaflet/dist/leaflet.css"
    import { LMap, LTileLayer, LMarker, LPopup } from "@vue-leaflet/vue-leaflet"

    import { useFilter } from '@/composables/filter';
    const { playasFiltradas, filtrosActivos, gradoSeleccionado, input } = useFilter()

    let zoom = ref(11)
    let center = ref([29.028085132336965, -13.636056831464])
</script>

<template>
    <NavHeader/>
    
    <main class="flex justify-center">
        <SideBar/>

        <section class="relative left-40 top-6 w-380 h-[84vh]">
            <l-map ref="map" v-model:zoom="zoom" v-model:center="center" :useGlobalLeaflet="false" class="z-0">
                <l-tile-layer url="https://tiles.stadiamaps.com/tiles/outdoors/{z}/{x}/{y}{r}.png" layer-type="base" name="Stadia Maps Basemap"></l-tile-layer>
                <l-marker v-for="playa in playasFiltradas" :key="playa.properties.Identifica" :lat-lng="[playa.geometry.coordinates[1], playa.geometry.coordinates[0]]">
                    <l-popup>
                        <router-link :to="`/playas/${playa.properties.Nombre}`">
                            {{ playa.properties.Nombre }}
                        </router-link>
                    </l-popup>
                </l-marker>
            </l-map>
        </section>
    </main>
</template>

<style scoped>

</style>
