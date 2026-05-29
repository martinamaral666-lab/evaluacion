<script setup>


</script>

<template>
   <header class="header">

    <router-link to="/devoluciones">
      <button class="botondevolver">
        devolver
      </button>
    </router-link>

    <router-link to="/quejas">
      <button class="botondequejas">
        quejas
      </button>
    </router-link>

    <router-link to="login">
    <button class="botonlogin">
      login
    </button>
    </router-link>


    <router-link to="registro">
    <button class="botonregistro">
      registro
    </button>
    </router-link>
 
   </header>
   <div class="contenedor">
    <h1 class="">
      Bienvenido
    </h1>

     <router-link to="/listado">
    <button class="boton">
      listado
    </button>
    </router-link>

   <router-link to="/genero">
    <button class="boton">
        generos
    </button>
   </router-link>

   <router-link to="/libro">
    <button class="boton">
        Libros
    </button>
   </router-link>
  </div>
</template>

<style scoped>

.header {
  background-color: #A3B18A;
  padding: 50px;
   display: flex;
  justify-content: space-between;
  align-items: center;
  
}

.contenedor {
  background-color: #DAD7CD;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
}

.boton {
  background-color: #A3B18A;
  margin: 10px;
   padding: 15px 30px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

.botondevolver{
  background-color: #DAD7CD;
  position: absolute;
  top: 20px;
 padding: 8px 16px;
}

.botondequejas{
   background-color: #DAD7CD;
   position: absolute;
  top: 20px;
  left: 150px;
 padding: 8px 16px;
}

.botonlogin {
  background-color: #DAD7CD;
 position: absolute;
  top: 20px;
  right: 20px;

  padding: 8px 16px;
  z-index: 1000;
}

.botonregistro {
  background-color: #DAD7CD;
  position: absolute;
  top: 20px;
  right: 100px;

  padding: 8px 16px;
  z-index: 1000;
}
</style>