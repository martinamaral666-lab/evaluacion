<template>
  <div class="contenedorgrande">
     
  <div class="container">
    <h2>Mi Listado de Libros</h2>
     
    
    <div class="pantalla-libros">
      <ul class="lista">
        <li 
          v-for="libro in listaLibros" 
          :key="libro.isbn" 
          class="libro-item"
          :class="{ 'seleccionado': libroSeleccionado?.isbn === libro.isbn }"
          @click="seleccionarLibro(libro)"
        >
          <strong>{{ libro.titulo }}</strong>
          <span class="autor"> - {{ libro.autor }}</span>
        </li>
      </ul>

      <div class="detalle-contenedor">
        <div v-if="libroSeleccionado" class="card-detalle">
          <h3>{{ libroSeleccionado.titulo }}</h3>
          <p><strong>Autor:</strong> {{ libroSeleccionado.autor }}</p>
          <p><strong>Género:</strong> {{ libroSeleccionado.genero }}</p>
          <p><strong>Editorial:</strong> {{ libroSeleccionado.editorial }}</p>
          <p><strong>Año:</strong> {{ libroSeleccionado.anio_publicacion }}</p>
          <p><strong>ISBN:</strong> {{ libroSeleccionado.isbn }}</p>
          <div class="precio-tag">UYU {{ libroSeleccionado.precio_uyu }}</div>
        </div>
        
        <p v-else class="vacio-txt">Hacé clic en un libro de la lista para ver su información detallada.</p>
      </div>
    </div>
  </div>
  <router-link to ="/">
      <button class="botonvolver">
        volver
      </button>
       </router-link>
       <router-link to ="/comprarlibro">
      <button class="botoncomprar">
          comprar
      </button>
     </router-link>
 </div>
</template>

<script setup>
import { ref } from 'vue';
import datosLibros from '../assets/libros.json';

const listaLibros = ref(datosLibros.libros);


const libroSeleccionado = ref(null);


const seleccionarLibro = (libro) => {
  libroSeleccionado.value = libro;
};
</script>

<style scoped>
.botoncomprar{
   background-color: #DAD7CD;
  margin: 10px;
   padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.botonvolver{
 background-color: #DAD7CD;
  margin: 10px;
   padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.contenedorgrande{
background-color: #A3B18A;
width: 100%;
min-height: 100vh;
margin: 0%;
padding: 0%;

}

.container {
  background-color: #DAD7CD;
  padding: 20px;
  max-width: 900px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

.pantalla-libros {
  display: grid;
  grid-template-columns: 1fr 1fr; 
  gap: 20px;
}

.lista {
  padding: 0;
  margin: 0;
  max-height: 500px;
  overflow-y: auto; 
}

.libro-item {
  padding: 12px;
  margin-bottom: 8px;
  background-color: #f9f9f9;
  border-left: 4px solid #ccc;
  list-style-type: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer; 
  transition: all 0.2s ease;
}

.libro-item:hover {
  background-color: #f0f0f0;
  border-left-color: #42b883;
}

.libro-item.seleccionado {
  background-color: #e8f5e9;
  border-left-color: #42b883;
  font-weight: bold;
}

.autor {
  color: #666;
  font-size: 0.9em;
}


.detalle-contenedor {
  background-color: #efeded;
  border: 1px dashed #ccc;
  border-radius: 8px;
  padding: 20px;
  min-height: 200px;
}

.card-detalle {
  animation: fadeIn 0.3s ease;
}

.card-detalle h3 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #42b883;
  padding-bottom: 8px;
}

.precio-tag {
  display: inline-block;
  margin-top: 10px;
  background-color: #2c3e50;
  color: white;
  padding: 6px 12px;
  border-radius: 4px;
  font-weight: bold;
}

.vacio-txt {
  color: #867d7d;
  text-align: center;
  margin-top: 50px;
  font-style: italic;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>