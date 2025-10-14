<script setup lang="ts">

interface bannerImg {
    imgName:string,
    link:string,
    text:string
}

defineProps<{banner:bannerImg,index:number}>()

const getImageUrl = (name:string) => {
    return new URL(`../../../assets/${name}`, import.meta.url).href;
  };
</script>

<template>
<div class="card-img-top">
    <img :src="getImageUrl(banner.imgName)"  alt="">
        <a :href="banner.link">
            <div class="banner-cotent banner-color">
                <p class="banner-title">{{ banner.text }}</p>
            </div>
        </a>
    </div>
</template>

<style lang="scss" scoped>
.card-img-top{
    width: 100%;
    img{
    width: 100%;
    }
    .banner-color{
        background-color: rgba(44, 44, 66, 0.6);
    }
}

</style>