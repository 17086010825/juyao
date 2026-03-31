<!--
 * @Author: bowen
 * @Date: 2023-02-06 19:32:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 21:26:19
 * @Description: 办件情况
-->
<script setup lang="ts">
import TradeCardVue from '@/views/trade/components/TradeCard.vue'
import SetModalVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/HandlingStatus/components/SetModal.vue'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()

const modal = reactive({
  visible: false,
  title: '设置办件情况',
  type: '',
})
</script>

<template>
  <TradeCardVue
    title="办件情况"
    type="setting"
    :color-type="true ? 'success' : 'warning'"
    default-btn-text="去设置"
    :perm="[
      infoStore.tradeInfoOverView.dealSecondDetailOverviewHandleVO?.butPcPerm ??
        [],
      PERM.set_handle_condition,
    ]"
    @btn-click="modal.visible = true"
    @icon-click="modal.visible = true"
  >
    <div
      v-if="infoStore.tradeInfoOverView.dealHandleConditionInfo?.length"
      class="jy-flex-row block"
    >
      <div
        v-for="tag in infoStore.tradeInfoOverView.dealHandleConditionInfo?.split(
          ',',
        ) ?? []"
        class="tag"
      >
        {{ tag }}
      </div>
    </div>
  </TradeCardVue>
  <SetModalVue
    :visible="modal.visible"
    :title="modal.title"
    :type="modal.type"
    @close="modal.visible = false"
  />
</template>

<style lang="scss" scoped>
.block {
  padding: 17px 21px;
}
.tag {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  height: 35px;
  background: #eff0f2;
  font-size: 12px;
  font-weight: 400;
  color: #1f2329;
}
</style>
