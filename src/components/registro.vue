<script setup>

</script>

<template>
 <div class=contenedorregistro>
    <h1 class="">
        aqui podras registrarte
    </h1>
    <h2 class="">
        responde las siguientes preguntas para cocluir tu registro
    </h2>
    <div class="preguntasregistro">
      <input type="text" v-model="miTexto" placeholder="nombre de usuario"/>
        <input type="password" v-model="miTexto" placeholder="contraseña"/>
            <input type="email" v-model="miTexto" placeholder="correo electronico"/>
            <input type="text" v-model="miTexto" placeholder="dd/mm/aaaa"/>
 </div>

 <div class="botonesregistro">   
    <router-link to ="/">
      <button class="botonregistro">
        registrarse
      </button>
        <button class="botonregistro">
            volver
        </button>
    </router-link>
 </div>

 </div>

</template>

<style scoped>
.contenedorregistro {
  background-color: #DAD7CD;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
}

.preguntasregistro {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
 width: 100%;
 padding: 40px;

}

.botonregistro {
  background-color: #A3B18A;
  margin: 10px;
   padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
  
}

</style>