<!--
 * @Description: 人工装修管理
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-06 16:03:39
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-10-11 15:14:06
-->

<template>
  <div v-loading="loading">
    <TableBox
      :total="total"
      :size="listQuery.size"
      :current="listQuery.current"
      @current-change="pageChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #addBtn>
            <el-button type="success" @click="onAdd">新增</el-button>
          </template>
          <template #show>
            <QueryItem label="工种类别">
              <el-select v-model="listQuery.work" style="width: 100%">
                <el-option v-for="item in selectEnum.workList" :key="item.code" :value="item.code" :label="item.name">
                  {{ item.name }}
                </el-option>
              </el-select>
            </QueryItem>
            <QueryItem label="搜索类型">
              <MultipleSelect
                ref="multipleSelectRef"
                :form="listQuery"
                :enums="searchEnum"
                @type-change="
                  (data) => {
                    listQuery[data.key] = data.value
                  }
                "
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div id="table-id" ref="tableRef">
          <el-table id="xls-table" :data="tableData" :max-height="maxHeight">
            <el-table-column type="index" label="序号" width="70" />
            <el-table-column prop="code" label="编号" min-width="120" />
            <el-table-column prop="name" label="姓名" min-width="120" show-overflow-tooltip />
            <el-table-column prop="workName" label="工种" min-width="100" />
            <el-table-column prop="phone" label="联系电话" min-width="130" />
            <el-table-column prop="cno" label="身份证号" min-width="180" />
            <el-table-column prop="bondLimit" label="质保金限制(>0)" align="right" min-width="130">
              <template #default="{ row }">
                {{ toFixedTwo(row.bondLimit) }}
              </template>
            </el-table-column>
            <el-table-column prop="bondAlready" align="right" label="已缴纳质保金金额" min-width="140">
              <template #default="{ row }">
                <span style="color: #3370ff; cursor: pointer" @click="showBondAlready(row)">
                  {{ toFixedTwo(row.bondAlready) }}</span
                >
              </template>
            </el-table-column>
            <el-table-column prop="card" label="卡号" min-width="180" />
            <el-table-column prop="bankName" label="所属银行" min-width="180" />
            <el-table-column prop="flagValid" label="状态" min-width="100">
              <template #default="scope">
                <template v-if="isExportCurrentPage">
                  {{ scope.row.flagValid === 1 ? '启用' : '禁用' }}
                </template>
                <template v-else>
                  <!-- 同修改权限 -->
                  <!-- TODO: 权限? v-if="validateAuth(scope.row.buttonType, 256)" -->
                  <el-switch
                    active-color="#13ce66"
                    inactive-color="#FF3838"
                    :width="55"
                    :model-value="scope.row.flagValid === 1"
                    :active-text="scope.row.flagValid === 1 ? '启用' : '禁用'"
                    @change="onChangeEnable(scope.row)"
                  />
                </template>
              </template>
            </el-table-column>
            <el-table-column
              v-if="!isExportCurrentPage"
              prop="code"
              label="操作"
              min-width="200"
              align="right"
              fixed="right"
            >
              <template #default="{ row }">
                <div class="hz-btn-text-box">
                  <!-- TODO:权限? -->
                  <el-link type="primary" @click="onEdit(row, 'edit')">修改</el-link>
                  <el-link v-if="getHexAuth(row.buttonType, 2048)" type="primary" @click="onEdit(row, 1)">期初</el-link>
                  <el-link v-if="getHexAuth(row.buttonType, 4096)" type="primary" @click="onEdit(row, 4)">支出</el-link>
                  <el-link v-if="getHexAuth(row.buttonType, 8192)" type="primary" @click="onEdit(row, 2)">缴纳</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #footerLeft>
        <div class="export-groups">
          <!-- <SingleBtn
            button-type="default"
            table-name="装修-人工"
            :len="9"
            @changeFixed="isExportCurrentPage = !isExportCurrentPage"
          />
          <AllBtn
            file-name="装修-人工"
            button-type="default"
            type="manPowerExport"
            :search="listQuery"
          /> -->
        </div>
      </template>
    </TableBox>
    <!-- 人工 新增&修改 -->
    <ManPowerDialogVue
      v-if="manPowerDialog"
      :type="dialogType"
      :data="dialogData"
      :select-enum="selectEnum"
      @determine=";(manPowerDialog = false), getList()"
      @cancel="manPowerDialog = false"
    />
    <ManPowerEditVue
      v-if="dialog.visible"
      :data="dialog"
      @determine=";(dialog.visible = false), getList()"
      @cancel="dialog.visible = false"
    />
    <el-dialog
      v-if="isShowBondAlready"
      v-model="isShowBondAlready"
      title="查看"
      width="1200"
      :before-close="
        () => {
          isShowBondAlready = false
        }
      "
    >
      <el-table :data="detailTableData" :max-height="500">
        <el-table-column prop="" label="类型" min-width="100">
          <template #default="{ row }">
            <span v-if="row.type === 1">期初</span>
            <span v-if="row.type === 2">现金缴纳</span>
            <span v-if="row.type === 3">工程人工费扣除</span>
            <span v-if="row.type === 4">支出</span>
          </template>
        </el-table-column>
        <el-table-column prop="happenTime" label="时间" min-width="200">
          <template #default="{ row }">
            {{ moment(row.happenTime, 'YYYYMMDDHHmmss').format('YYYY-MM-DD HH:mm:ss') }}
          </template>
        </el-table-column>
        <el-table-column prop="operatorUserName" label="操作人" min-width="100" />
        <el-table-column prop="happenAmount" label="发生金额" min-width="100" />
        <el-table-column prop="surplusAmount" label="剩余金额" min-width="100" />
        <el-table-column prop="remark" label="备注" min-width="100" />
      </el-table>
      <template #footer>
        <el-button type="primary" @click="isShowBondAlready = false">确 定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'

import moment from 'moment'
import { toFixedTwo } from '@/utils/utils'

import MultipleSelect from './dialog/MultipleSelect.vue'
import { usePerMaterialAdmin } from './hooks/usePerMaterialAdmin'
import ManPowerDialogVue from './dialog/ManPowerDialog.vue'
import ManPowerEditVue from './dialog/ManPowerEdit.vue'
const multipleSelectRef = ref()
const onReset = () => {
  reset()
  multipleSelectRef.value?.clear()
}

const {
  state,

  initSelectEnum,
  showBondAlready,
  getList,
  onChangeEnable,
  onAdd,
  onEdit,
  onSearch,
  sizeChange,
  onReset: reset,
  pageChange,
  validateAuth,
} = usePerMaterialAdmin()

const {
  isShowBondAlready,
  getHexAuth,
  dialog,
  isExportCurrentPage,
  listQuery,
  total,
  tableData,
  detailTableData,
  searchEnum,
  selectEnum,
  manPowerDialog,
  dialogType,
  dialogData,
} = toRefs(state)

onMounted(() => {
  initSelectEnum()
  getList()
})
</script>

<style lang="scss" scoped>
.export-groups {
  display: flex;
}
:deep() {
  .el-form-item {
    &.last {
      grid-column-start: span 2;
    }
    .el-input {
      width: 100%;
    }
  }
  .el-switch__label * {
    font-size: 12px !important;
  }
  .el-switch__label.is-active {
    margin-left: 0;
    position: relative;
    left: -46px;
    color: #fff;
  }
  .el-switch__label--right {
    margin-left: 0;
    position: relative;
    left: -33px;
    color: #fff;
    height: 22px;
  }
  .export-groups .el-button {
    border-left: none;
    border-top: none;
    border-bottom: none;
    margin-left: 0;
    &:hover {
      border-right-color: #ccc !important;
      color: #3370ff !important;
    }
  }
  .table-box {
    .footer {
      padding-right: 20px;
      line-height: 24px;
    }
  }
}

.hz-btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    border-right: 1px solid #c0c4cc;
    line-height: 12px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
