<!--
 * @Description: 轻辅人工预算单-新增 step 1
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-27 11:24:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-14 16:07:24
-->
<template>
  <div>
    <el-dialog v-model="visible" title="新增" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <el-tabs v-model="activeTab" type="border-card">
          <el-tab-pane v-for="item in worksList" :key="item.value" :label="item.label" :name="item.value" />
        </el-tabs>
        <CascaderSearch :cascader-list="cascaderList" @checked="onChecked" />
      </header>

      <section class="content">
        <div class="content-left">
          <TableBox :height="440" :toolbar="false" :has-footer="false">
            <template #default>
              <div id="table-left">
                <el-table
                  ref="tableLeft"
                  class="hz-house-table"
                  row-key="materialsId"
                  :data="leftData"
                  :max-height="440"
                  @selection-change="onSelectionChange"
                >
                  <el-table-column type="selection" width="50" reserve-selection />
                  <el-table-column prop="materialsCode" label="编号" min-width="120" />
                  <el-table-column prop="materialsName" label="名称" min-width="100" />
                  <el-table-column prop="unit" label="单位" min-width="100" />
                  <el-table-column prop="price" label="单价" min-width="80" />
                  <el-table-column prop="supplierName" label="供应商" min-width="100" />
                  <el-table-column prop="brand" label="品牌" min-width="100" />
                </el-table>
              </div>
            </template>
          </TableBox>
        </div>
        <div class="content-right">
          <div class="right-tip">已选择({{ (checkedRow || []).length }})</div>
          <TableBox :toolbar="false" :has-footer="false">
            <template #default>
              <div id="table-right" ref="tableRight">
                <el-table class="hz-house-table" :data="checkedRow" :max-height="350">
                  <el-table-column width="60" type="index" label="序号" />
                  <el-table-column prop="materialsCode" label="编码" min-width="120" />
                  <el-table-column prop="materialsName" label="名称" min-width="80" />
                  <el-table-column label="上楼方式" min-width="140">
                    <template #default="scope">
                      <el-radio-group v-model="scope.row.upElevatorOrStairs">
                        <el-radio :label="1">电</el-radio>
                        <el-radio :label="2">楼</el-radio>
                      </el-radio-group>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" min-width="80">
                    <template #default="scope">
                      <el-link type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </template>
          </TableBox>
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
              <el-button type="default" @click="onAdd">+</el-button>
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
import CascaderSearch from '@/views/material/components/common/CascaderSearch.vue'
import SelectCostDialog from '@/views/material/components/dialog/SelectCostDialog.vue'
import * as api from '@/api/renovation'
import { deepClone } from '@hz_org/utils'
import { generateUUID, objArrUnique } from '@/views/material/hooks'
import { isLoading as loading } from '@/utils/http'
import useMaterialStore from '@/views/material/store'
const {
  globalData: { dealId, dealCode, type },
  state: { lightWorkerBudget },
  SetLightWorkerBudget,
  ClearLightWorkerBudget,
  SetLightWorkerBudgetObj,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['next', 'cancel'])

const tableLeft = ref(null)

const data = reactive({
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 工种tab
  worksList: [], // 工种list
  cascaderList: [], // 级联list
  dealCode, // 合同号
  dealType: type, // 合同编码
  search: {
    current: 1,
    size: 10,
    type,
    dealCode,
    dealId,
    pidList: [], // 三级物料id
  },
  checkedList: [], // 左侧表格选中数据集合
  leftData: [],
  checkedRow: [],
  costTagList: [],
  currentTags: [], // 当前选中的运费项
})

const {
  visible,
  selectCostDialog,
  activeTab,
  worksList,
  cascaderList,
  dealType,
  search,
  checkedList,
  leftData,
  checkedRow,
  currentTags,
  costTagList,
} = toRefs(data)

watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal && +oldVal !== 0) {
      const currentCheckedRow = deepClone(data.checkedRow)
      const currentTags = deepClone(data.currentTags)
      console.log(currentTags)
      data.search.current = 1
      data.search.size = 10

      // 手动切换checkbox选择状态
      tableLeft.value.clearSelection()
      getList()

      nextTick(() => {
        const tagList = convertCostTemplate(currentTags as any, oldVal)
        const manList = convertManTemplate(oldVal)

        SetLightWorkerBudget({
          key: `material_${oldVal}`,
          value: currentCheckedRow,
        })
        SetLightWorkerBudget({
          key: `cost_${oldVal}`,
          value: tagList,
        })
        SetLightWorkerBudget({
          key: `man_${oldVal}`,
          value: manList,
        })

        // 设置checkbox 选中状态
        const rows = lightWorkerBudget[`material_${newVal}`] || []
        rows.forEach((v, i) => {
          tableLeft.value.toggleRowSelection(v, true)
        })

        // 回显勾选信息
        data.checkedRow = rows
        data.currentTags = (lightWorkerBudget[`cost_${newVal}`] || []).map((v) => ({
          label: v.materialsName,
          value: v.materialsCode,
        }))
      })
    }
  }
)

async function onCreated() {
  getList()
  getCascaderList() // 获取级联二三级物料数据
  await getSelectEnum() // 获取工种和运费项下拉数据

  // 首次新增将store置空，防止store缓存
  if (props.type === 'firstAdd') {
    SetLightWorkerBudgetObj({})
  }
}
onCreated()

function initMaterial() {
  // 设置checkbox 选中状态
  const rows = lightWorkerBudget[`material_${data.activeTab}`] || []
  const materialsIdRow = rows.map((v) => v.materialsId)
  data.leftData
    .filter((v) => materialsIdRow.includes(v.materialsId))
    .forEach((v) => {
      tableLeft.value.toggleRowSelection(v, true)
    })

  // 回显勾选信息
  data.checkedRow = rows
  data.currentTags = (lightWorkerBudget[`cost_${data.activeTab}`] || []).map((v) => ({
    label: v.materialsName,
    value: v.materialsCode,
  }))
}

async function getSelectEnum() {
  const res = await api.lightSearchCondition({
    dealCode: data.dealCode,
    type: data.dealType,
  })

  if (res.code === 200) {
    if (res.code === 200) {
      const { freightDetailList = [], workDetailList = [] } = res.data || {}
      const worksList = workDetailList.map((v) => ({
        label: v.workName,
        value: v.work,
      }))
      const costTagList = freightDetailList.map((v) => ({
        label: v.materialsName,
        value: v.materialsCode,
      }))
      // 设置当前tab
      if (worksList.length > 0) data.activeTab = (worksList[0] || {}).value
      data.costTagList = costTagList
      data.worksList = worksList
    }
  }
}

function getCascaderList() {
  api.lightCascaderMaterialList().then((res) => {
    if (res.code === 200) {
      const resData = res.data || {}
      data.cascaderList = resData.map((v) => {
        const children = (v.subordinateList || []).map((child) => ({
          label: child.name,
          value: child.id,
        }))
        return {
          label: v.name,
          value: v.id,
          children,
        }
      })
    }
  })
}

function getList() {
  api.lightDetailList(data.search).then((res) => {
    if (res.code === 200) {
      const records = res.data || []
      data.leftData = records.map((v) => ({
        ...v,
        uuid: v.materialsId, // uuid合并单元格作为唯一标识
      }))

      // 从合计页跳转回来
      if (props.type === 'continueAdd') {
        initMaterial()
      }
    }
  })
}

function onChecked(list) {
  data.search = {
    ...data.search,
    current: 1,
    size: 10,
    pidList: list.map((v) => v[1]), // v[1] 取级联数据最后一列
  }
  getList()
}

function onSelectionChange(row) {
  const worksList = data.worksList || []
  const activeTab = data.activeTab
  const worker = worksList.find((v) => v.value === activeTab) || {}

  const current = []
  row.forEach((v) => {
    const el = data.checkedRow.find((e) => e.materialsId === v.materialsId) || {}
    current.push({
      ...v,
      ...el,
      uuid: generateUUID(),
      detailType: 1,
      work: worker.value,
      workName: worker.label,
    })
  })
  data.checkedRow = current
  // const rows = [...data.checkedRow, ...current]
  // data.checkedRow = objArrUnique(rows, 'materialsId')
}

function onSelectedCost(list = []) {
  data.selectCostDialog = false
  data.currentTags = data.costTagList.filter((v) => list.includes(v.value))
}

function onCloseTag(tag) {
  data.currentTags.splice(data.currentTags.indexOf(tag), 1)
}

function convertCostTemplate(arr = [], activeTab) {
  const worksList = data.worksList || []
  const worker = worksList.find((v) => v.value === activeTab) || {}
  const queryData = lightWorkerBudget

  return arr.map((v, i) => {
    const item = (queryData[`cost_${worker.value}`] || [])[i] || {}
    return {
      uuid: item.uuid || generateUUID(), // 唯一标识
      alreadyAmount: item.alreadyAmount || '', // 已提量（提料单使用）
      amount: item.amount || '', // 预算量detail_type==1必填
      brand: item.brand || '', // 物料品牌
      buttonType: item.buttonType || '', // 按钮权限：16-审核通过;32-驳回;64-反审核
      clerkId: item.clerkId || '', // 审核人id
      clerkName: item.clerkName || '', // 审核人name
      companyId: item.companyId || '',
      createBy: item.createBy || '',
      createTime: item.createTime || '',
      detailType: 2, // 1-轻工辅料；2-运费项；3-人工费（3保存在work中）；4-工种合计（反显使用）	integer
      flagDel: item.flagDel || '',
      flagValid: item.flagValid || '',
      id: item.id || '',
      materialsCode: v.value, // 辅材编码/运费项code
      materialsId: item.materialsId || '', // 辅材id
      materialsName: v.label, // 辅材名称/运费项名称
      ord: item.ord || '',
      oughtAmount: item.oughtAmount || '', // 应提数量（detail_type==1必填）
      pid: item.pid || '',
      ppid: item.ppid || '', // 工种明细一级子表id
      price: item.price || '', // 物料单价（detail_type==1必填）
      remark: item.remark || '', // 备注
      specification: item.specification || '', // 物料规格
      subtotal: item.subtotal || '', // 物料金额/运费金额
      supplierName: item.supplierName || '', // 物料供应商名称（反显）
      typename: item.typename || '', // 前端审核人字段（合并审核人使用）
      unit: item.unit || '', // 物料单位
      upAmount: item.upAmount || '', // 上楼数量(up_type==1必填)
      upElevator: item.upElevator || '', // 电梯费用单价(up_elevator_or_stairs==1必填)
      upElevatorOrStairs: item.upElevatorOrStairs || '', // 选择的上楼方式：1-电梯；2-楼梯(up_type==1必填)
      upElevatorType: item.upElevatorType || '', // 工程清单中是否电梯:1-是；0-否(detail_type==1必传)
      upStairs: item.upStairs || '', // 楼梯费用单价(up_elevator_or_stairs==2必填)
      upSubtotal: item.upSubtotal || '', // 上楼金额(up_type==1必填)
      upType: item.upType || '', // 是否存在上楼费:1-是；0-否(detail_type==1必传)
      updateBy: item.updateBy || '',
      updateTime: item.updateTime || '',
      work: activeTab, // 工种code	string
      workName: worker.label, // 工种name(反显)	string
    }
  })
}

function convertManTemplate(activeTab) {
  const worksList = data.worksList || []
  const worker = worksList.find((v) => v.value === activeTab) || {}
  const queryData = lightWorkerBudget
  const item = (queryData[`man_${worker.value}`] || [])[0] || {}

  return [
    {
      uuid: item.uuid || generateUUID(), // 唯一标识
      alreadyAmount: item.alreadyAmount || '', // 已提量（提料单使用）
      amount: item.amount || '', // 预算量detail_type==1必填
      brand: item.brand || '', // 物料品牌
      buttonType: item.buttonType || '', // 按钮权限：16-审核通过;32-驳回;64-反审核
      clerkId: item.clerkId || '', // 审核人id
      clerkName: item.clerkName || '', // 审核人name
      companyId: item.companyId || '',
      createBy: item.createBy || '',
      createTime: item.createTime || '',
      detailType: 3, // 1-轻工辅料；2-运费项；3-人工费（3保存在work中）；4-工种合计（反显使用）	integer
      flagDel: item.flagDel || '',
      flagValid: item.flagValid || '',
      id: item.id || '',
      materialsCode: activeTab, // 辅材编码/运费项code
      materialsId: item.materialsId || '', // 辅材id
      materialsName: item.materialsName || '-', // 辅材名称/运费项名称
      ord: item.ord || '',
      oughtAmount: item.oughtAmount || '', // 应提数量（detail_type==1必填）
      pid: item.pid || '',
      ppid: item.ppid || '', // 工种明细一级子表id
      price: item.price || '', // 物料单价（detail_type==1必填）
      remark: item.remark || '', // 备注
      specification: item.specification || '', // 物料规格
      subtotal: item.subtotal || '', // 物料金额/运费金额
      supplierName: item.supplierName || '', // 物料供应商名称（反显）
      typename: item.typename || '', // 前端审核人字段（合并审核人使用）
      unit: item.unit || '', // 物料单位
      upAmount: item.upAmount || '', // 上楼数量(up_type==1必填)
      upElevator: item.upElevator || '', // 电梯费用单价(up_elevator_or_stairs==1必填)
      upElevatorOrStairs: item.upElevatorOrStairs || '', // 选择的上楼方式：1-电梯；2-楼梯(up_type==1必填)
      upElevatorType: item.upElevatorType || '', // 工程清单中是否电梯:1-是；0-否(detail_type==1必传)
      upStairs: item.upStairs || '', // 楼梯费用单价(up_elevator_or_stairs==2必填)
      upSubtotal: item.upSubtotal || '', // 上楼金额(up_type==1必填)
      upType: item.upType || '', // 是否存在上楼费:1-是；0-否(detail_type==1必传)
      updateBy: item.updateBy || '',
      updateTime: item.updateTime || '',
      work: activeTab, // 工种code	string
      workName: worker.label, // 工种name(反显)	string
    },
  ]
}

function onAdd() {
  data.dialogType = 'add'
  data.dialogData = {}
  data.selectCostDialog = true
}

function onDelete(index, row) {
  // data.checkedRow.splice(index, 1)
  // 手动切换checkbox选择状态
  data.checkedRow.splice(index, 1)
  const findRow = data.leftData.find((v) => v.materialsId === row.materialsId)
  if (findRow) {
    tableLeft.value.toggleRowSelection(findRow, false)
  }
}

function onNext() {
  // 物料
  SetLightWorkerBudget({
    key: `material_${data.activeTab}`,
    value: data.checkedRow,
  })

  // 运费项
  const tagList = convertCostTemplate(data.currentTags, data.activeTab)
  SetLightWorkerBudget({
    key: `cost_${data.activeTab}`,
    value: tagList,
  })

  // 人工费
  const manList = convertManTemplate(data.activeTab)
  SetLightWorkerBudget({
    key: `man_${data.activeTab}`,
    value: manList,
  })
  console.log('lightWorkerBudget:::', lightWorkerBudget)
  emit('next', { type: 'add' })
}

function onCancel() {
  data.visible = false
  ClearLightWorkerBudget()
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
  .content-left {
    min-width: 680px;
    margin-right: 10px;
  }
  .content-right {
    position: relative;
    width: 500px;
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
  .el-table-column--selection .cell {
    text-align: center !important;
    padding-left: 0 !important;
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
:deep() {
  .el-tabs__content {
    min-height: 0 !important;
  }
}
</style>
