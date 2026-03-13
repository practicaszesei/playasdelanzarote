import { computed, ref } from 'vue'; 
import { useRoute } from 'vue-router';
import { useStorage } from '@vueuse/core';
import datos from '../playas_lanzarote.json';

//useStorage

const playas = useStorage('playas-lanzarote', []);
if (playas.value.length === 0) {
  playas.value = datos.features;
}

const filtro = useStorage('filtro-playas', '');

const filtrosServicios = ref ({ 
  Aseos: false, 
  Duchas: false, 
  Aparcamien: false, 
  Autobús: false, 
  Papelera: false,
});

//noo va en useStorage
const gradoOcupacion = ref(''); 

const tipoArena = ref( {
  Dorada: false,
  Blanca: false,
  Oscura: false,
});
//no
const formaAcceso = ref({
  'A pie fácil': false,
  'A pie difícil': false,
  Coche: false,
  Barco: false
});

export function usePlayas() {
  
  const route = useRoute();

  //normalizado
  const normalizar = (t) => 
    t?.toString().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim() || '';

  const playasFiltradas = computed(() => {
    const txt = normalizar(filtro.value);
    return playas.value.filter(p => {
      const props = p.properties;
      const cumpleTexto = normalizar(props.Nombre).includes(txt);
      const cumpleServicios = Object.keys(filtrosServicios.value).every(s => 
        !filtrosServicios.value[s] || props[s] === 'Sí'
      );
      const cumpleOcupacion = !gradoOcupacion.value || 
        normalizar(props.Grado_ocup) === normalizar(gradoOcupacion.value);

      const arenasActivas = Object.keys(tipoArena.value).filter(k => tipoArena.value[k]);
      const cumpleArena = arenasActivas.length === 0 || 
       arenasActivas.some(a => normalizar(props.Tipo_de_ar).includes(normalizar(a)));

      const accesosActivos = Object.keys(formaAcceso.value).filter(k => formaAcceso.value[k]);
      const cumpleAcceso = accesosActivos.length === 0 || 
        accesosActivos.some(a => normalizar(props.Forma_de_a).includes(normalizar(a)));

      return cumpleTexto && cumpleServicios && cumpleOcupacion && cumpleArena && cumpleAcceso;
    });
  });

  //computed reaccionará cada vez que route.params cambie
  const playaSeleccionada = computed(() => {
    const nombreParam = route.params.playa; 
    if (!nombreParam) return null;

    //la playa comparando nombres normalizados
    return playas.value.find(p => 
      normalizar(p.properties.Nombre) === normalizar(nombreParam)
    );
  });
  //la lógica de estadísticas
  const estadisticas = computed(() => {
    const total = playas.value.length;
    if (total === 0) return null;

    //función para contar según propiedad exacta(Sí/No)
    const contarSi = (prop) => playas.value.filter(p => p.properties[prop] === 'Sí').length;
    
    //función para contar si el texto está incluido(Arena/Acceso)
    const contarIncluye = (prop, valor) => 
      playas.value.filter(p => normalizar(p.properties[prop]).includes(normalizar(valor))).length;


    //stats
    return {
      total,
      servicios: {
        Aseos: contarSi('Aseos'),
        Duchas: contarSi('Duchas'),
        Aparcamiento: contarSi('Aparcamien'),
        Autobús: contarSi('Autobús'),
        Papeleras: contarSi('Papelera')
      },
      ocupacion: {
        Alto: contarIncluye('Grado_ocup', 'Alto'),
        Medio: contarIncluye('Grado_ocup', 'Medio'),
        Bajo: contarIncluye('Grado_ocup', 'Bajo'),
      },
      arena: {
        Dorada: contarIncluye('Tipo_de_ar', 'Dorada'),
        Blanca: contarIncluye('Tipo_de_ar', 'Blanca'),
        Oscura: contarIncluye('Tipo_de_ar', 'Oscura'),
      },
      acceso: {
        'A Pie fácil': contarIncluye('Forma_de_a', 'A pie fácil'),
        'A Pie difícil': contarIncluye('Forma_de_a', 'A pie difícil'),
        coche: contarIncluye('Forma_de_a', 'Coche'),
        'Barco': contarIncluye('Forma_de_a', 'Barco'),
      }
    };
    
  });


  return {
    filtro,
    filtrosServicios,
    gradoOcupacion,
    tipoArena,
    formaAcceso,
    playasFiltradas,
    playaSeleccionada,
    estadisticas,
    normalizar
  };
}