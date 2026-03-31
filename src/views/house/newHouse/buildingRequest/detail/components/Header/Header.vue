<!--
 * @Author: bowen
 * @Date: 2022-10-11 16:52:49
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-01 09:36:39
 * @Description: 头部房源信息
-->
<script setup lang="ts">
defineProps({
  data: {
    type: Object,
    default() {
      return {}
    },
  },
})
</script>

<template>
  <div class="header">
    <div class="left">
      <div class="info">
        <div class="title">
          <div style="margin-right: 6px">{{ data.villageName }}</div>
        </div>
        <div>【地址】：{{ data.address }}</div>
        <div>【售楼处】：{{ data.salesAddress }}</div>
        <div>【特色】：{{ data.item }}</div>
      </div>
    </div>

    <div class="right">
      <div class="price">{{ data.priceMin }}-{{ data.priceMax }}</div>
      <div class="unit">元/m²</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.header {
  display: flex;
  justify-content: space-between;
  margin: -12px -24px 0;
  padding: 24px;
  background-color: var(--el-bg-color);
  .left {
    display: flex;
    .img {
      width: 150px;
      height: 100px;
    }
    .info {
      margin-left: 12px;
      .title {
        display: flex;
        align-items: center;
        margin-left: 6px;
        font-size: 20px;
        font-weight: 600;
        .tag {
          margin-left: 6px;
        }
      }
    }
  }
  .right {
    display: flex;
    align-items: baseline;
    .price {
      font-weight: 600;
      font-size: 28px;
    }
    .unit {
      margin-left: 6px;
      font-size: 12px;
    }
  }
}
</style>
