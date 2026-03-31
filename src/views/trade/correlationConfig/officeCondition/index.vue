<!--
 * @Description: 办件情况
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 13:52:11
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import Edit from './components/Edit/index.vue'
import { usePage } from './hook/usePage'
import { PERM } from '@/directives/permission/Perm'
import BillsConfig from '@/views/trade/correlationConfig/officeCondition/components/billsConfig/BillsConfig.vue'
import {
  getDealConfigHandlerConditionConfig,
  setDealConfigHandlerConditionConfig,
} from '@/api/trade'
import { successMessage } from '@/utils/message'
const { openDialog, closeDialog, dialog } = useDialog()
const { onSearch, dataList, onEnable, onDisable } = usePage()
const secondIsOpen = ref(false)
const financeIsOpen = ref(false)
function openAdd() {
  openDialog('new')
}
function openEdit(row) {
  openDialog('edit', row)
}
function closeAdd() {
  closeDialog('new')
}
function closeEdit() {
  closeDialog('edit')
}
function addComplete() {
  onSearch()
  closeAdd()
}
function editComplete() {
  onSearch()
  closeEdit()
}
function openConfig(row) {
  openDialog('config', row)
}
function closeConfig() {
  closeDialog('config')
}
function configComplete() {
  closeConfig()
  onSearch()
}
const value2 = ref()

async function init() {
  onSearch()
  const res = await getDealConfigHandlerConditionConfig()
  secondIsOpen.value = res.data.secondIsOpen
  financeIsOpen.value = res.data.financeIsOpen
}
async function openChange() {
  await setDealConfigHandlerConditionConfig({
    financeIsOpen: financeIsOpen.value,
    secondIsOpen: secondIsOpen.value,
  })
  successMessage('操作成功')
}
init()
</script>
<template>
  <div class="box">
    <header class="header">
      <div>办件情况配置</div>
      <el-button type="" @click="openAdd">添加办件情况</el-button>
    </header>
    <div class="banner">
      <div class="banner-left">
        <header class="banner-left-header">是否开启此功能</header>
        <div>
          二手交易
          <el-switch
            v-model="secondIsOpen"
            class="ml-2"
            style="--el-switch-on-color: #13ce66"
            @change="openChange()"
          />
        </div>
        <div>
          金融交易
          <el-switch
            v-model="financeIsOpen"
            class="ml-2"
            style="--el-switch-on-color: #13ce66"
            @change="openChange()"
          />
        </div>
      </div>
      <div class="banner-right">
        <div class="banner-right-title">功能亮点：</div>
        <div class="banner-right-desc">
          办件工作人员可快速查询出与自己相关的交易；
          交易创建人可以更快捷的创建相应的单据。
        </div>
        <div class="banner-right-title">注意事项：</div>
        <div class="banner-right-desc">
          开启此功能后，交易创建人需要先设置办件情况才能设置分成以及录入单据等后续工作。
        </div>
        <div class="banner-right-title">使用说明：</div>
        <div class="banner-right-desc">
          Step1：添加办件情况的选项，并且配置对应可生成的单据及金额；
        </div>
        <div class="banner-right-desc">
          Step2：创建交易时经纪人设置本单需要办件的情况；并且选择生成相应单据；
        </div>
        <div class="banner-right-desc">
          Step3：办件人员通过筛选办件情况找到相应交易。
        </div>
      </div>
    </div>
    <el-table :data="dataList">
      <el-table-column label="排序" prop="sort" />
      <el-table-column label="办件名称" prop="handlerName" />
      <el-table-column label="交易类型" prop="dealTypeName" />
      <el-table-column label="状态" prop="status">
        <template #default="{ row }">
          <DotStatus
            :options="{ 0: 'fail', 1: 'complete' }"
            :status="row.status"
          >
            {{ row.status ? '启用' : '禁用' }}
          </DotStatus>
        </template>
      </el-table-column>
      <el-table-column label="操作人" prop="updateByName" />
      <el-table-column label="操作时间" prop="handleTime" />
      <el-table-column label="操作" fixed="right" width="280px">
        <template #default="{ row }">
          <el-button
            link
            type="primary"
            v-auth="[row.butPcPerm, PERM.edit]"
            @click="openConfig(row)"
            >配置可生成的单据</el-button
          >
          <el-button
            link
            type="primary"
            @click="openEdit(row)"
            v-auth="[row.butPcPerm, PERM.edit]"
            >编辑</el-button
          >
          <el-button
            link
            type="success"
            @click="onEnable(row)"
            v-auth="[row.butPcPerm, PERM.enable]"
            >启用</el-button
          >
          <el-button
            link
            type="danger"
            @click="onDisable(row)"
            v-auth="[row.butPcPerm, PERM.disable]"
            >禁用</el-button
          >
        </template>
      </el-table-column>
    </el-table>
    <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
    <Edit
      v-if="dialog['edit']"
      dialog-type="edit"
      :row="dialog['row']"
      @close="closeEdit"
      @complete="editComplete"
    />
    <!--    配置单据-->
    <BillsConfig
      v-if="dialog['config']"
      :row="dialog['row']"
      :nodes="dialog['row']?.nodes"
      @close="closeConfig"
      @complete="configComplete"
    />
  </div>
</template>

<style scoped lang="scss">
.box {
  padding: 20px;
  background-color: #fff;
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;
    padding-left: 20px;
  }
  .banner {
    background-color: rgb(247, 247, 247);
    margin-top: 10px;
    display: flex;
    padding: 40px 0;
    .banner-left {
      min-width: 400px;
      padding: 60px 0 0 70px;
      .banner-left-header {
        color: rgba(16, 16, 16, 1);
        font-size: 18px;
        font-family: SourceHanSansSC-bold;
        font-weight: 700;
        margin-bottom: 10px;
      }
    }
    .banner-right {
      display: flex;
      flex-direction: column;
      gap: 10px;
      .banner-right-title {
        color: #101010;
        font-weight: 600;
      }
      .banner-right-desc {
      }
    }
  }
}
</style>
