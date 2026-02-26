import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useStorage } from '@vueuse/core'

import datosJson from '../../Playas_Lanzarote.json' with { type: 'json' };

const playasCargadas = useStorage('cargaJson', { datosJson });

export function useFilter() {

    /////////FILTRADO DEL SIDEBAR////////
    const playas = datosJson;
    const input = ref("");

    const normalizar = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    const filtrosActivos = ref([]); //El array empieza vacio y se añade o se elimina el elemento segun que haga con el checkbox
    const gradoSeleccionado = ref("");

    //Tengo que tener un diccionario con los datos del JSON por que le cambie el nombre a "Aparcamien" y le puse "Parking"
    const diccCampos = {
        Aseos: { propiedad: "Aseos", valor: "Sí", comparacion: "unica" },
        Duchas: { propiedad: "Duchas", valor: "Sí", comparacion: "unica" },
        Parking: { propiedad: "Aparcamien", valor: "Sí", comparacion: "unica" },
        Autobús: { propiedad: "Autobús", valor: "Sí", comparacion: "unica" },
        Papelera: { propiedad: "Papelera", valor: "Sí", comparacion: "unica" },
        Dorada: { propiedad: "Tipo_de_ar", valor: "Dorada", comparacion: "unica" },
        Blanca: { propiedad: "Tipo_de_ar", valor: "Blanca", comparacion: "unica" },
        Oscura: { propiedad: "Tipo_de_ar", valor: "Oscura", comparacion: "unica" },
        Alto: { propiedad: "Grado_ocup", valor: "Alto", comparacion: "unica" },
        Medio: { propiedad: "Grado_ocup", valor: "Medio", comparacion: "unica" },
        Bajo: { propiedad: "Grado_ocup", valor: "Bajo", comparacion: "unica" },
        PieFacil: { propiedad: "Forma_de_a", valor: "A pie fácil", comparacion: "includes" },
        PieDificil: { propiedad: "Forma_de_a", valor: "A pie difícil", comparacion: "includes" },
        Coche: { propiedad: "Forma_de_a", valor: "Coche", comparacion: "includes" },
        Barco: { propiedad: "Forma_de_a", valor: "Barco", comparacion: "includes" }
    };
    
    //el computed vuelve a filtrar la lista cada vez que se pulsa un input
    const playasFiltradas = computed(() => {
        return playas.filter(playa => {
            const coincideInput = normalizar(playa.properties.Nombre).includes(normalizar(input.value))

            //Recorro los filtros que estan activos (marcados)
            const coincideFiltros = filtrosActivos.value.every(filtro => {
                const { propiedad, valor, comparacion } = diccCampos[filtro];
                const campoPlaya = playa.properties[propiedad];

                if (comparacion === "includes") {
                    return campoPlaya.includes(valor);
                } else {
                    return campoPlaya === valor;
                }
            });

            const coincideGrado = gradoSeleccionado.value === "" ||
            playa.properties[diccCampos[gradoSeleccionado.value].propiedad]
            .toLowerCase() === diccCampos[gradoSeleccionado.value].valor.toLowerCase();

            return coincideFiltros && coincideInput && coincideGrado;
        });
    });
    /////////FILTRADO DEL SIDEBAR////////


    /////////FILTRADO DE LAS RUTAS////////
    const route = useRoute();

    //Con el useRoute puedo buscar el nombre que coincida con la URL
    const datosPlaya = computed(() => {
        return datosJson.find(
            playa => playa.properties.Nombre === route.params.playa
        )?.properties ?? null;
    });
    /////////FILTRADO DE LAS RUTAS////////

    return { datosPlaya, playasFiltradas, filtrosActivos, gradoSeleccionado, input }
    
}