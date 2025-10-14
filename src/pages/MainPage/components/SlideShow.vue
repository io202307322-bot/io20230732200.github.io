<script setup lang="ts">
import SlideImg from './SlideImg.vue';

interface bannerImg {
    imgName:string,
    link:string,
    text:string
}

const banners = [
    {
        imgName:'index.jpg',
        link:'https://www.gov.cn/zhengce/zhengceku/202406/content_6959543.htm',
    },
    {
        imgName:'HeaderPicturBanner.png',
        link:'https://www.scgoo.cn/article-37556-1.html',
    },
    {
        imgName:'listText.png',
        link:'https://china.huanqiu.com/article/4HncOizA4dO'
    },
    {
        imgName:'茶厂社会实践.jpg',
        link:'https://www.scgoo.cn/article-37556-1.html',
        text:'探访雅安藏茶，探寻藏茶发展新路径'
    },
] as bannerImg[]
</script>

<template>
    <el-carousel height="40vw" autoplay>
      <el-carousel-item v-for="(img,index) in banners" :key="index">
        <SlideImg :banner="img" :index="index"></SlideImg>
      </el-carousel-item>
    </el-carousel>
</template>

<style scoped lang="scss">
/* 使用 ::v-deep 穿透作用域样式 */
::v-deep .el-carousel__arrow {
  background-color: rgba(79,214,117, 0.3); /* 修改背景颜色 */
}

/* 悬停时效果 */
::v-deep .el-carousel__arrow:hover {
  background-color: rgba(79,214,117, 0.7);
}

/* 图标颜色 */
::v-deep .el-carousel__arrow i {
  color: white;
}
</style>