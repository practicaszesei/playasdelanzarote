<script setup>
    import { useI18n } from 'vue-i18n'
    const { t } = useI18n()
</script>

<template>
    <nav class="flex mb-3 justify-between text-center text-3xl shadow-[0_4px_6px_rgb(0,0,0,0.3)] bg-white font-semibold py-6">
        <div class="ml-5">
            <h1>{{ $t("beach") }}</h1>
        </div>
        <div>
            <button @click="$i18n.locale = `ES`" class="mx-5 hover:cursor-pointer">ES</button>
            <button @click="$i18n.locale = `EN`" class="mx-5 hover:cursor-pointer">EN</button>
            <router-link to="/map" class="mx-5">Mapa</router-link>
            <router-link to="/" class="mx-5">Listado</router-link>
            <router-link to="/estadisticas" class="mx-5">Estadísticas</router-link>
        </div>
    </nav>
</template>

<style scoped>

</style>
