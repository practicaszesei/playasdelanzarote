<script setup>
    import { useFilter } from '@/composables/filter';
    const { playasFiltradas, filtrosActivos, gradoSeleccionado, input } = useFilter()
</script>

<template>
    <aside class="absolute left-0 flex flex-col items-center w-75 m-5 bg-white rounded-xl text-center max-h-[85vh] z-10">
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
</template>

<style scoped>

</style>
