<!--
 * @Description:金蝶凭证-配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 19:42:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-23 18:54:25
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/finance/setting/token/types'
import { isLoading as loading } from '@/utils/http'
import { useTokenConfigStore } from '@/views/finance/setting/token/store/tokenConfigStore'
import TabContract from '@/views/finance/setting/token/components/TabContract.vue'

const { init, configState, formState, handleTabChange } = useTokenConfigStore()

onMounted(() => {
  init()
})
</script>

<template>
  <div class="token-config-container" v-if="configState.activeTab">
    <el-tabs
      v-model="configState.activeTab"
      tab-position="left"
      class="token-tabs"
      @tab-change="handleTabChange"
    >
      <el-tab-pane
        v-for="item in configState.businessTypeList || []"
        :label="item.parentBusinessType"
        :name="item.businessTypeCode"
      />
    </el-tabs>
    <div class="content">
      <!-- 合同类 -->
      <TabContract v-if="formState.list?.length > 0" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.token-config-container {
  display: flex;
  .token-tabs > .el-tabs__content {
    padding: 32px;
    color: #6b778c;
    font-size: 32px;
    font-weight: 600;
  }
  .token-tabs {
    min-width: 100px;
    :deep(.el-tabs__header) {
      background: #fff;
    }
    :deep(.el-tabs__nav) {
      width: 100px;
      .el-tabs__item {
        text-align: left;
        .is-active {
          background-color: #ecf5ff;
          font-weight: bold;
        }
      }
      .el-tabs__item.is-active {
        background-color: #ecf5ff;
        font-weight: bold;
      }
    }
  }
  .content {
    width: 100%;
    min-height: calc(100vh - 120px);
    background-color: #fff;
    padding: 10px;
  }
}
</style>
