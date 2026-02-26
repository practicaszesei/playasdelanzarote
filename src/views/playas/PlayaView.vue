<script setup>
    import SideBar from '@/components/SideBar.vue';
    import NavHeader from '@/components/NavHeader.vue';

    import { useFilter } from '@/composables/filter';
    const { datosPlaya } = useFilter()
</script>

<template>
    <NavHeader/>

    <main class="flex justify-between">
        <SideBar/>
        
        <section v-if="datosPlaya" class="w-401.25 text-2xl backdrop-brightness-20  text-white text-center">
            <div class="bg-[#3e91ab] w-fit mx-auto py-1 mb-4">
                <p class="my-8">Nombre: {{ datosPlaya.Nombre }}</p>
                <p class="my-8">Término: {{ datosPlaya.Término_M }}</p>
                <p class="my-8">Descripción: {{ datosPlaya.Descripci }}</p>
                <p class="my-8">Longitud: {{ datosPlaya.Longitud }}</p>
                <p class="my-8">Anchura: {{ datosPlaya.Anchura }}</p>
            </div>

            <div class="grid grid-cols-2 w-fit mx-auto bg-[#3e91ab] px-5">
                <p class="my-8">Aseos: {{ datosPlaya.Aseos }}</p>
                <p class="my-8">Duchas: {{ datosPlaya.Duchas }}</p>
                <p class="my-8">Aparcamiento: {{ datosPlaya.Aparcamien }}</p>
                <p class="my-8">Autobús: {{ datosPlaya.Autobús }}</p>
                <p class="my-8">Papelera: {{ datosPlaya.Papelera }}</p>
                <p class="my-8">Tipo de arena: {{ datosPlaya.Tipo_de_ar }}</p>
                <p class="my-8">Grado de ocupación: {{ datosPlaya.Grado_ocup }}</p>
                <p class="my-8">Forma de acceso: {{ datosPlaya.Forma_de_a }}</p>
            </div>
        </section>
        <p v-else>Playa no encontrada</p>
    </main>
</template>

<style scoped>
    main {
        background-image: url('../public/playa.webp');
    }
</style>