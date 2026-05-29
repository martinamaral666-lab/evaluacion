<script setup>

</script>

<template>
 <div class=contenedorcomprar>
    <h1 class="">
       llena los suiguiente pasos
    </h1>
  
    <div class="preguntasdecompra">
            <input type="nombrelibro" v-model="miTexto" placeholder="libro que va a comprar"/>
            <input type="email" v-model="miTexto" placeholder="correo electronico"/>
           
 </div>

 <div class="comprar">   
    <router-link to ="/">
        <button class="comprar">
            comprar
        </button >
        </router-link>
        <router-link to ="/listado">
         <button class="comprar">
            volver
        </button>
    </router-link>
 </div>

 </div>

</template>

<style scoped>
.contenedorcomprar {
  background-color: #DAD7CD;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100vh;
}

.preguntasdecompra {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
 width: 100%;
 padding: 40px;

}

.comprar{
  background-color: #A3B18A;
  margin: 10px;
   padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

</style>