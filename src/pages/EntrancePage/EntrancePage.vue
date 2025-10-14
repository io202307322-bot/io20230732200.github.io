<template>
    <div class="lipid-factor-prediction" :class="{ 'prediction-visible': isMounted }">
      <div  class="content-container" >
        <div class="illustration">
          <div class="header-section">
            <h4>降脂功能因子预测模型</h4>
            <div class="header-picture">
              <img src="@/assets/HeaderPictur.png" alt="">
            </div>
              <div class="tooltip-text">
                <b>使用说明</b>
                <p>1、本产品仅需输入待评测食材的中文名称；</p>
                <p>2、通过一系列转化，得到小分子结构数据；</p>
                <p>3、即刻从右侧可得到降脂指标的评价结果。</p>
              </div>
          </div>
        </div>
      </div>
      <Roc></Roc>
    </div>
    <Below></Below>
  </template>
  
  <script setup lang="ts">
  import Below from '../../components/EntranceBelow.vue';
  import Roc from './components/EntranceRoc.vue';
  import { onMounted, ref } from 'vue';

  const isMounted = ref(false);


onMounted(() => {
  // 在组件挂载后触发动画
  setTimeout(() => {
    isMounted.value = true;
  }, 50);
});
  </script>
  
  <style scoped>
  .lipid-factor-prediction {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    width: 100%;
    background: url('@/assets/enBackground.png') no-repeat ;
    background-size: contain;
    background-attachment: fixed; /* 背景图固定不动 */
    background-position: 0 86px;
    justify-content: space-evenly;
    opacity: 0; /* 初始不可见 */
    transform: translateY(-20px); /* 初始位置下移 */
    transition: 
      opacity 0.6s ease-out,
      transform 0.6s ease-out;
  }

  .lipid-factor-prediction.prediction-visible {
  opacity: 1;
  transform: translateY(0);
  }

  .lipid-factor-prediction::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.5);
  z-index: 1;
  }
  
  .content-container {
    width: 33%;
    min-width: 550px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 10px;
    padding: 20px;
    aspect-ratio: 55/45;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    z-index: 10;
    margin:20px 0 20px;
  }
  
  .header-section {
    min-width: 510px;
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    flex-direction: column;
    align-items: center;
  }
  .header-section h4{
    width: 100%;
  }
  .tooltip-text {
    width: 100%;
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 10px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
  }
  
  .header-picture{
    margin:15px 0;
  }

  .tooltip-text p{
    margin-bottom: 0;
  }

.progress-bar {
  width: 100%;
  height: 4px;
  background-color: #eee;
  margin-top: 8px;
  border-radius: 2px;
  overflow: hidden;
}

.progress-inner {
  height: 100%;
  background-color: #4FD675;
  transition: width 0.3s ease;
}
  </style>