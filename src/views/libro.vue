<template>
  <div class="container">
    <h2>Buscar Libro por ISBN</h2>
    
    <div class="barra-busqueda">
      <label for="isbn-select">Selecciona un ISBN: </label>
      <select id="isbn-select" v-model="isbnSeleccionado">
        <option value="">-- Elegir un ISBN --</option>
        <option v-for="libro in listaLibros" :key="libro.isbn" :value="libro.isbn">
          {{ libro.isbn }} ({{ libro.titulo }})
        </option>
      </select>
    </div>
    
    <div class="ficha-contenedor">
      <div v-if="libroEncontrado" class="ficha-libro">
        <div class="ficha-cabecera">
          <h3>{{ libroEncontrado.titulo }}</h3>
          <span class="badge-genero">{{ libroEncontrado.genero }}</span>
        </div>
        
        <div class="ficha-cuerpo">
          <p><strong>Autor:</strong> {{ libroEncontrado.autor }}</p>
          <p><strong>Editorial:</strong> {{ libroEncontrado.editorial }}</p>
          <p><strong>Año de Publicación:</strong> {{ libroEncontrado.anio_publicacion }}</p>
          <p><strong>Código ISBN:</strong> <span class="isbn-codigo">{{ libroEncontrado.isbn }}</span></p>
        </div>
        
        <div class="ficha-pie">
          <span class="precio-texto">Precio:</span>
          <span class="precio-monto">UYU {{ libroEncontrado.precio_uyu }}</span>
        </div>
      </div>

      <div v-else class="mensaje-espera">
        <p>Seleccioná un código ISBN.</p>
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


const isbnSeleccionado = ref('');

const libroEncontrado = computed(() => {
  return listaLibros.value.find(libro => libro.isbn === isbnSeleccionado.value);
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

.barra-busqueda {
  background-color: #ffffff;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  color: #333;
  text-align: center;
}

.barra-busqueda select {
  padding: 10px 15px;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  font-size: 0.95rem;
  margin-left: 10px;
  outline: none;
  max-width: 80%;
  cursor: pointer;
}

.ficha-contenedor {
  background-color: #ffffff;
  padding: 30px;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  color: #333;
}

.ficha-libro {
  border: 2px solid #e2e8f0;
  border-radius: 6px;
  padding: 20px;
  background-color: #f8fafc;
}

.ficha-cabecera {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 2px solid #2c3e50;
  padding-bottom: 12px;
  margin-bottom: 16px;
}

.ficha-cabecera h3 {
  margin: 0;
  color: #0f172a;
  font-size: 1.4rem;
}

.badge-genero {
  background-color: #e2e8f0;
  color: #334155;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
}

.ficha-cuerpo p {
  margin: 10px 0;
  font-size: 1.05rem;
  color: #334155;
}

.isbn-codigo {
  font-family: 'Courier New', Courier, monospace;
  background-color: #edf2f7;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: bold;
}

.ficha-pie {
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px dashed #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.precio-texto {
  font-size: 1.1rem;
  color: #64748b;
}

.precio-monto {
  font-size: 1.5rem;
  font-weight: bold;
  color: #42b883; 
}

.mensaje-espera {
  text-align: center;
  color: #64748b;
  padding: 45px 0;
  font-style: italic;
}
</style>