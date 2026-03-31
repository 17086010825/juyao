<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 09:48:54
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 13:35:57
 * @FilePath: \juyao-platform\src\views\rent\SubleaseOrder\components\detail\AInfo.vue
 * @Description: 分租合同-详情-合同详情-甲方信息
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
  toExamine: [Number, String],
})
</script>
<template>
  <TitleBar :top-border="false"><template #title>甲方信息</template></TitleBar>
  <div class="aside-item">
    <div class="title">甲方门店：</div>
    <div class="text">{{ data.firstParty ? data.firstParty : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">甲方代表：</div>
    <div class="text">
      {{ data.forAndOnBehalfOf ? data.forAndOnBehalfOf : '-' }}
    </div>
  </div>
  <div class="aside-item">
    <div class="title">联系电话：</div>
    <div class="text">{{ data.atelephone ? data.atelephone : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">收款账号：</div>
    <div class="text">{{ data.accountNumber ? data.accountNumber : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">收款银行：</div>
    <div class="text">
      {{ data.abankOfDeposit ? data.abankOfDeposit : '-' }}
    </div>
  </div>
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
