<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 08:07:45
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-23 08:14:21
 * @FilePath: \juyao-platform\src\views\rent\shopRent\components\detail\AInfo.vue
 * @Description: 租赁合同-详情-合同详情-甲方信息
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
    <div class="title">甲方姓名：</div>
    <div class="text">{{ data.firstParty ? data.firstParty : '-' }}</div>
  </div>
  <div class="aside-item">
    <div class="title">身份证号：</div>
    <div class="text">
      {{ data.firstPartyIdCard ? data.firstPartyIdCard : '-' }}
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
    <div class="title">开户行：</div>
    <div class="text">{{ data.bankOfDeposit ? data.bankOfDeposit : '-' }}</div>
  </div>
</template>
<style lang="scss" scoped>
@import '../../style/index.scss';
</style>
