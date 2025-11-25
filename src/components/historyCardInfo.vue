
<template>

        <div class="card">
          <div class="icon" :style="{backgroundColor:icon}"></div>
          <div class="info">
            <h3>{{ headingCardInfo }}</h3>
            <p v-if="!infoLength">-</p>
            <p v-else>{{infoLength.length}}</p>
          </div>
        </div>
</template>

<script setup>
defineProps({
  icon:String,
  headingCardInfo:{
    type:String,
    default:()=>''  
  },
  infoLength:{
    type:Array,
    default:()=>{}
  }
})
</script>

<style scoped>
.icon{
  width: 25px;
  height: 25px;
  border-radius: 50%;    
  display: inline-block;
}
 .card {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  gap: 30px;
  padding: 18px;
  border-radius: 14px;
  color: black;
  font-weight: 600;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
 .card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}
.info h3{
  font-size: 1.4em;
  font-weight: 700;
}
.info p{
  font-size: .9em;
  font-weight: 250;
}
</style>