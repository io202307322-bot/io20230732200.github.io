<script setup lang="ts">
import type { Ingredient } from '../ingredients';


// 直接通过泛型定义 props 类型
defineProps<{ingredient: Ingredient}>()

const getImageUrl = (name:string) => {
  return new URL(`../../../assets/foodCardImgs/${name}.png`, import.meta.url).href;
};
</script>

<template>
        <el-card class="list-box">
            <div class="card-box">
                <div class="card-img">
                    <div class="left-scroll">
                        <span class="left-text">{{ ingredient.text }}</span>
                    </div>
                    <img :src="getImageUrl(ingredient.text)" alt="">
                </div>
                <div class="card-module">
                    <div class="card-text">{{'使用部位：'+ingredient.partUsed}}</div>
                    <div class="card-text">{{'加工工艺：'+ingredient.processingTechnic}}</div>
                    <div class="card-text">{{'采摘季节：'+ingredient.pickingSeason}}</div>
                    <div class="card-text">{{'放置年份：'+ingredient.yearOfPlacement}}</div>
                </div>
            </div>
        </el-card>
</template>

<style scoped lang="scss">
.list-box{
    width: 80%;
    margin: 0 auto 20px;
    .card-box{
    display: flex;
    justify-content: space-between;
        .card-img{
            position:relative;
            width: 20%;
            img{
                width: 100%;
            }
        }
        .left-scroll{
            position: absolute;
            width: 30%;
            height: 100%;
            display: flex;
            gap: 0px;
            align-items: center;
            justify-content: center;
            background-color: rgb(148.6, 212.3, 117.1,.5);
            .left-text{
                display: inline;
                color: white;
                letter-spacing: 0px;
                width: 60%;
                font-size: 3vw;
                line-height: 1.1;
                font-weight: bold;
                font-family: "黑体";
            }
        }
        .card-module{
            width: 70%;
            display: flex;
            flex-wrap: wrap;
            .card-text{
                width: 50%;
                height: 50%;
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 20px;
                font-weight: bold;
                color: rgb(148.6, 212.3, 117.1);
            }
        }
    }
}
</style>