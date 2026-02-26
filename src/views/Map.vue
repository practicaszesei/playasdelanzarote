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
    
    <main class="flex justify-between">
        <aside class="flex flex-col items-center w-75 bg-[#A7D8F0] text-center h-screen">
            <input v-model="input" type="text" placeholder="Buscar playa..." class="my-3 outline-1 p-1 rounded-xl">
            <section class="grid grid-cols-2 gap-1 mb-6">
                <span>
                    <input type="checkbox" id="aseos" v-model="filtrosActivos" value="Aseos">
                    <label for="aseos">Aseos</label>
                </span>
                <span>
                    <input type="checkbox" id="duchas" v-model="filtrosActivos" value="Duchas">
                    <label for="duchas">Duchas</label>
                </span>
                <span>
                    <input type="checkbox" id="parking" v-model="filtrosActivos" value="Parking">
                    <label for="parking">Parking</label>
                </span>
                <span>
                    <input type="checkbox" id="autobus" v-model="filtrosActivos" value="Autobús">
                    <label for="autobus">Autobús</label>
                </span>
                <span>
                    <input type="checkbox" id="papelera" v-model="filtrosActivos" value="Papelera">
                    <label for="papelera">Papelera</label>
                </span>
            </section>

            <section class="flex flex-col">
                <div class="grid mb-3">
                    <h2 class="text-xl font-semibold">Tipo de arena</h2>
                    <span>
                        <input type="checkbox" id="dorada" v-model="filtrosActivos" value="Dorada">
                        <label for="dorada">Arena dorada</label>
                    </span>
                    <span>
                        <input type="checkbox" id="blanca" v-model="filtrosActivos" value="Blanca">
                        <label for="blanca">Arena blanca</label>
                    </span>
                    <span>
                        <input type="checkbox" id="oscura" v-model="filtrosActivos" value="Oscura">
                        <label for="oscura">Arena oscura</label>
                    </span>
                </div>

                <div class="grid mb-3">
                    <h2 class="text-xl font-semibold">Grado de ocupación</h2>
                    <select id="gradoOcupacion" v-model="gradoSeleccionado" class="w-fit mx-auto">
                        <option value="">Todos</option>
                        <option value="Alto">Alto</option>
                        <option value="Medio">Medio</option>
                        <option value="Bajo">Bajo</option>
                    </select>
                </div>

                <div class="grid mb-3">
                    <h2 class="text-xl font-semibold">Forma de acceso</h2>
                    <span>
                        <input type="checkbox" id="pieFacil" v-model="filtrosActivos" value="PieFacil">
                        <label for="pieFacil">A pie fácil</label>
                    </span>
                    <span>
                        <input type="checkbox" id="pieDificil" v-model="filtrosActivos" value="PieDificil">
                        <label for="pieDificil">A pie difícil</label>
                    </span>
                    <span>
                        <input type="checkbox" id="coche" v-model="filtrosActivos" value="Coche">
                        <label for="coche">Coche</label>
                    </span>
                    <span>
                        <input type="checkbox" id="barco" v-model="filtrosActivos" value="Barco">
                        <label for="barco">Barco</label>
                    </span>
                </div>
            </section>
            
            <div class="overflow-y-scroll">
                <div v-for="playa in playasFiltradas" :key="playa.properties.OBEJCTID" class="my-3">
                    <router-link :to="`/playas/${playa.properties.Nombre}`" class="border rounded-xl p-1 w-47.5 cursor-pointer">{{ playa.properties.Nombre }}</router-link>
                </div>
            </div>
        </aside>

        <l-map ref="map" v-model:zoom="zoom" v-model:center="center" :useGlobalLeaflet="false">
            <l-tile-layer url="https://tiles.stadiamaps.com/tiles/outdoors/{z}/{x}/{y}{r}.png" layer-type="base" name="Stadia Maps Basemap"></l-tile-layer>
            <l-marker v-for="playa in playasFiltradas" :key="playa.properties.OBJECTID" :lat-lng="playa.geometry.coordinates.reverse()">
                <l-popup>
                    <router-link :to="`/playas/${playa.properties.Nombre}`">
                        {{ playa.properties.Nombre }}
                    </router-link>
                </l-popup>
            </l-marker>
        </l-map>
    </main>
</template>

<style scoped>
    main {
        height: 100vh;
        width: 99.2vw;
    }
</style>
