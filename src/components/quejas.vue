<script setup>

</script>

<template>
 <div class=contenedorcomprar>
    <h1 class="">
      Expliqeunos que le molesto
    </h1>
  
    <div class="preguntasdecompra">
            <input type="queja" v-model="miTexto" placeholder="queja"/>
            <input type="mejorar" v-model="miTexto" placeholder="en que podemos mejorar"/>
         
           
 </div>

 <div class="comprar">   
    <router-link to ="/">
        <button class="comprar">
           enviar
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