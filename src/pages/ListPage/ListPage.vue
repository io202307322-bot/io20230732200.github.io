<script setup lang="ts">
import '../../../public/web/plugins/bulma/bulma.min.css'
import '../../../public/web/plugins/themify-icons/themify-icons.css'
import '../../../public/web/css/style.css'
import { ingredients } from './ingredients'
import ListCard  from './components/ListCard.vue'
import GreenLine from './components/GreenLine.vue'


import { ref } from 'vue'

const ingredientSelected = ref<string>('山楂')

const getingredient= (event:MouseEvent)=>{
    const input = event.target as HTMLInputElement;
    ingredientSelected.value =  input.textContent as string
}
</script>

<template>
    <div class="list">
        <div class="banner has-text-centered">
            <img src="../../assets/banner.jpg" alt="">
        </div>

        <div style="color:rgb(148.6, 212.3, 117.1);margin: 0 auto;width: 20%;">待研发、具有降脂潜力的重要食材</div>
        <div class="container has-text-centered">
                <div class="column is-9-widescreen">
                <ul class="widget-list-inline mb-4">
                <li class="list-inline-item"><a href="javascript:void(0)" @click="getingredient">山楂</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" @click="getingredient">决明子</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">荷叶</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">茯苓</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">枸杞</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">昆布</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">薏苡仁</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">葛根</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">桑叶</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">山药</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" @click="getingredient">紫苏</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">余甘子</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">蒲公英</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">莱菔子</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">百合</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)">金银花</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" @click="getingredient">橘皮</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" >黄精</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" >鱼腥草</a></li>
                <li class="list-inline-item"><a href="javascript:void(0)" >麦冬</a></li>
                </ul>
            </div>
        </div>

        <transition v-for=" (value,index) in ingredients" :key="index" name="fade">
            <ListCard :ingredient="value"  v-show="value.text === ingredientSelected"></ListCard>
        </transition>

        <GreenLine></GreenLine>
        <div class="list-below">
        <a class="list-card" src=""><img src="../../assets/list-food.png" alt=""><p>中药食材要唤醒，更要焕新</p></a>
        <a class="list-card" href="https://china.huanqiu.com/article/4HncOizA4dO"><img src="../../assets/list-text.png" alt=""><p>践行大食物观，要多途径挖掘</p></a>
        <a class="list-card" href="https://www.91tcmsp.com/#/home"><img src="../../assets/list-TCMSP.png" alt=""><p>植物成分化学网站，华为模型支持</p></a>
    </div>
    </div>
</template>

<style scoped lang="scss">
.banner{
  padding: 0 0 20px;
  img{
    width: 100%;
  }
}
.list-below{
    width:90%;
    margin: 10px auto 30px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-evenly;
}
.container{
    display: flex;
    justify-content: center;
}
.list-card{
    min-width: 340px;
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 28%;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 8px rgb(0, 0, 0,.1);
    margin: 10px 0;
}
.list-card img{
    width: 80%;
}
.list-card p{
    margin: 16px 0 0;
    font-weight: bold;
}
.list-card p:hover{
    color:#2ec458;
}
.fade-enter-active {
  transition: opacity 0.5s ease;
}
.fade-leave-active,.fade-leave-from{
    display: none;
}
.fade-enter-from{
  opacity: 0;
}
</style>
