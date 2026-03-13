import { ref } from 'vue'
import datos from '../data/playas_lanzarote.json'

const STORAGE_KEY = 'playas-lanzarote-data'
const CACHE_DURACION = 24 * 60 * 60 * 1000

export function usePlayas() {
  const playas = ref([])
  const cargando = ref(true)
  const error = ref(null)
  const ultimaActualizacion = ref(null)

  // sube datos localStorage
  const cargar = async (forzar = false) => {
    cargando.value = true
    
    // intenta cargar de localStorage
    if (!forzar) {
      const cached = localStorage.getItem(STORAGE_KEY)
      if (cached) {
        try {
          const { data, timestamp } = JSON.parse(cached)
          if (Date.now() - timestamp < CACHE_DURACION) {
            playas.value = data
            ultimaActualizacion.value = timestamp
            cargando.value = false
            return
          }
        } catch (e) {}
      }
    }
    
    // carga import
    try {
      playas.value = datos.features.map(f => ({ 
        ...f.properties, 
        geometry: f.geometry 
      })).filter(p => p.Nombre?.trim())
      
      // guarda en localStorage
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        data: playas.value,
        timestamp: Date.now()
      }))
      ultimaActualizacion.value = Date.now()
      error.value = null
    } catch (e) {
      error.value = e
    } finally {
      cargando.value = false
    }
  }

  // quita tildes
  const norm = t => t?.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") || ''

  // filtro completo 
  const filtrar = (lista, texto, servAct, ocup, arenaAct, accAct) => {
    let r = lista
    if (texto) { const b = norm(texto); r = r.filter(p => norm(p.Nombre).includes(b)) }
    if (servAct.length) r = r.filter(p => servAct.every(f => p[f.key] === 'Sí'))
    if (ocup) r = r.filter(p => p.Grado_ocup === ocup)
    
    // filtro tipo arena
    if (arenaAct.length) {
      r = r.filter(p => {
        return arenaAct.some(t => p.Tipo_de_ar?.toLowerCase().includes(t.toLowerCase()))
      })
    }
    
    // filtro forma acceso
    if (accAct.length) {
      r = r.filter(p => {
        return accAct.some(a => p.Forma_de_a?.toLowerCase().includes(a.toLowerCase()))
      })
    }
    return r
  }

  const getPlayaByNombre = nombre => playas.value.find(p => p.Nombre === decodeURIComponent(nombre))

  cargar()

  return { 
    playas, cargando, error, filtrar, getPlayaByNombre, norm,
    recargar: () => cargar(true), ultimaActualizacion
  }
}