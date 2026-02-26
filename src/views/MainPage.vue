<script setup>
    import SideBar from '@/components/SideBar.vue';
    import NavHeader from '@/components/NavHeader.vue';
</script>

<template>
    <NavHeader/>

    <main class="flex justify-between">
        <SideBar/>
    </main>
</template>

<style scoped>
    main {
        background-image: url('../public/playa.webp');
    }
</style>
