<!--
 * @Description: 相似房源卡片
 * @Date: 2023-01-18 09:23:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-23 11:21:37
 * @FilePath: \juyao-platform\src\views\house\second\detail\components\similar\Card.vue
-->
<script lang="ts" setup>
const props = defineProps({
  info: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
watchEffect(() => {
  console.log(props.info)
})
</script>
<template>
  <div class="card">
    <img class="img" :src="info.coverUrl" alt="" />
    <div class="village">
      <div class="title">{{ info.nameVillage }}</div>
      <div class="info">
        <span>{{ info.num || '-' }}</span>
        <span class="line">|</span>
        <span>{{ info.buildArea || '-' }}㎡</span>
        <span class="line">|</span>
        <span>{{ info.direction || '-' }}</span>
        <span class="line">|</span>
        <span>{{ info.floor || '-' }}</span>
      </div>
      <el-tag v-if="info.houseScore">{{ info.houseScore || '-' }}分</el-tag>
      <div class="price-box">
        <span class="price">{{ info.priceSell || '-' }}万</span>
        <span>{{ info.priceAverage || '-' }}元/㎡</span>
      </div>
    </div>
  </div>
</template>
<style lang="scss" setup>
.card {
  display: flex;
  width: 50%;
  margin-top: 20px;
  border-bottom: 1px solid #eee;
  padding-bottom: 20px;
  cursor: pointer;
  .img {
    width: 130px;
    height: 130px;
  }
  .village {
    margin-left: 25px;
    .title {
      font-size: 18px;
      font-weight: bold;
    }
    .info {
      margin: 10px 0;
    }
    .line {
      margin: 0 5px;
    }
  }
  .price-box {
    margin-top: 10px;
    .price {
      font-size: 16px;
      font-weight: bold;
      margin-right: 30px;
    }
  }
}
</style>
