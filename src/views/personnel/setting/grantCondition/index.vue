<!--
 * @Description: 业绩工资发放条件
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-26 19:58:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-29 19:28:41
-->
<script setup lang="ts">
import TabSecond from '@/views/personnel/setting/grantCondition/components/TabSecond.vue'
import TabNew from '@/views/personnel/setting/grantCondition/components/TabNew.vue'
import TabRent from '@/views/personnel/setting/grantCondition/components/TabRent.vue'
import TabFinancial from '@/views/personnel/setting/grantCondition/components/TabFinancial.vue'
import TabOther from '@/views/personnel/setting/grantCondition/components/TabOther.vue'

const activeTab = ref('TabSecond')
</script>

<template>
  <div class="grant-condition-box">
    <el-tabs v-model="activeTab" tab-position="left" class="grant-tabs">
      <el-tab-pane label="二手房交易" name="TabSecond" />
      <el-tab-pane label="新房交易" name="TabNew" />
      <el-tab-pane label="租赁交易" name="TabRent" />
      <el-tab-pane label="金融交易" name="TabFinancial" />
      <el-tab-pane label="非房产交易" name="TabOther" />
    </el-tabs>
    <div class="content">
      <!-- 二手交易 -->
      <TabSecond v-if="activeTab === 'TabSecond'" />
      <!-- 新房交易 -->
      <TabNew v-if="activeTab === 'TabNew'" />
      <!-- 租赁交易 -->
      <TabRent v-if="activeTab === 'TabRent'" />
      <!-- 金融交易 -->
      <TabFinancial v-if="activeTab === 'TabFinancial'" />
      <!-- 非房产交易 -->
      <TabOther v-if="activeTab === 'TabOther'" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.grant-condition-box {
  display: flex;

  .grant-tabs > .el-tabs__content {
    padding: 32px;
    color: #6b778c;
    font-size: 32px;
    font-weight: 600;
  }
  .grant-tabs {
    min-width: 210px;
    :deep(.el-tabs__header) {
      background: #fff;
    }
    :deep(.el-tabs__nav) {
      width: 200px;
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
  }
}
</style>
