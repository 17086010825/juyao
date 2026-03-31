<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 10:40:55
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 09:49:33
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\shopInfo.vue
 * @Description: 分租合同-详情-门店信息
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
</script>
<template>
  <TitleBar class="main-bar"><template #title>门店信息</template></TitleBar>

  <div class="main-box">
    <div class="text-box item-2">
      <span class="title">门店地址：</span>
      <span class="text">{{ data.houseAddress || '-' }}</span>
    </div>
    <div class="text-box">
      <span class="title">租赁面积：</span>
      <span class="text">{{ data.leaseArea || 0 }}m²</span>
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
