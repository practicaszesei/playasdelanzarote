import { createI18n } from 'vue-i18n'


const messages = {
  es: {
//navegación
    nav: { 
      list: 'Lista', 
      map: 'Mapa', 
      stats: 'Estadísticas' 
    },
    app: {
      title: 'LANZAROTE PLAYAS'
    },
    units: {
      meters: 'm'
    },
    // resto de claves 
    stats: {
      title: 'Estadísticas Playas',
      total: 'Total de Playas',
      services: 'Servicios Disponibles',
      occupancy: 'Niveles de Ocupación',
      sand: 'Tipos de Arena',
      access: 'Tipos de Acceso'
    },
    details: {
      municipality: 'Municipio',
      dimensions: 'Dimensiones',
      description: 'Descripción',
      noDescription: 'No hay descripción disponible',
      hospital: 'Hospital más cercano',
      accessForm: 'Forma de acceso',
      selectPlaya: 'Selecciona una playa para ver los detalles',
      searchPlaceholder: 'Buscar playa...',
      noResults: 'No hay resultados',
      allOccupancy: 'Todos los grados'
    },
    map: {
      viewDetails: 'Ver Detalles'
    },
    labels: {
      //servicios 
      Aseos: 'Aseos',
      Duchas: 'Duchas',
      Aparcamien: 'Aparcamiento', 
      Autobús: 'Autobús',
      Papelera: 'Papeleras',      
      Lavapies: 'Lavapiés',
      Teléfonos: 'Teléfonos',
      Servicio_l: 'Limpieza',
    

      //keys normalizadas usadas en Estadisticas.vue
      Aparcamiento: 'Aparcamiento',
      Papeleras: 'Papeleras',

      //Grado_ocup 
      Alto: 'Alto',
      Medio: 'Medio',
      Bajo: 'Bajo',
      bajo: 'Bajo',

      // Tipo_de_ar 
      Dorada: 'Arena dorada',
      Blanca: 'Arena blanca',
      Oscura: 'Arena oscura',
      ' ': 'No especificado',
      'Arena / Roca': 'Arena y Roca',

      // Forma_de_a 
      'A pie fácil': 'A pie fácil',
      'A pie difícil': 'A pie difícil',
      'A pie fácil / Coche': 'A pie fácil o Coche',
      'A pie difícil / Barco': 'A pie difícil o Barco',
      'A pie fácil / Coche / Barco': 'Fácil, Coche o Barco',
      'A pie difícil / Coche': 'A pie difícil o Coche',
      'A pie difícil / Coche / Barco': 'Difícil, Coche o Barco',
      'Coche': 'En coche',
      'Barco': 'En barco',

      //normalizadas para Estadisticas.vue
      'A Pie fácil': 'A pie fácil',
      'A Pie difícil': 'A pie difícil',
      'coche': 'En coche'
    }
  },
  en: {
    nav: { 
      list: 'List', 
      map: 'Map', 
      stats: 'Statistics' 
    },
    app: {
      title: 'LANZAROTE BEACHES'
    },
    units: {
      meters: 'm'
    },
    stats: {
      title: 'Beach Statistics',
      total: 'Total Beaches',
      services: 'Available Services',
      occupancy: 'Occupancy Levels',
      sand: 'Sand Types',
      access: 'Access Types'
    },
    details: {
      municipality: 'Municipality',
      dimensions: 'Dimensions',
      description: 'Description',
      noDescription: 'No description available',
      hospital: 'Nearest Hospital',
      accessForm: 'Access Way',
      selectPlaya: 'Select a beach to view details',
      searchPlaceholder: 'Search beach...',
      noResults: 'No results found',
      allOccupancy: 'All levels'
    },
    map: {
      viewDetails: 'View Details'
    },
    labels: {
     
      Aseos: 'Toilets',
      Duchas: 'Showers',
      Aparcamien: 'Parking',
      Autobús: 'Bus',
      Papelera: 'Bins',
      Lavapies: 'Footbath',
      Teléfonos: 'Phones',
      Servicio_l: 'Cleaning',
      

      
      Aparcamiento: 'Parking',
      Papeleras: 'Bins',

     
      Alto: 'High',
      Medio: 'Medium',
      Bajo: 'Low',
      bajo: 'Low',

      
      Dorada: 'Golden sand',
      Blanca: 'White sand',
      Oscura: 'Dark sand',
      ' ': 'Not specified',
      'Arena / Roca': 'Sand and Rocks',

      
      'A pie fácil': 'Easy walk',
      'A pie difícil': 'Difficult walk',
      'A pie fácil / Coche': 'Easy walk or Car',
      'A pie difícil / Barco': 'Difficult walk or Boat',
      'A pie fácil / Coche / Barco': 'Easy walk, Car or Boat',
      'A pie difícil / Coche': 'Difficult walk or Car',
      'A pie difícil / Coche / Barco': 'Difficult walk, Car or Boat',
      'Coche': 'By car',
      'Barco': 'By boat',

      'A Pie fácil': 'Easy walk',
      'A Pie difícil': 'Difficult walk',
      'coche': 'By car'
    }
  }
}

export default createI18n({
  legacy: false,
  locale: 'es',
  fallbackLocale: 'en',
  messages
})