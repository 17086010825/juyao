<!--
 * @Description: 装修 菜单页
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-14 16:51:32
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-14 16:51:32
-->
<template>
  <div ref="ref" class="box">
    <el-tabs v-model="activeName" type="border-card" @tab-click="handleClick">
      <!--  前置功能 -->
      <el-tab-pane name="preFunction">
        <template #label>
          <el-dropdown @command="(command) => handleCommand(command, 'preFunction')">
            <span class="custom-tabs-label">
              {{ preFunction.activeName }}<i class="el-icon-arrow-down el-icon--right" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="item in preFunction.list" :key="item.code" :command="item.code"
                  >{{ item.name }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <main v-if="activeName === 'preFunction'">
          <worksList v-if="componentId === 'worksList'" />
          <blueprint v-if="componentId === 'blueprint'" />
          <engineeringConfig v-if="componentId === 'engineeringConfig'" />
          <personalList v-if="componentId === 'personalList'" />
        </main>
      </el-tab-pane>
      <!--    主材  -->
      <el-tab-pane label="主材" name="mainMaterial">
        <template #label>
          <el-dropdown @command="(command) => handleCommand(command, 'mainMaterial')">
            <span class="el-dropdown-link">
              {{ mainMaterial.activeName }}<i class="el-icon-arrow-down el-icon--right" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="item in mainMaterial.list" :key="item.code" :command="item.code"
                  >{{ item.name }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <main v-if="activeName === 'mainMaterial'">
          <mainMaterialBudget v-if="componentId === 'mainMaterialBudget'" />
          <mainMaterialPickingList v-if="componentId === 'mainMaterialPickingList'" />
          <mainMaterialAdvance v-if="componentId === 'mainMaterialAdvance'" />
          <mainAcceptanceCheck v-if="componentId === 'mainAcceptanceCheck'" />
          <mainMaterialClosing v-if="componentId === 'mainMaterialClosing'" />
          <mainMaterialPayment v-if="componentId === 'mainMaterialPayment'" />
          <MainMaterialRefund v-if="componentId === 'MainMaterialRefund'" />
          <mainMaterialReturnReceipt v-if="componentId === 'mainMaterialReturnReceipt'" />
        </main>
      </el-tab-pane>
      <!--    轻辅  -->
      <el-tab-pane label="轻辅" name="light">
        <template #label>
          <el-dropdown @command="(command) => handleCommand(command, 'light')">
            <span class="el-dropdown-link">
              {{ light.activeName }}<i class="el-icon-arrow-down el-icon--right" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="item in light.list" :key="item.code" :command="item.code"
                  >{{ item.name }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <main v-if="activeName === 'light'">
          <workerLightBudget v-if="componentId === 'workerLightBudget'" />
          <lightMaterialWithdrawal v-if="componentId === 'lightMaterialWithdrawal'" />
          <LightBeforePayment v-if="componentId === 'LightBeforePayment'" />
          <LightReceiptPayment v-if="componentId === 'LightReceiptPayment'" />
          <LightFreightPayment v-if="componentId === 'LightFreightPayment'" />
          <LightBalance v-if="componentId === 'lightBalance'" />
          <lightPayment v-if="componentId === 'lightPayment'" />
          <LightMaterialRefund v-if="componentId === 'LightMaterialRefund'" />
          <lightReturnReceipt v-if="componentId === 'lightReturnReceipt'" />
          <lightAcceptanceCheck v-if="componentId === 'lightAcceptanceCheck'" />
        </main>
      </el-tab-pane>
      <!-- 调拨单 -->
      <el-tab-pane label="调拨单" name="transfer">
        <TransferMaterial v-if="activeName === 'transfer'" />
      </el-tab-pane>
      <el-tab-pane label="工程预算决算差异表" name="budgetDifferenceOfActualBudget">
        <main v-if="activeName === 'budgetDifferenceOfActualBudget'">
          <budgetDifferenceOfActualBudget />
        </main>
      </el-tab-pane>
      <!--   人工   -->
      <el-tab-pane label="人工" name="worker">
        <template #label>
          <el-dropdown @command="(command) => handleCommand(command, 'worker')">
            <span class="el-dropdown-link">
              {{ worker.activeName }}<i class="el-icon-arrow-down el-icon--right" />
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item v-for="item in worker.list" :key="item.code" :command="item.code"
                  >{{ item.name }}
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>
        <main v-if="activeName === 'worker'">
          <workerPayment v-if="componentId === 'workerPayment'" />
          <useWorker v-if="componentId === 'useWorker'" />
        </main>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script setup lang="ts">
/**
 * 前置功能
 */
// 工程清单
import worksList from '@/views/material/preFunction/worksList/index.vue'
import personalList from '@/views/material/preFunction/personalList/index.vue' // 人员清单
import blueprint from '@/views/material/preFunction/blueprint/index.vue' // 设计图
import engineeringConfig from '@/views/material/preFunction/engineeringConfig/index.vue' // 工程工种人工配置
/**
 * 主材
 */
import mainMaterialBudget from '@/views/material/main/mainMaterialBudget/index.vue' // 主材预算单
import mainMaterialPickingList from '@/views/material/main/mainMaterialPickingList/index.vue' // 主材提料单
import mainAcceptanceCheck from '@/views/material/main/mainReceiptMaterialCheck/index.vue' // 主材收料单
import mainMaterialAdvance from '@/views/material/main/mainMaterialAdvance/index.vue' // 主材预付款单
import mainMaterialClosing from '@/views/material/main/mainMaterialClosing/index.vue' // 主材结算单
import mainMaterialPayment from '@/views/material/main/mainMaterialPayment/index.vue' // 主材物料付款单
import MainMaterialRefund from '@/views/material/main/MainMaterialRefund/index.vue' // 主材退料单
import mainMaterialReturnReceipt from '@/views/material/main/mainMaterialReturnReceipt/index.vue' // 主材退料收款单

/**
 * 轻辅
 */
import workerLightBudget from '@/views/material/light/workerLightBudget/index.vue' // 轻辅人工预算单
import LightBeforePayment from '@/views/material/light/LightBeforePayment/index.vue' // 轻辅预付款单
import LightReceiptPayment from '@/views/material/light/LightReceiptPayment/index.vue' // 轻辅收料单
import LightFreightPayment from '@/views/material/light/LightFreightPayment/index.vue' // 运输费付款单
import lightMaterialWithdrawal from '@/views/material/light/lightMaterialWithdrawal/index.vue' // 轻辅提料单
import LightBalance from '@/views/material/light/lightBalance/index.vue' // 轻辅结算单
import LightMaterialRefund from '@/views/material/light/LightMaterialRefund/index.vue' // 轻辅退料单
import lightReturnReceipt from '@/views/material/light/lightReturnReceipt/index.vue' // 轻辅退料收款单
import lightPayment from '@/views/material/light/lightPayment/index.vue' // 轻辅物料付款单
import lightAcceptanceCheck from '@/views/material/light/lightAcceptanceCheck/index.vue' // 验收单

// 调拨单
import TransferMaterial from '@/views/material/transfer/TransferMaterial.vue'

/**
 * 人工
 */
import useWorker from '@/views/material/worker/useWorker.vue' // 用工单
import workerPayment from '@/views/material/worker/workerPayment.vue' // 人工费付款单

/**
 * 其它
 */
import budgetDifferenceOfActualBudget from '@/views/material/other/budgetDifferenceOfActualBudget.vue' // 预算决算差异

const componentId = shallowRef('worksList')
const activeName = shallowRef('preFunction') // tab绑定
const menuList = reactive({
  preFunction: {
    activeName: '前置功能', // tab下级菜单绑定
    list: [
      { code: 'worksList', name: '工程清单' },
      { code: 'blueprint', name: '设计图' },
      { code: 'engineeringConfig', name: '工程工种人工配置' },
      { code: 'personalList', name: '人员清单' },
    ],
  },
  mainMaterial: {
    activeName: '主材', // tab下级菜单绑定
    list: [
      { code: 'mainMaterialBudget', name: '主材预算单' },
      { code: 'mainMaterialPickingList', name: '主材提料单' },
      { code: 'mainMaterialAdvance', name: '主材预付款单' },
      { code: 'mainAcceptanceCheck', name: '主材收料单' },
      { code: 'mainMaterialClosing', name: '主材结算单' },
      { code: 'mainMaterialPayment', name: '主材物料付款单' },
      { code: 'MainMaterialRefund', name: '主材退料单' },
      { code: 'mainMaterialReturnReceipt', name: '主材退料收款单' },
    ],
  },
  light: {
    activeName: '轻辅', // tab下级菜单绑定
    list: [
      { code: 'workerLightBudget', name: '轻辅人工预算单' },
      { code: 'lightMaterialWithdrawal', name: '轻辅提料单' },
      { code: 'LightBeforePayment', name: '轻辅预付款单' },
      { code: 'LightReceiptPayment', name: '轻辅收料单' },
      { code: 'LightFreightPayment', name: '运输费付款单' },
      { code: 'lightBalance', name: '轻辅结算单' },
      { code: 'lightPayment', name: '轻辅物料付款单' },
      { code: 'LightMaterialRefund', name: '轻辅退料单' },
      { code: 'lightReturnReceipt', name: '轻辅退料收款单' },
      { code: 'lightAcceptanceCheck', name: '验收单' },
    ],
  },
  worker: {
    activeName: '人工', // tab下级菜单绑定
    list: [
      { code: 'workerPayment', name: '人工费付款单' },
      { code: 'useWorker', name: '用工单' },
    ],
  },
})
const { preFunction, mainMaterial, worker, light } = reactive(menuList)

// 切换选项卡
const handleClick = function (tab, event) {
  if (tab.paneName === 'transfer') {
    componentId.value = 'TransferMateriallist'
  } else if (tab.paneName === 'budgetDifferenceOfActualBudget') {
    componentId.value = 'budgetDifferenceOfActualBudget'
  } else {
    activeName.value = tab.paneName
    menuList[tab.paneName].activeName = menuList[tab.paneName].list[0].name
    componentId.value = menuList[tab.paneName].list[0].code
  }
}
// 前置功能列表切换
const handleCommand = (command, type) => {
  // 将菜单先切回对应tab
  componentId.value = command
  activeName.value = type
  // 切到对应页面
  menuList[type].activeName = menuList[type].list.find((e) => e.code === command).name
}
</script>

<style lang="scss" scoped>
.box {
  :deep(.el-tabs__content) {
    min-height: calc(100vh - 200px);
  }
  background-color: #fff;
}

:deep(.demo-tabs > .el-tabs__content) {
  padding: 32px;
  color: #6b778c;
  font-size: 32px;
  font-weight: 600;
}
:deep(.demo-tabs .custom-tabs-label .el-icon) {
  vertical-align: middle;
}
:deep(.el-dropdown) {
  color: #909399;
  padding-top: 14px !important;
}
:deep(.is-active .el-dropdown) {
  color: #409eff;
}
</style>
