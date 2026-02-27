<script setup>

</script>

<template>
    <nav class="flex mb-3 justify-between text-center text-3xl shadow-[0_4px_6px_rgb(0,0,0,0.3)] bg-white font-semibold py-6">
        <div class="ml-5">
            <h1>Playas de Lanzarote</h1>
        </div>
        <div>
            <router-link to="/map" class="mx-5">Mapa</router-link>
            <router-link to="/" class="mx-5">Listado</router-link>
            <router-link to="/estadisticas" class="mx-5">Estadísticas</router-link>
        </div>
    </nav>
</template>

<style scoped>

</style>
