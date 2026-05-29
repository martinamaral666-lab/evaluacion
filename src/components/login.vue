<script setup>

</script>

<template>
 <div class=contenedorregistro>
    <h1 class="">
       ingresa tu cuenta
    </h1>
  
    <div class="preguntasregistro">
            <input type="usuario" v-model="miTexto" placeholder="usuario"/>
            <input type="email" v-model="miTexto" placeholder="correo electronico"/>
           <input type="contraseña" v-model="mitexto" placeholder="contraseña"/>
 </div>

 <div class="botonesregistro">   
    <router-link to ="/">
        <button class="botonregistro">
            ingresar
        </button >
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

.botonregistro{
  background-color: #A3B18A;
  margin: 10px;
   padding: 10px 20px;
  font-size: 1rem;
  font-weight: bold;
  border: none;
  cursor: pointer;
}

</style>