<template>
  <div class="container">
    <h2>Buscar Libros por Género</h2>
    
    <div class="barra-filtros">
      <label for="genero-select">Selecciona un Género: </label>
      <select id="genero-select" v-model="generoSeleccionado">
        <option value="">-- Elegir un género --</option>
        <option v-for="genero in listaGeneros" :key="genero" :value="genero">
          {{ genero }}
        </option>
      </select>
    </div>
    
    <div class="resultados-contenedor">
      <div v-if="generoSeleccionado">
        <h3>Libros del género: <span class="genero-titulo">{{ generoSeleccionado }}</span></h3>
        
        <ul class="lista-libros">
          <li v-for="libro in librosFiltrados" :key="libro.isbn" class="libro-card">
            <div class="libro-info">
              <h4>{{ libro.titulo }}</h4>
              <p class="autor">Autor: {{ libro.autor }}</p>
              <p class="editorial">Editorial: {{ libro.editorial }} ({{ libro.anio_publicacion }})</p>
            </div>
            <div class="libro-precio">
              UYU {{ libro.precio_uyu }}
            </div>
          </li>
        </ul>
      </div>

      <div v-else class="mensaje-inicial">
        <p>Por favor, seleccioná un género.</p>
      </div>
    </div>
  
    <router-link to ="/">
      <button class="botonvolver">
        volver
      </button>
       </router-link>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import datosLibros from '../assets/libros.json';

const listaLibros = ref(datosLibros.libros);


const generoSeleccionado = ref('');


const listaGeneros = computed(() => {
  const todosLosGeneros = listaLibros.value.map(libro => libro.genero);
  return [...new Set(todosLosGeneros)]; 
});


const librosFiltrados = computed(() => {
  return listaLibros.value.filter(libro => libro.genero === generoSeleccionado.value);
});
</script>

<style scoped>
.botonvolver{
 background-color: #DAD7CD;
  margin: 10px;
   padding: 15px 30px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.container {
  padding: 20px;
  min-width: 100vh;
  margin: 0 auto;
  font-family: Arial, sans-serif;
  background-color: #A3B18A;
  min-height: 100vh;
  box-sizing: border-box;
}

h2 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.barra-filtros {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  color: #333;
  text-align: center;
}

.barra-filtros select {
  padding: 10px 15px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  font-size: 1rem;
  margin-left: 10px;
  outline: none;
  background-color: #f8fafc;
  cursor: pointer;
}

.resultados-contenedor {
  background-color: #ffffff;
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  color: #333;
}

.genero-titulo {
  color: #09673d;
  text-decoration: underline;
}

.lista-libros {
  padding: 0;
  margin: 20px 0 0 0;
}


.libro-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background-color: #f8fafc;
  border-left: 5px solid #2c3e50;
  border-radius: 4px;
  margin-bottom: 12px;
  list-style-type: none;
}

.libro-info h4 {
  margin: 0 0 6px 0;
  color: #0f172a;
  font-size: 1.1rem;
}

.libro-info p {
  margin: 2px 0;
  font-size: 0.9rem;
  color: #475569;
}

.libro-precio {
  background-color: #2c3e50;
  color: #ffffff;
  padding: 8px 12px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 1rem;
}

.mensaje-inicial {
  text-align: center;
  color: #64748b;
  padding: 40px 0;
  font-style: italic;
}
</style>