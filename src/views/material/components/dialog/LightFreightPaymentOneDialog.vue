<!--
 * @Description: 轻辅-运输费付款单-新增 step1
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 14:21:40
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-01 14:27:42
-->
<template>
  <div>
    <el-dialog title="新增" :model-value="visible" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <el-tabs v-model="activeTab" type="border-card">
          <el-tab-pane v-for="item in tabList" :key="item.value" :label="item.label" :name="item.value" />
        </el-tabs>
      </header>

      <section class="content">
        <div class="content-left">
          <div id="table-left">
            <el-table ref="tableLeft" class="hz-house-table" row-key="materialsId" :data="leftData" :max-height="440">
              <el-table-column
                fixed
                type="index"
                :index="indexFormat"
                width="50"
                class-name="vertical-middle"
                label="序号"
                align="center"
              />
              <el-table-column prop="descriptionCode" label="编码" min-width="130" align="center" />
              <el-table-column prop="descriptionName" label="名称" min-width="100" />
              <el-table-column prop="brand" label="品牌" min-width="100" />
              <el-table-column prop="specification" label="规/型" min-width="100" />
              <el-table-column prop="unit" label="单位" min-width="100" />
              <el-table-column prop="receivNum" label="本次收量" min-width="100" align="right" />
              <el-table-column prop="upElevator" label="层价/电梯" min-width="100" align="right">
                <template #default="{ row }">{{ row.upElevator || '-' }}</template>
              </el-table-column>
              <el-table-column prop="upStairs" label="层价/楼梯" min-width="100" align="right">
                <template #default="{ row }">{{ row.upStairs || '-' }}</template>
              </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="content-right">
          <div class="cost-detail">
            <div class="cost-label">选择运费项：</div>
            <div class="cost-detail-box">
              <div class="detail-area">
                <el-tag
                  v-for="tag in currentTags"
                  :key="tag.value"
                  closable
                  :disable-transitions="false"
                  @close="onCloseTag(tag)"
                >
                  {{ tag.label }}
                </el-tag>
              </div>
              <el-button type="default" icon="el-icon-plus" @click="onAdd" />
            </div>
          </div>
        </div>
      </section>
      <template #footer>
        <footer class="plr32">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onNext">确定</el-button>
        </footer>
      </template>
    </el-dialog>

    <!-- 选择运费项 -->
    <SelectCostDialog
      v-if="selectCostDialog"
      :all-list="costTagList"
      :checked="currentTags"
      @determine="onSelectedCost"
      @cancel="selectCostDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import SelectCostDialog from '@/views/material/components/dialog/SelectCostDialog.vue'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage } from '@/utils/message'

import { computed, reactive, watch } from 'vue'

const {
  globalData: { dealId, dealCode, type },
  state: { lightFreightPayment },
  ClearFreightPayment,
  SetFreightPayment,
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

const emit = defineEmits(['next', 'cancel'])

const data = reactive({
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 单据编号
  tabList: [], // 单据编号list
  total: 0,
  responseList: [], // response data
  activeData: {}, // 当前tab页数据
  freightList: [], // 运费项list
  currentTags: [], // 当前选中运费项
  leftData: [],
  dialogType: '',
})

const {
  dialogType,
  visible,
  selectCostDialog,
  activeTab,
  tabList,
  total,
  responseList,
  activeData,
  freightList,
  currentTags,
  leftData,
} = toRefs(data)

const costTagList = computed(() => {
  return data.freightList.map((v) => ({
    label: v.descriptionName,
    value: v.descriptionCode,
  }))
})

watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal && +oldVal !== 0) {
      const activeData = data.responseList.find((v) => v.code === newVal) || {}
      data.leftData = activeData.detailList
      data.freightList = activeData.freightList
      data.activeData = activeData
    }
  }
)

async function onCreated() {
  // 首次新增将store置空，防止store缓存
  if (props.type === 'firstAdd') {
    ClearFreightPayment()
  }
  getList()
}
onCreated()

function getList() {
  const params = {
    dealCode: props.dealCode,
    dealId: props.dealId,
    type: props.dealType,
  }
  api.lightFreightDetailList(params).then((res) => {
    if (res.code === 200) {
      const resData = res.data || []
      data.responseList = resData
      const tabList = resData.map((v) => ({
        label: `${v.code} / ${v.supplierName}`,
        value: v.code,
      }))
      data.tabList = tabList

      // 首次新增
      if (props.type === 'firstAdd') {
        const defaultActiveTab = (tabList[0] || {}).value || ''
        data.activeTab = defaultActiveTab
        const activeData = resData[0] || {}
        data.activeData = activeData
        data.leftData = activeData.detailList
        data.freightList = activeData.freightList || []
      }
    }
  })
}

function onAdd() {
  data.dialogType = 'add'
  data.selectCostDialog = true
}

function onCloseTag(tag) {
  data.currentTags.splice(data.currentTags.indexOf(tag), 1)
}

function onSelectedCost(list = []) {
  data.selectCostDialog = false
  data.currentTags = data.freightList
    .filter((v) => list.includes(v.descriptionCode))
    .map((v) => ({ label: v.descriptionName, value: v.descriptionCode }))
}

function onNext() {
  // 物料-table

  const materialList = data.leftData.filter((v) => v.flagAllowAdd)
  // 供应商以及合计信息

  const baseData = { ...data.activeData }
  // 运费项

  const checkedCostTag = data.currentTags.map((v) => v.value)
  const freightList = data.freightList.filter((v) => checkedCostTag.includes(v.descriptionCode))
  const currentTags = lightFreightPayment['cost'] || []
  freightList.forEach((v) => {
    currentTags.forEach((item) => {
      if (v.descriptionCode === item.descriptionCode) {
        v.amount = item.amount
        v.remarks = item.remarks
      }
    })
  })

  if (materialList.length === 0 && freightList.length === 0) {
    return errorMessage('未选择运费项或者物料!')
  }

  SetFreightPayment({
    key: `material`,
    value: materialList,
  })

  SetFreightPayment({
    key: `baseData`,
    value: baseData,
  })

  SetFreightPayment({
    key: `cost`,
    value: freightList,
  })
  emit('next', { type: 'add' })
}

function indexFormat(index) {
  return index + 1
}

function onCancel() {
  data.visible = false
  ClearFreightPayment()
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
  align-items: flex-start;
  .content-left {
    min-width: 800px;
    margin-right: 10px;
  }
  .content-right {
    position: relative;
    width: 300px;
    .right-tip {
      position: absolute;
      top: -42px;
      left: 0;
      border: 1px solid #ccc;
      width: 100%;
      padding: 13px 10px;
      border-bottom: none;
      font-weight: bold;
    }
    .cost-detail {
      .cost-label {
        padding: 10px 0;
      }
      .cost-detail-box {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        .detail-area {
          border: 1px solid #ccc;
          padding: 8px;
          width: 420px;
          height: 84px;
          overflow: auto;
          margin-right: 6px;
          span {
            margin-right: 6px;
            margin-bottom: 4px;
          }
        }
      }
    }
  }
}

:deep() {
  .el-tabs__item {
    width: 200px !important;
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
  // .hz-house-table th div.cell {
  //   &:first-child {
  //     text-align: center !important;
  //   }
  // }
  // .el-table-column--selection {
  //   text-align: center;
  //   .cell {
  //     &:first-child {
  //       padding-left: 0 !important;
  //     }
  //   }
  // }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
</style>
