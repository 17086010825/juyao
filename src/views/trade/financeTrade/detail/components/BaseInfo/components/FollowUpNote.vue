<!--
 * @Author: bowen
 * @Date: 2023-02-03 14:36:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 11:22:08
 * @Description: 跟进记录
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import NewFollowUpModalVue from '@/views/trade/components/NewFollowUpModal.vue'
import BaseFollowBlockVue from '@/views/trade/components/BaseFollowBlock.vue'

import { PERM } from '@/directives/permission/Perm'

import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'

import { useFollowStore } from '@/views/trade/financeTrade/detail/store/useFollowStore'

const infoStore = useInfoStore()
const followStore = useFollowStore()

const modal = reactive({
  visible: false,
})

const handleJumpDetail = () => {
  infoStore.activeTab = 'follow'
}

const handleModalClosed = () => {
  modal.visible = false
  followStore.getFollowInfo()
}

watchEffect(() => {
  if (infoStore.primaryId) {
    followStore.followParams.dealId = infoStore.primaryId
    followStore.getFollowInfo()
  }
})
</script>

<template>
  <TitleBarVue>
    <template #title>跟进记录</template>
    <template #right>
      <div>
        <div class="jy-align-center">
          <span class="jy-align-center">
            <el-button
              v-auth="[followStore.btnPermCodes, PERM.deal_follows_save]"
              type="primary"
              link
              @click="modal.visible = true"
            >
              新增
            </el-button>
          </span>
          <span class="jy-align-center" style="margin-left: 12px">
            <el-button type="primary" link @click="handleJumpDetail">
              查看详情
            </el-button>
          </span>
        </div>
      </div>
    </template>
  </TitleBarVue>
  <div class="area_content">
    <BaseFollowBlockVue :data="followStore.followInfo" />
  </div>
  <NewFollowUpModalVue
    :visible="modal.visible"
    :store-type="infoStore.primaryInfo.dealType"
    @close="handleModalClosed"
  />
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;
  .info_item {
    margin-bottom: 12px;
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;
    .key {
      font-size: 14px;
      font-weight: 400;
      color: #989ea6;
    }
    .value {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;
      margin-left: 14px;
    }
    .link {
      margin-left: 16px;
    }
  }
}
</style>
