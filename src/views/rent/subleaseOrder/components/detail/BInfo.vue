<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 08:14:17
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 13:41:39
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\BInfo.vue
 * @Description: 分租合同-详情-合同详情-乙方信息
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
  // 审核状态
  toExamine: [Number, String],
  // 合同id
  contractId: {
    type: Number,
    required: true,
  },
  // 乙方信息
  BInfo: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
</script>
<template>
  <TitleBar>
    <template #title>乙方信息</template>
  </TitleBar>
  <div class="aside-item">
    <div class="title">乙方姓名：</div>
    <div class="text">{{ data.partyB || '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">身份证号：</div>
    <div class="text">{{ data.firstPartyIdCard || '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">联系电话：</div>
    <div class="text">{{ data.btelephone || '-' }}</div>
  </div>
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
