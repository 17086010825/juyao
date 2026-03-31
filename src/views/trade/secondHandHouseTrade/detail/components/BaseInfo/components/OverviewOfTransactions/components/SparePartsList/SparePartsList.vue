<!--
 * @Author: bowen
 * @Date: 2023-02-06 18:48:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:32:46
 * @Description: 买卖双方备件清单
-->
<script setup lang="ts">
import TradeCardVue from '@/views/trade/components/TradeCard.vue'
import ListModalVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/SparePartsList/components/ListModal.vue'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

import settingNoContentIcon from '@/assets/setting_no_content.png'
import ProgressSuccessIcon from '@/assets/progress_success.png'
import { PERM } from '@/directives/permission/Perm'

const infoStore = useInfoStore()

const ListModal = reactive({
  visible: false,
  title: '买卖双方备件清单',
  type: '',
})
const handleShow = (type: 'edit' | 'preview') => {
  ListModal.title = '买卖双方备件清单'
  ListModal.type = type
  ListModal.visible = true
}
</script>

<template>
  <TradeCardVue
    title="买卖双方备件清单"
    has-right
    type="setting"
    :color-type="
      infoStore.tradeInfoOverView.dealSecondSparePartInfo === '已设置'
        ? 'success'
        : 'warning'
    "
    :perm="['noPerm']"
    @icon-click="handleShow('edit')"
    @right-click="handleShow('preview')"
  >
    <template #right> 查看详情</template>
    <div
      v-if="infoStore.tradeInfoOverView.dealSecondSparePartInfo === '已设置'"
      class="jy-flex-col jy-align-center jy-justify-center"
      style="min-height: inherit"
    >
      <img :src="ProgressSuccessIcon" class="no_content" />
      <div style="margin-top: 12px">设置已完成</div>
    </div>
    <div v-else class="jy-flex-col jy-align-center">
      <img :src="settingNoContentIcon" class="no_content" />
      <el-button
        v-auth="['noPerm']"
        type="primary"
        plain
        round
        class="btn"
        @click="handleShow('edit')"
      >
        去设置
      </el-button>
    </div>
  </TradeCardVue>
  <ListModalVue
    :visible="ListModal.visible"
    :title="ListModal.title"
    :type="ListModal.type"
    @close="ListModal.visible = false"
  />
</template>

<style lang="scss" scoped>
.btn {
  width: 120px;
  margin-bottom: 16px;
}
:deep(.el-button.is-round) {
  border-radius: var(--el-border-radius-round);
}
</style>
