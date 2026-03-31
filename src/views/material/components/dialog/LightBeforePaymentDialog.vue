<!--
 * @Description: 轻辅预付款单-新增操作
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 11:09:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-25 20:49:51
-->
<template>
  <div v-if="delay">
    <el-dialog v-model="visible" title="预付款" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <el-tabs v-if="tabList.length > 0" v-model="activeTab" type="border-card">
          <el-tab-pane v-for="item in tabList" :key="item.key" :label="item.label" :name="item.key" />
        </el-tabs>
      </header>

      <section class="content">
        <Bill2>
          <template #content>
            <div id="table-left">
              <el-table
                ref="tableLeft"
                class="hz-house-table"
                row-key="descriptionCode"
                :data="activeTabList"
                :max-height="440"
              >
                <el-table-column
                  fixed
                  type="index"
                  :index="indexFormat"
                  width="50"
                  class-name="vertical-middle"
                  label="序号"
                  align="center"
                />
                <el-table-column prop="descriptionCode" label="编号" min-width="120" />
                <el-table-column prop="descriptionName" label="名称" min-width="100" />
                <el-table-column prop="unit" label="单位" min-width="80" />
                <el-table-column prop="specification" label="规/型" min-width="80" />
                <el-table-column prop="thisOtherNum" label="本次提料量" min-width="100" align="right" />
                <el-table-column prop="price" label="单价" min-width="80" align="right" />
                <el-table-column prop="amount" label="金额" min-width="80" align="right" />
                <el-table-column prop="remarks" label="备注" min-width="200" align="center">
                  <template #default="scope">
                    <el-input
                      v-model="scope.row.remarks"
                      type="text"
                      placeholder="请输入"
                      maxlength="20"
                      show-word-limit
                    />
                  </template>
                </el-table-column>
              </el-table>
              <div class="summary-wrap">
                <span>合计：</span>
                <span>{{ toFixedTwo(activeData.totalAmount) }}</span>
              </div>
            </div>
          </template>
          <template #footer>
            <div class="footer-content gray">
              <div class="footer-item">供应商编码：{{ activeData.supplierCode || '-' }}</div>
              <div class="footer-item">供应商名称：{{ activeData.supplierName || '-' }}</div>
            </div>
          </template>
        </Bill2>
      </section>
      <template #footer>
        <footer class="plr32">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </footer>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'

import { reactive, watch } from 'vue'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: { mainRefundBudget },
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const data = reactive({
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 收料单tab =>recCode
  allData: [],
  delay: false,
  tabList: [], // 收料单tab
  activeData: {},
  activeTabList: [], // 当前选中tab页数据
  checkedRow: [],
  currentTags: [], // 当前选中的运费项
})
const {
  visible,
  selectCostDialog,
  activeTab,
  allData,
  delay,
  tabList,
  activeData,
  activeTabList,
  checkedRow,
  currentTags,
} = toRefs(data)
watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal) {
      const findData = data.allData.find((v) => `${v.carryCode}/${v.supplierName}` === data.activeTab) || {}
      data.activeData = findData
      // 切换tab时清空备注信息
      data.activeTabList = (findData.decorationOtherMaterials || []).map((v) => ({ ...v, remarks: '' }))
    }
  }
)

async function onCreated() {
  data.delay = false
  getList()
}
onCreated()

async function onSubmit() {
  const res = await api.lightBeforePaymentSave(data.activeData)
  if (res.code === 200) {
    successMessage('操作成功!')
    emit('determine')
  }
}

function getList() {
  // const params = { dealCode: 'SM2021090006', type: 2, dealId: 2 }
  const params = {
    dealCode: props.dealCode,
    type: props.dealType,
    dealId: props.dealId,
  }
  api
    .lightBeforeSuppliersList(params)
    .then((res) => {
      if (res.code === 200) {
        data.allData = res.data || []
        initTabs()
        if ((res.data || []).length) {
          data.delay = true
        } else {
          errorMessage('暂无数据!')
          onCancel()
        }
      } else {
        onCancel()
      }
    })
    .catch(() => {
      onCancel()
    })
}

function initTabs() {
  const queryData = data.allData || []
  const defaultTab = `${(queryData[0] || {}).carryCode}/${(queryData[0] || {}).supplierName}`
  data.activeTab = data.activeTab || defaultTab
  data.tabList = queryData.map((v) => ({
    label: `${v.carryCode}/${v.supplierName}`,
    value: `${v.carryCode}`,
    key: `${v.carryCode}/${v.supplierName}`,
  }))
  const activeData = data.allData.find((v) => v.carryCode === data.activeTab.split('/')[0]) || {}
  data.activeData = activeData
  data.activeTabList = activeData.decorationOtherMaterials
}

function indexFormat(index) {
  return index + 1
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
header {
  margin-bottom: 10px;
}

.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.summary-wrap {
  display: flex;
  justify-content: flex-end;
  padding: 6px;
  padding-right: 20px;
  background: #ecf2ff;
  border: 1px solid #b4caff;
  font-size: 14px;
  color: #3370ff;
  font-weight: bold;
  line-height: 22px;
}

:deep() {
  .table-box {
    box-shadow: none !important;
  }

  .vertical-middle {
    text-align: center;
    vertical-align: middle;
  }

  .el-tabs__item {
    width: 210px !important;
  }

  .el-dialog__header {
    padding: 16px 32px !important;
  }

  .el-dialog__body {
    padding-bottom: 14px !important;
  }

  .content-right .table-box {
    padding-bottom: 0 !important;
  }

  .hz-house-table td {
    padding: 8px 0;
  }

  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
</style>
