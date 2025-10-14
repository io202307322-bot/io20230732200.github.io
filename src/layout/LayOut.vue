<script setup lang="ts">
import Nav from '../components/PagesNav.vue';
</script>

<template>
    <div class="main">
        <Nav></Nav>
        <router-view></router-view>
    </div>
</template>

<style scoped>
.main{
    padding-top:52px;
}
</style>
