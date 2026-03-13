<script setup>
    import SideBar from '@/components/SideBar.vue';
    import NavHeader from '@/components/NavHeader.vue';

    import datosJson from '../../Playas_Lanzarote.json' with { type: 'json' };

    const servicios = {
        Aseos: 0,
        Duchas: 0,
        Aparcamien: 0,
        Autobús: 0,
        Papelera: 0,
        Grado_ocup: {
            Alto: 0,
            Medio: 0,
            Bajo: 0
        },
        Tipo_de_ar: {
            Dorada: 0,
            Blanca: 0,
            Oscura: 0
        },
        Forma_de_a: {
            "A pie fácil": 0,
            "A pie difícil": 0,
            Coche: 0,
            Barco: 0
        }
    }

    datosJson.forEach(playa => {
        //Creo un forEach anidado, el primero recorre las playas y el segundo recorre las keys del objeto "servicios"
        //typeof me dice que tipo de elemento es. Aseos, Duchas... Son number por que las inicie como tal, pero Grado_ocup son object por que tienen un objeto declarado
        Object.keys(servicios).forEach(servicio => {
            if (typeof servicios[servicio] === "number") {
                if (playa.properties[servicio] === "Sí") {
                    servicios[servicio]++;
                }

            } else if (typeof servicios[servicio] === "object") {
                Object.keys(servicios[servicio]).forEach(grado => {
                    if (servicio === "Forma_de_a") {
                        //Forma_de_a necesita includes por que su valor tiene varios valores
                        if (playa.properties[servicio].includes(grado)) {
                            servicios[servicio][grado]++;
                        }

                    } else if (playa.properties[servicio] === grado) {
                        servicios[servicio][grado]++;
                    }
                });
            }
        });
    });


</script>

<template>
    <NavHeader/>

    <main class="flex justify-center">
        <SideBar/>

        <section class="relative left-37.5 top-10 w-290 h-[60vh] rounded-xl">
            <div class="grid grid-cols-3 grid-rows-2 gap-4 h-142.5 p-5 rounded-xl">
                <div class="flex flex-col items-center justify-center bg-white border-2 border-gray-300/50 rounded-xl">
                    <p class="text-5xl font-extrabold text-blue-600">{{ datosJson.length }}</p>
                    <p class="text-gray-500">TOTAL DE PLAYAS</p>
                </div>

                <div class="flex flex-col gap-5 col-span-2 bg-white border-2 border-gray-300/50 rounded-xl">
                    <h2 class="font-semibold text-xl ml-7 mt-6">Servicios disponibles</h2>
                    <section class="flex justify-center items-center gap-3">
                        <span class="flex flex-col gap-1 p-3 bg-gray-100 min-w-32 text-center rounded-xl">
                            <p class="text-2xl">🚽</p>
                            <p class="font-semibold">Aseos</p>
                            <p class="text-2xl font-bold text-blue-600">{{ servicios.Aseos }}</p>
                            <p>10%</p>
                        </span>

                        <span class="flex flex-col gap-1 p-3 bg-gray-100 min-w-32 text-center rounded-xl">
                            <p class="text-2xl">🚿</p>
                            <p class="font-semibold">Duchas</p>
                            <p class="text-2xl font-bold text-blue-600">{{ servicios.Duchas }}</p>
                            <p>10%</p>
                        </span>

                        <span class="flex flex-col gap-1 p-3 bg-gray-100 min-w-32 text-center rounded-xl">
                            <p class="text-2xl">🚗</p>
                            <p class="font-semibold">Aparcamientos</p>
                            <p class="text-2xl font-bold text-blue-600">{{ servicios.Aparcamien }}</p>
                            <p>10%</p>
                        </span>

                        <span class="flex flex-col gap-1 p-3 bg-gray-100 min-w-32 text-center rounded-xl">
                            <p class="text-2xl">🚌</p>
                            <p class="font-semibold">Autobús</p>
                            <p class="text-2xl font-bold text-blue-600">{{ servicios.Autobús }}</p>
                            <p>10%</p>
                        </span>

                        <span class="flex flex-col gap-1 p-3 bg-gray-100 min-w-32 text-center rounded-xl">
                            <p class="text-2xl">🗑️</p>
                            <p class="font-semibold">Papeleras</p>
                            <p class="text-2xl font-bold text-blue-600">{{ servicios.Papelera }}</p>
                            <p>10%</p>
                        </span>
                    </section>
                </div>

                <div class="flex flex-col gap-10 row-start-2 bg-white h-65 border-2 border-gray-300/50 rounded-xl">
                    <h2 class="font-semibold text-xl ml-5 mt-4">Niveles de ocupación</h2>
                    <section class="flex flex-col gap-5">
                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Alto</p>
                                <p>{{ servicios.Grado_ocup.Alto }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Medio</p>
                                <p>{{ servicios.Grado_ocup.Medio }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Bajo</p>
                                <p>{{ servicios.Grado_ocup.Bajo }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-blue-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>
                    </section>
                </div>

                <div class="flex flex-col gap-10 row-start-2 bg-white h-65 border-2 border-gray-300/50 rounded-xl">
                    <h2 class="font-semibold text-xl ml-5 mt-4">Tipos de arena</h2>
                    <section class="flex flex-col gap-5">
                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Dorada</p>
                                <p>{{ servicios.Tipo_de_ar.Dorada }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-green-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Blanca</p>
                                <p>{{ servicios.Tipo_de_ar.Blanca }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-green-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Oscura</p>
                                <p>{{ servicios.Tipo_de_ar.Oscura }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-green-600 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>
                    </section>
                </div>

                <div class="flex flex-col gap-4 row-start-2 bg-white h-65 border-2 border-gray-300/50 rounded-xl">
                    <h2 class="font-semibold text-xl ml-5 mt-4">Formas de acceso</h2>
                    <section class="flex flex-col gap-5">
                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>A pie fácil</p>
                                <p>{{ servicios.Forma_de_a["A pie fácil"] }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-yellow-500 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>A pie difícil</p>
                                <p>{{ servicios.Forma_de_a["A pie difícil"] }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-yellow-500 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Coche</p>
                                <p>{{ servicios.Forma_de_a.Coche }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-yellow-500 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>

                        <span class="flex flex-col justify-between mx-5">
                            <div class="flex justify-between">
                                <p>Barco</p>
                                <p>{{ servicios.Forma_de_a.Barco }} 10%</p>
                            </div>
                            <div class="flex w-full h-1.5 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
                                <div class="flex flex-col justify-center rounded-full overflow-hidden bg-yellow-500 text-xs text-primary-foreground text-center whitespace-nowrap transition duration-500" style="width: 50%"></div>
                            </div>
                        </span>
                    </section>
                </div>
            </div>
        </section>
    </main>
</template>

<style scoped>

</style>
