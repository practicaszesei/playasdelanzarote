import playas from '../data/playas_lanzarote.json'

const slugify = (name = '') => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')

const autoTranslateDesc = (text = '') => {
  const replacements = [
    [/playa(s)?/gi, 'beach$1'],
    [/calas?/gi, 'coves'],
    [/arena(s)?/gi, 'sand$1'],
    [/aguas tranquilas/gi, 'calm waters'],
    [/aguas cristalinas/gi, 'crystal waters'],
    [/oleaje (fuerte|moderado)/gi, (_, m1) => `${m1 === 'fuerte' ? 'strong' : 'moderate'} swell`],
    [/virgen/gi, 'unspoiled'],
    [/surfistas?/gi, 'surfers'],
    [/kil[oó]metros?/gi, 'kilometers'],
    [/metros?/gi, 'meters'],
    [/parque natural/gi, 'natural park'],
    [/isla(s)?/gi, 'island$1'],
    [/situad[ao]/gi, 'located'],
    [/tranquila(s)?/gi, 'calm'],
    [/blanca(s)?/gi, 'white'],
    [/dorad(a|o)s?/gi, 'golden'],
    [/negra(s)?/gi, 'black'],
    [/pequeñ[oa]s?/gi, 'small'],
    [/grande(s)?/gi, 'large'],
    [/popular/gi, 'popular'],
    [/acceso/gi, 'access'],
    [/fácil/gi, 'easy'],
    [/difícil/gi, 'difficult']
  ]
  return replacements.reduce((acc, [pat, val]) => acc.replace(pat, val), text)
}

const buildDescriptions = (transform) => {
  const map = {}
  playas.features.forEach(({ properties = {} }) => {
    const name = properties.Nombre || ''
    const desc = (properties.Descripci || '').trim()
    if (!name || !desc) return
    const key = slugify(name)
    map[key] = transform ? transform(desc) : desc
  })
  return map
}

const descriptionsEs = buildDescriptions()
const descriptionsEn = buildDescriptions(autoTranslateDesc)
export const messages = {
  es: {
    brand: 'PLAYAS DE LANZAROTE',
    language: {
      toggleLabel: 'IDIOMA',
      es: 'ES',
      en: 'EN'
    },
    home: {
      headline: 'PLAYAS DE LANZAROTE',
      subheadline: 'DESCUBRE EL PARAÍSO EN LAS ISLAS CANARIAS',
      list: 'LISTA PLAYAS',
      map: 'MAPA',
      stats: 'ESTADÍSTICAS'
    },
    filters: {
      open: 'ABRIR FILTROS',
      close: 'CERRAR FILTROS',
      servicesTitle: 'SERVICIOS',
      occupancyTitle: 'GRADO DE OCUPACIÓN',
      occupancy: {
        any: 'CUALQUIERA',
        high: 'ALTO',
        medium: 'MEDIO',
        low: 'BAJO'
      },
      sandTitle: 'TIPO DE ARENA',
      sandSelected: 'SELECCIONADOS',
      sandLimit: 'MÁXIMO 2 TIPOS',
      accessTitle: 'FORMA ACCESO',
      services: {
        toilets: 'ASEOS',
        showers: 'DUCHAS',
        parking: 'APARCAMIENTO',
        bus: 'AUTOBÚS',
        bins: 'PAPELERA'
      },
      sandTypes: {
        golden: 'DORADA',
        white: 'BLANCA',
        dark: 'OSCURA',
        other: 'OTROS'
      },
      accessTypes: {
        walkEasy: 'A PIE FÁCIL',
        walkHard: 'A PIE DIFÍCIL',
        car: 'COCHE',
        boat: 'BARCO'
      }
    },
    search: {
      placeholder: 'BUSCAR PLAYA...'
    },
    counter: {
      label: '{count} DE {total} PLAYAS'
    },
    explorer: {
      title: 'EXPLORADOR',
      loading: 'CARGANDO...'
    },
    carousel: {
      slides: {
        famaraTitle: 'PLAYA DE FAMARA',
        famaraDesc: 'Ideal para surfistas, con más de 2km de arena dorada',
        blancaTitle: 'PLAYA BLANCA',
        blancaDesc: 'Aguas tranquilas y arena blanca en el sur de la isla',
        caletonTitle: 'CALETÓN BLANCO',
        caletonDesc: 'Pequeñas calas de arena blanca y aguas cristalinas',
        papagayoTitle: 'PAPAGAYO',
        papagayoDesc: 'Playa virgen en el Parque Natural de Los Ajaches'
      }
    },
    details: {
      close: 'CERRAR',
      characteristics: 'CARACTERÍSTICAS',
      services: 'SERVICIOS',
      description: 'DESCRIPCIÓN',
      longitude: 'LONGITUD',
      width: 'ANCHURA',
      composition: 'COMPOSICIÓN',
      sandType: 'TIPO ARENA',
      conditions: 'CONDICIONES',
      occupancy: 'OCUPACIÓN',
      access: 'ACCESO',
      notAvailable: 'NO DISPONIBLE',
      serviceLabels: {
        toilets: 'ASEOS',
        showers: 'DUCHAS',
        parking: 'APARCAMIENTO',
        bus: 'AUTOBÚS',
        bins: 'PAPELERA',
        accessible: 'ADAPTADO'
      }
    },
    dataValues: {
      composition: {
        'Arena': 'Arena',
        'Roca': 'Roca',
        'Bolos': 'Bolos',
        'Grava': 'Grava',
        'Cemento': 'Cemento'
      },
      conditions: {
        'Ventosa': 'Ventosa',
        'Aguas tranquilas': 'Aguas tranquilas',
        'Oleaje moderado': 'Oleaje moderado',
        'Oleaje fuerte': 'Oleaje fuerte'
      },
      access: {
        'A pie fácil': 'A pie fácil',
        'A pie difícil': 'A pie difícil',
        'Coche': 'Coche',
        'Barco': 'Barco'
      }
    },
    map: {
      viewOnMap: 'VER EN MAPA',
      streetView: 'STREET VIEW',
      hoverHint: '* ARRASTRE EL RATÓN POR ENCIMA DEL MAPA Y HAGA CLICK PARA UNA MEJOR VISTA'
    },
    mapPopup: {
      noMunicipality: 'SIN MUNICIPIO',
      loadingWeather: 'CARGANDO TIEMPO...',
      noWeather: 'NO DISPONIBLE',
      details: 'DETALLES',
      streetView: 'STREET VIEW'
    },
    statsPage: {
      title: 'ESTADÍSTICAS',
      totalLabel: 'TOTAL DE PLAYAS',
      services: 'SERVICIOS',
      occupancy: 'OCUPACIÓN',
      sand: 'TIPO DE ARENA',
      access: 'FORMA DE ACCESO'
    },
    list: {
      empty: 'SIN RESULTADOS'
    },
    card: {
      noMunicipality: 'SIN MUNICIPIO',
      noLength: 'N/D'
    },
    data: {
      descriptions: descriptionsEs,
      valueAtoms: {
        sand: {
          Dorada: 'DORADA',
          Blanca: 'BLANCA',
          Oscura: 'OSCURA'
        },
        occupancy: {
          Alto: 'ALTO',
          Medio: 'MEDIO',
          Bajo: 'BAJO',
          bajo: 'BAJO'
        },
        access: {
          'A pie fácil': 'A PIE FÁCIL',
          'A pie difícil': 'A PIE DIFÍCIL',
          Coche: 'COCHE',
          Barco: 'BARCO'
        },
        composition: {
          'Arena': 'Arena',
          'Roca': 'Roca',
          'Bolos': 'Bolos',
          'Grava': 'Grava',
          'Cemento': 'Cemento'
        },
        conditions: {
          'Ventosa': 'Ventosa',
          'Aguas tranquilas': 'Aguas tranquilas',
          'Oleaje moderado': 'Oleaje moderado',
          'Oleaje fuerte': 'Oleaje fuerte'
        }
      }
    }
  },
  en: {
    brand: 'LANZAROTE BEACHES',
    language: {
      toggleLabel: 'LANG',
      es: 'ES',
      en: 'EN'
    },
    home: {
      headline: 'LANZAROTE BEACHES',
      subheadline: 'DISCOVER PARADISE IN THE CANARY ISLANDS',
      list: 'BEACH LIST',
      map: 'MAP',
      stats: 'STATISTICS'
    },
    filters: {
      open: 'OPEN FILTERS',
      close: 'CLOSE FILTERS',
      servicesTitle: 'SERVICES',
      occupancyTitle: 'OCCUPANCY LEVEL',
      occupancy: {
        any: 'ANY',
        high: 'HIGH',
        medium: 'MEDIUM',
        low: 'LOW'
      },
      sandTitle: 'SAND TYPE',
      sandSelected: 'SELECTED',
      sandLimit: 'MAX 2 TYPES',
      accessTitle: 'ACCESS TYPE',
      services: {
        toilets: 'TOILETS',
        showers: 'SHOWERS',
        parking: 'PARKING',
        bus: 'BUS',
        bins: 'TRASH BIN'
      },
      sandTypes: {
        golden: 'GOLDEN',
        white: 'WHITE',
        dark: 'DARK',
        other: 'OTHER'
      },
      accessTypes: {
        walkEasy: 'EASY WALK',
        walkHard: 'DIFFICULT WALK',
        car: 'CAR',
        boat: 'BOAT'
      }
    },
    search: {
      placeholder: 'SEARCH BEACH...'
    },
    counter: {
      label: '{count} OF {total} BEACHES'
    },
    explorer: {
      title: 'EXPLORER',
      loading: 'LOADING...'
    },
    carousel: {
      slides: {
        famaraTitle: 'FAMARA BEACH',
        famaraDesc: 'Ideal for surfers, over 2km of golden sand',
        blancaTitle: 'PLAYA BLANCA',
        blancaDesc: 'Calm waters and white sand in the south',
        caletonTitle: 'CALETÓN BLANCO',
        caletonDesc: 'Small coves of white sand and crystal waters',
        papagayoTitle: 'PAPAGAYO',
        papagayoDesc: 'Virgin beach in Los Ajaches Natural Park'
      }
    },
    details: {
      close: 'CLOSE',
      characteristics: 'CHARACTERISTICS',
      services: 'SERVICES',
      description: 'DESCRIPTION',
      longitude: 'LENGTH',
      width: 'WIDTH',
      composition: 'COMPOSITION',
      sandType: 'SAND TYPE',
      conditions: 'CONDITIONS',
      occupancy: 'OCCUPANCY',
      access: 'ACCESS',
      notAvailable: 'NOT AVAILABLE',
      serviceLabels: {
        toilets: 'TOILETS',
        showers: 'SHOWERS',
        parking: 'PARKING',
        bus: 'BUS',
        bins: 'TRASH BIN',
        accessible: 'ACCESSIBLE'
      }
    },
    dataValues: {
      composition: {
        'Arena': 'Sand',
        'Roca': 'Rock',
        'Bolos': 'Boulders',
        'Grava': 'Gravel',
        'Cemento': 'Concrete'
      },
      conditions: {
        'Ventosa': 'Windy',
        'Aguas tranquilas': 'Calm waters',
        'Oleaje moderado': 'Moderate swell',
        'Oleaje fuerte': 'Strong swell'
      },
      access: {
        'A pie fácil': 'Easy walk',
        'A pie difícil': 'Difficult walk',
        'Coche': 'Car',
        'Barco': 'Boat'
      }
    },
    map: {
      viewOnMap: 'VIEW ON MAP',
      streetView: 'STREET VIEW',
      hoverHint: '* HOVER OVER THE MAP AND CLICK FOR A BETTER VIEW'
    },
    mapPopup: {
      noMunicipality: 'NO MUNICIPALITY',
      loadingWeather: 'LOADING WEATHER...',
      noWeather: 'NOT AVAILABLE',
      details: 'DETAILS',
      streetView: 'STREET VIEW'
    },
    statsPage: {
      title: 'STATISTICS',
      totalLabel: 'TOTAL BEACHES',
      services: 'SERVICES',
      occupancy: 'OCCUPANCY',
      sand: 'SAND TYPE',
      access: 'ACCESS TYPE'
    },
    list: {
      empty: 'NO RESULTS'
    },
    card: {
      noMunicipality: 'NO MUNICIPALITY',
      noLength: 'N/A'
    },
    data: {
      descriptions: descriptionsEn,
      valueAtoms: {
        sand: {
          Dorada: 'GOLDEN',
          Blanca: 'WHITE',
          Oscura: 'DARK'
        },
        occupancy: {
          Alto: 'HIGH',
          Medio: 'MEDIUM',
          Bajo: 'LOW',
          bajo: 'LOW'
        },
        access: {
          'A pie fácil': 'EASY WALK',
          'A pie difícil': 'DIFFICULT WALK',
          Coche: 'CAR',
          Barco: 'BOAT'
        },
        composition: {
          'Arena': 'SAND',
          'Roca': 'ROCK',
          'Bolos': 'BOULDERS',
          'Grava': 'GRAVEL',
          'Cemento': 'CONCRETE'
        },
        conditions: {
          'Ventosa': 'WINDY',
          'Aguas tranquilas': 'CALM WATERS',
          'Oleaje moderado': 'MODERATE SWELL',
          'Oleaje fuerte': 'STRONG SWELL'
        }
      }
    }
  }
}
