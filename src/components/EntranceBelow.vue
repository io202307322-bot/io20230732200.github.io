<script setup lang="ts">
import '../../public/web/plugins/bulma/bulma.min.css'
import '../../public/web/plugins/themify-icons/themify-icons.css'
import '../../public/web/css/style.css'
</script>

<template>
    <section class="section-sm">
  <div class="container">
    <div class="columns is-justify-content-center">
      <div class="column is-12 mb-5 mb-lg-0">
  <h2 class="h5 section-title">相关搜索</h2>
  <div class="columns is-multiline is-desktop">
    <div class="column is-4-desktop">
      <article class="card mb-4">
        <div class="card-body">
          <h3 class="h4 mb-3"><a class="post-title" href="https://www.deepseek.com/">DeepSeek</a></h3>
          <ul class="card-meta list-inline">
            <li class="list-inline-item">
              <a href="https://www.deepseek.com/" class="card-meta-author">
                <img src="../assets/deepseek.png" alt="DeepSeek">
                <span>DeepSeek</span>
              </a>
            </li>
            <li class="list-inline-item">
              <ul class="card-meta-tag list-inline">
                <li class="list-inline-item"><a href="https://www.deepseek.com/">中国AI</a></li>
                <li class="list-inline-item"><a href="https://www.deepseek.com/">深度思考</a></li>
              </ul>
            </li>
          </ul>
          <p>DeepSeek是深度求索（DeepSeek Inc）的智能技术平台，整合AI大模型、行业方案及开发者生态资源，为企业及开发者提供从模型训练到应用落地的全链路服务，降低技术门槛，加速产业智能化升级。</p>
          <a href="https://www.deepseek.com/" class="btn btn-outline-primary">搜索</a>
        </div>
      </article>
    </div>

    <div class="column is-4-desktop">
      <article class="card mb-4">
        <div class="card-body">
          <h3 class="h4 mb-3"><a class="post-title" href="https://pubchem.ncbi.nlm.nih.gov/">PubChem</a></h3>
          <ul class="card-meta list-inline">
            <li class="list-inline-item">
              <a href="https://pubchem.ncbi.nlm.nih.gov/" class="card-meta-author">
                <img src="../assets/pubchem.png" alt="PubChem">
                <span>PubChem</span>
              </a>
            </li>
            <li class="list-inline-item">
              <ul class="card-meta-tag list-inline">
                <li class="list-inline-item"><a href="https://pubchem.ncbi.nlm.nih.gov/">物质名称</a></li>
                <li class="list-inline-item"><a href="https://pubchem.ncbi.nlm.nih.gov/">分子式</a></li>
                <li class="list-inline-item"><a href="https://pubchem.ncbi.nlm.nih.gov/">结构式</a></li>
              </ul>
            </li>
          </ul>
          <p>PubChem 是美国国家医学图书馆开发的公共化学数据平台，它免费开放，涵盖小分子结构标识、理化性质和生物活性等海量数据。为科研人员提供权威的理论数据支撑，有力推动了化学与生命科学交叉研究。</p>
          <a href="https://pubchem.ncbi.nlm.nih.gov/" class="btn btn-outline-primary">搜索</a>
        </div>
      </article>
    </div>
    
    <div class="column is-4-desktop">
      <article class="card mb-4">
        <div class="card-body">
          <h3 class="h4 mb-3"><a class="post-title" href="https://www.ebi.ac.uk/chembl/">ChEMBL</a></h3>
          <ul class="card-meta list-inline">
            <li class="list-inline-item">
              <a href="https://www.ebi.ac.uk/chembl/" class="card-meta-author">
                <img src="../assets/chembl.png" alt="chembl">
                <span>chembl</span>
              </a>
            </li>
            <li class="list-inline-item">
              <ul class="card-meta-tag list-inline">
                <li class="list-inline-item"><a href="https://www.ebi.ac.uk/chembl/">化学、生物活性</a></li>
                <li class="list-inline-item"><a href="https://www.ebi.ac.uk/chembl/">基因组数据</a></li>
              </ul>
            </li>
          </ul>
          <p>ChEMBL 是由欧洲生物学信息研究所（EBI）维护的生物活性分子数据库， 它汇集了化学、生物活性和基因组数据，助力将生化结构与靶点信息转化为有效的新化学品，为全球化工研发人员提供了重要的数据支撑。</p>
          <a href="https://www.ebi.ac.uk/chembl/" class="btn btn-outline-primary">搜索</a>
        </div>
      </article>
    </div>
  </div>
</div>
    </div>
  </div>
</section>
</template>

<style scoped>
.section-sm{
    padding:50px 0;
}
.card{
    padding: 0;
}
h2.h5.section-title {
    z-index: 2;
}
.card-body {
    padding: 25px;
  }
</style>
