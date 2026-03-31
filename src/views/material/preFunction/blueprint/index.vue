<!--
 * @Description: 装修--设计图
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-16
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-16
-->

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { useMaterialBluePrint } from '.'
import { getHexAuth } from '@/utils/material/utils'
import useMaterialStore from '@/views/material/store'
import cad from '@/assets/cad.png'
import { getBluePrintMap } from '@/views/material/hooks/index'
import BluePrintAddDialog from '@/views/material/components/dialog/BluePrintAddDialog.vue'

const globalData = useMaterialStore().globalData
const { type, dealCode, dealId } = globalData
const {
  dialog,
  changeType,
  maxHeight,
  addType,
  administrationList,
  dbList,

  onClose,
  onCommit,
  onSubmit,
  onAdd,
  onUpdate,
  onCheck,
  onDelete,
  downloadFile,
  dialogChange,
  getData,
} = useMaterialBluePrint(globalData)
getData()
</script>
<template>
  <div>
    <header class="page-header">
      <TitleBar>
        <template #title>设计图源文件</template>
        <template #right>
          <el-button v-if="addType" type="success" @click="onAdd">新 增</el-button>
          <el-button v-if="changeType" type="success" @click="onAdd">变 更</el-button>
        </template>
      </TitleBar>
    </header>
    <div v-for="ele in dbList.length ? dbList : [{ dbdList: [] }]" :key="ele.id" class="bill">
      <div class="weight-line" />
      <div class="line" />
      <main class="content">
        <div class="btn">
          <div class="status-wrap">
            <StatusBar
              v-if="getBluePrintMap(ele.auditCondition).data.name"
              :status="ele.auditCondition"
              :options="getBluePrintMap(ele.auditCondition).options"
            >
              {{ getBluePrintMap(ele.auditCondition).data.name }}
            </StatusBar>
          </div>
          <el-button v-if="getHexAuth(ele.buttonType, 2)" type="primary" @click="onSubmit(ele)">提 交</el-button>
          <el-button v-if="getHexAuth(ele.buttonType, 16)" type="primary" @click="onCheck(ele, 1)">审 核</el-button>
          <el-button v-if="getHexAuth(ele.buttonType, 32)" type="warning" @click="onCheck(ele, 2)">驳 回</el-button>
          <el-button v-if="getHexAuth(ele.buttonType, 64)" type="warning" @click="onCheck(ele, 3)">反审核</el-button>
          <el-button v-if="getHexAuth(ele.buttonType, 256)" type="primary" plain @click="onUpdate(ele)">修改</el-button>
          <el-button v-if="getHexAuth(ele.buttonType, 4)" type="danger" plain @click="onDelete(ele)"
            >整单作废</el-button
          >
        </div>
        <div class="list">
          <div v-for="item in ele.dbdList" :key="item.id" class="item">
            <el-image
              style="border: 1px solid #efefef; height: 130px; width: 188px"
              :src="item.type === 1 ? item.urlContent : item.type === 2 ? cad : ''"
              fit="contain"
              :preview-src-list="item.type === 2 ? [] : ele.dbdList.map((e) => e.urlContent).slice(1)"
              @click="downloadFile(item)"
            />
          </div>
        </div>
      </main>
      <div class="line" />
      <div class="flex" style="margin-bottom: 30px; border-bottom: 1px solid #efefef">
        <div>制单人: {{ ele.stylistName || '-' }}</div>
        <div>店长审核: {{ ele.shopManagerName || '-' }}</div>
        <div>限时闪卖总监审核: {{ ele.limitFlashName || '-' }}</div>
        <div>行政经理审核: {{ ele.auditName || '-' }}</div>
      </div>
    </div>
    <BluePrintAddDialog
      v-if="dialog.visible"
      :type="type"
      :administration-list="administrationList"
      :data="dialog"
      @close="onClose"
      @commit="onCommit"
    />
  </div>
</template>

<style lang="scss" scoped>
.page-header {
  padding-top: 20px;
}
.content {
  padding: 20px;
  min-height: 340px;
  max-height: 600px;
  .btn {
    padding-bottom: 10px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    .status-wrap {
      width: 100%;
      display: flex;
      align-items: center;
    }
  }
  .list {
    display: flex;
    grid-gap: 20px;
  }
}
</style>
