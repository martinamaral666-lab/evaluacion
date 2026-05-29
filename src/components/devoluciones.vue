<script setup>

</script>

<template>
 <div class=contenedorcomprar>
    <h1 class="">
      Expliqeunos porque lo va devolver
    </h1>
  
    <div class="preguntasdecompra">
            <input type="nombrelibro" v-model="miTexto" placeholder="libro que va a devolver"/>
            <input type="elporque" v-model="miTexto" placeholder="porque"/>
            <h2>opcional</h2>
           
 </div>

 <div class="comprar">   
    <router-link to ="/">
        <button class="comprar">
            devolver
        </button >
        </router-link>
        <router-link to ="/">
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