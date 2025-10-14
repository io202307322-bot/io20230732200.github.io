<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';
import { ElMessage } from 'element-plus'
import * as XLSX from 'xlsx';

interface medicinalMaterial{
  name:string,
  ReduceFat:string,
  ReduceLipids:string,
}
interface scData{
  ReduceFatScore:number,
  ReduceLipidsScore:number,
}
// interface Dataset {
//     '标签': string;
//     '主成分 1': number;
//     '主成分 2': number;
//   }
const medicinalMaterials = ref<medicinalMaterial[]>([])
const searchContent = ref<string>('')
const fileInput = ref<HTMLInputElement | null>(null);
const isLoading = ref(false);
const uploadBtnText = ref('上传Excel文件');
// const chanceData = ref<object[]>([]);
// const datasets  = ref<Dataset[]>([])
const scoreData = ref<scData[]>([])
//获取环境变量
const apiBaseUrl = import.meta.env.VITE_API_URL;
const subEndpoint = import.meta.env.VITE_IMPORT; 
const getEndpoint = import.meta.env.VITE_GET; 
const v3Endpoint = import.meta.env.VITE_V3
const predictEndpoint = import.meta.env.VITE_PREDICT
//模块分类
const scoreModule = {
  "降低体脂": [
    "抑制食欲调节中枢",
    "增强胃肠饱腹感",
    "抑制脂肪合成",
    "促进脂肪分解",
    "增加能量消耗",
    "改善胰岛素敏感性",
    "调节脂肪细胞因子",
    "抑制肠道对脂肪的吸收",
    "促进肠道益生菌生长"
  ],
  "降低血脂": [
    "抑制胆固醇合成",
    "促进胆固醇转化",
    "抑制甘油三酯合成",
    "促进甘油三酯分解",
    "增加高密度脂蛋白合成",
    "减少低密度脂蛋白氧化",
    "抑制肠道胆固醇吸收",
    "促进胆固醇转化为胆汁酸排泄",
    "改善血管内皮功能"
  ]
}

//处理数据
const handleData = () => {
  let ReduceFatScore = 0
  let ReduceLipidsScore = 0
  let ReduceFat = '效果明确'
  let ReduceLipids = '效果明确'
  scoreData.value.forEach((element)=>{
    ReduceFatScore += element.ReduceFatScore
    ReduceLipidsScore += element.ReduceLipidsScore
  })
  if(ReduceFatScore < 50){
    ReduceFat = '效果较弱'
  }else if(ReduceFatScore >80){
    ReduceFat = '效果显著'
  }
  if(ReduceLipidsScore < 70){
    ReduceLipids = '效果较弱'
  }else if(ReduceLipidsScore >100){
    ReduceLipids = '效果显著'
  }
  medicinalMaterials.value.unshift({
    name:searchContent.value,
    ReduceFat:ReduceFat,
    ReduceLipids:ReduceLipids
  })
  ElMessage.success('解析成功')
  isLoading.value = false
  scoreData.value = []
}
//接受excel文件
const Upload= async (fileName:string,status:string)=>{
  try{
    const response = await axios.get(`${apiBaseUrl}${getEndpoint}`, {
      responseType: 'arraybuffer',
      params: {
        filename: fileName
      }
    })
    const data = swicthData(response) as { [key: string]: number }[]
    let ReduceFatScore = 0
    let ReduceLipidsScore = 0
    const theData: { [key: string]: number }= data[0]
    Object.keys(theData).forEach(key => {
      if(scoreModule["降低体脂"].includes(key)){
          ReduceFatScore += theData[key]
      }else{
          ReduceLipidsScore += theData[key]
      }
    });
    if(ReduceFatScore < 6){
      ReduceFatScore = 0
    }
    if(ReduceLipidsScore < 6){
      ReduceLipidsScore = 0
    }
    scoreData.value.push({ReduceFatScore:ReduceFatScore,ReduceLipidsScore:ReduceLipidsScore})
    if(status === 'over'){
      handleData()
    }
  }catch(error){
    console.error(error)
  }
}

 // 触发文件选择对话框
 const triggerFileInput = () => {
   fileInput.value?.click();
 };
// 处理文件上传
const handleFileUpload = async (event: Event) => {
  const input = event.target as HTMLInputElement;
  if (!input.files?.[0]) return;

  isLoading.value = true;
  uploadBtnText.value = '解析数据中...';
  searchContent.value = input.files[0].name
  try {
    // 1. 上传文件
    const formData = new FormData();
    formData.append('excelFile', input.files[0]);
    // 添加 'fileName' 参数
    formData.append('fileName', input.files[0].name);
    const response = await axios.post(`${apiBaseUrl}${subEndpoint}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    // const metricsResponse = await axios.get(`${apiBaseUrl}${getEndpoint}`, {
    //   responseType: 'arraybuffer',
    //   params: {
    //     filename: response.data.metricsPath
    //   }
    // })
    // chanceData.value = swicthData(metricsResponse) as object[]
    const scoresResponse = await axios.get(`${apiBaseUrl}${getEndpoint}`,{
      responseType: 'arraybuffer',
      params: {
        filename: response.data.scoresPath
      }
    })
    const data = swicthData(scoresResponse)  as { [key: string]: number }[]
    console.log(data)
    const scores = data.map((element: { [key: string]: number })=>{

      let ReduceFatScore = 0
      let ReduceLipidsScore = 0
      Object.keys(element).forEach(key => {
      if(scoreModule["降低体脂"].includes(key)){
        ReduceFatScore += element[key]
      }else if(scoreModule["降低血脂"].includes(key)){
        ReduceLipidsScore += element[key]
      }
    });
    return {ReduceFatScore:ReduceFatScore,ReduceLipidsScore:ReduceLipidsScore}
    })
    console.log(scores)
    //处理数据
    // let ReduceFatScore = 0
    // let ReduceLipidsScore = 0
    // for(const element in data.value){
    //   Object.keys(data[0]).forEach(key => {
    //     if(data[0][key] < 6)return
    //     if(scoreModule["降低体脂"].includes(key)){
    //         ReduceFatScore += data[0][key]
    //     }else{
    //       ReduceLipidsScore += data[0][key]
    //     }
    //   });
    // }
    

    // const pcaResponse = await axios.get(`${apiBaseUrl}${getEndpoint}`,{
    //   responseType: 'arraybuffer',
    //   params: {
    //     filename: response.data.pcaDataPath
    //   }
    // })
    // datasets.value = swicthData(pcaResponse)  as Dataset[]
  } catch (error) {
    console.error('文件处理失败:', error);
    alert('文件处理失败，请检查文件格式或网络设置');
  } finally {
    isLoading.value = false;
    input.value = ''
    uploadBtnText.value = '重新上传文件';
  }
};
//解析返回的Excel
const swicthData = (response: { data: []; })=>{
    const workbook = XLSX.read(new Uint8Array(response.data), { type: 'array' });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];

    // 转换 worksheet 为 JSON 格式
    const jsonData = XLSX.utils.sheet_to_json(worksheet);
    return jsonData
}
//处理中文食材搜索
const searchIngredients= async () =>{
  if(searchContent.value?.length === 0)return;
  isLoading.value = true
  const param = {
    'name' : searchContent.value
  }
  try{
    const res = await axios.get(`${apiBaseUrl}${v3Endpoint}`,{
      params:param
    })
    const smiles = res.data
    if(smiles.length !== 0){
      for (let i=0;i<smiles.length;i++) {
          if(i < smiles.length-1){
            if (smiles[i] !== 'Not Found') {
              getScore(smiles[i]);
            }
          }else{
            getScore(smiles[i],'over');
          }
    }
    }else{
      isLoading.value = false
      ElMessage.warning('还未收录这个食材');
    }
  }catch(error){
    console.error(error)
    isLoading.value = false;
    ElMessage.error('网路故障');
  }
}
//以smile来预测分数
const getScore= async (smile:string,status:string='loading')=>{
  try{
    const res = await axios.post(`${apiBaseUrl}${predictEndpoint}?smiles=${encodeURIComponent(smile)}`)
    Upload(res.data.scoresFile,status)
  }catch(error){
    console.error(error)
  }
}
//
</script>

<template>
    <div  class="result-container">
        <div class="header-section">
            <h4 class="search-title">请在右方输入食材中文名</h4>
            <el-input suffix-icon="search" class="search" v-model="searchContent" @keyup.enter="searchIngredients" :disabled="isLoading"></el-input>
            <input
              type="file" 
              ref="fileInput"
              accept=".xlsx, .xls" 
              @change="handleFileUpload"
              style="display: none;"
            >
            <el-button 
              class="submit-btn" 
              @click="triggerFileInput"
              :disabled="isLoading"
            >
              <span v-if="!isLoading">
                <span class="btn-text">{{ uploadBtnText }}</span>
              </span>
              <span v-else>处理中...</span>
            </el-button>
        </div>
        <h4 class="result-title"><span>成分解析结果</span><img src="../../../assets/title.jpg" alt=""></h4>
        <div class="module-detail">
            <div class="module-title">
                  <span>食材名称</span>
                  <span>降体脂功效</span>
                  <span>降血脂功效</span>
            </div>
              <div class="module-content">
                <div class="module-line"
                v-for="(content, index) in medicinalMaterials" 
                :key="index" 
                >
                <span>{{ content.name }}</span>
                <span>{{ content.ReduceFat }}</span>
                <span>{{ content.ReduceLipids }}</span>
                </div>
              </div>
        </div>
        <div class="bottom-note">
          <span class="bottom-title">注释：</span>
          <div class="bottom-content">
            <p>降体脂：降低身体内脂肪组织的含量</p>
            <p>降血脂：降低血液中脂质成分的含量</p>
          </div>
        </div>
    </div>   
</template>

<style scoped>
  .result-container {
    position: relative;
    width: 45%;
    min-width:750px;
    aspect-ratio: 75/45;
    background: #fff;
    border-radius: 10px;
    padding: 20px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    z-index: 10;
    margin:20px 0 20px;
    transition: opacity .5s ease;
  }

  .header-section {
    display: flex;
    gap: 20px;
    width: 90%;
    height: 50px;
    margin: 0 auto 5px;
    justify-content: center;
    align-items: center;
    border-radius: 5px;
    box-shadow: 0px 2px 4px rgb(0,0,0,0.25);
  }
  .search-title{
    font-weight: 500;
    color:#717171;
  }
  .search{
    width: 35%;
  --el-input-bg-color:#f9f9f9;
  }
  .submit-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 133px;
    height: 32px;
    line-height: 35px;
    background-color: #4FD675;
    color: #fff;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 13px;
  }
  .btn-text {
    margin-right: 5px;
  }
  .el-button.is-disabled{
    background-color: #c1c1c1;
    color: white;
  }
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
    background-color: rgba(255,255,255,0.1);
  }
  ::-webkit-scrollbar-thumb {
  border-radius: 10px;
  background: rgba(0,0,0,0.2);
  border: 2px solid transparent;
  background-clip: padding-box;
}
  .el-input{
--el-input-focus-border-color: #4FD675; 
}
.result-title{
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 20px 0;
}
.result-title img{
  width: 30px;
}
.module-detail {
  width: 100%;
  border-radius: 5px;
  box-shadow: 0px 2px 4px rgb(0,0,0,0.25);
}
.module-title {
  display: flex;
  padding: 10px 0;
}
.module-title span{
  color: #4FD675; 
  font-size: 25px;
  flex: 1;
  text-align: center;
}
.module-content{
  height: 170px;
  overflow: auto;
}

/* 表格行样式 */
.module-content .module-line {
  display: flex;
  padding: 10px 0;
  transition: background-color 0.2s ease; /* 悬停过渡效果 */
}
.module-content .module-line:nth-child(1) span{
  color: #535353;
}
.module-content .module-line:hover {
  background-color: #f1f1f1; /* 悬停时背景色 */
}
.module-line span {
  color: #a1a1a1; 
  font-size: 20px;
  text-align: center;
  flex: 1;
}
.bottom-note{
  position: absolute;
  width: 100%;
  bottom: 15px;
  display: flex;
}
.bottom-title{
  flex: 1;
  color: #a1a1a1;
  font-size: 13px;
}
.bottom-content{
  flex: 18;
}
.bottom-content p{
  margin: 0;
  color:#a1a1a1 ;
  font-size: 13px;
}
</style>
