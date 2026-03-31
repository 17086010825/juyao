<template>
  <div>
    <section class="container">
      <Bill2>
        <template #header>
          <div class="header-item">单据日期：{{ item.submitTime || '-' }}</div>
          <div class="header-item">单据编号：{{ item.code || '-' }}</div>
          <div class="header-item">合同编号：{{ item.dealCode || '-' }}</div>
          <div class="header-item">工程地址：{{ item.address || '-' }}</div>
        </template>

        <template #content
          ><div ref="tableRef">
            <el-table
              border
              row-key="id"
              :data="item.dobdList"
              :max-height="460"
              :span-method="objectSpanMethod"
              class="hz-house-table hz-summary-table-no-border"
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
              <el-table-column fixed prop="workName" label="工种" min-width="100" class-name="vertical-middle" />
              <el-table-column
                fixed
                prop="detailType"
                label="二级分类"
                min-width="100"
                class-name="no-summary vertical-middle"
              >
                <template #default="scope">
                  {{ dict.detailType[scope.row.detailType] || '-' }}
                </template>
              </el-table-column>
              <el-table-column fixed label="编码" min-width="130" class-name="no-summary">
                <template #default="{ row }">{{ row.materialsCode || '-' }}</template>
              </el-table-column>
              <el-table-column label="名称" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.materialsName || '-' }}</template>
              </el-table-column>
              <el-table-column prop="supplierName" label="供应商" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.supplierName || '-' }}</template>
              </el-table-column>
              <el-table-column label="品牌" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.brand || '-' }}</template>
              </el-table-column>
              <el-table-column label="规/型" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.specification || '-' }}</template>
              </el-table-column>
              <el-table-column label="单位" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.unit || '-' }}</template>
              </el-table-column>
              <el-table-column label="应提量" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ toFixedTwo(row.oughtAmount) }}</template>
              </el-table-column>
              <el-table-column label="预算量" min-width="100" align="right" class-name="no-summary">
                <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
              </el-table-column>
              <el-table-column label="单价" min-width="100" align="right" class-name="no-summary">
                <template #default="{ row }">{{ toFixedTwo(row.price) }}</template>
              </el-table-column>
              <el-table-column label="预算金额" min-width="100" align="right" class-name="no-summary">
                <template #default="{ row }">{{ toFixedTwo(row.subtotal) }}</template>
              </el-table-column>
              <el-table-column prop="remark" label="备注" min-width="100" class-name="no-summary">
                <template #default="{ row }">{{ row.remark || '-' }}</template>
              </el-table-column>
              <el-table-column
                prop="upElevator"
                label="每层价位(电梯)"
                min-width="120"
                align="right"
                class-name="no-summary"
              >
                <template #default="{ row }">{{ toFixedTwo(row.upElevator) }}</template>
              </el-table-column>
              <el-table-column
                prop="upStairs"
                label="每层价位(楼梯)"
                min-width="120"
                align="right"
                class-name="no-summary"
              >
                <template #default="{ row }">{{ toFixedTwo(row.upStairs) }}</template>
              </el-table-column>
              <el-table-column prop="upAmount" label="上楼数量" min-width="100" align="right" class-name="no-summary">
                <template #default="{ row }">{{ row.upAmount || '-' }}</template>
              </el-table-column>
              <el-table-column label="上楼费" min-width="100" align="right" class-name="no-summary">
                <template #default="{ row }">{{ toFixedTwo(row.upSubtotal) }}</template>
              </el-table-column>
              <el-table-column prop="clerkId" label="审核人" min-width="160" class-name="vertical-middle">
                <template #default="{ row }">
                  <template v-if="!row.buttonType">
                    {{ row.clerkName || '-' }}
                  </template>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
        <template #footer>
          <div class="footer-content">
            <div class="footer-item">制单人：{{ item.budgeterName || '-' }}</div>
            <div class="footer-item">工程经理审核：{{ item.projectManagerName || '-' }}</div>
            <div class="footer-item">行政经理审核：{{ item.adminManagerName || '-' }}</div>
          </div>
        </template>
      </Bill2>
    </section>
  </div>
</template>

<script setup lang="ts">
import dict from '@/views/material/hooks/dict'
import { toFixedTwo } from '@/utils/utils'

const props = defineProps({
  item: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const data = reactive({
  pos: '' as any,
  pos2: '' as any,
  pos3: '' as any,
  baseData: {},
  spanArr: [],
  spanArr2: [],
  spanArr3: [],
})

const { baseData, spanArr, spanArr2, spanArr3 } = toRefs(data)

function onCreated() {
  setMergeList(props.item.dobdList)
}
onCreated()

function setMergeList(data1 = []) {
  data.pos = 0
  data.pos2 = 0
  data.pos3 = 0
  data.spanArr = []
  data.spanArr2 = []
  data.spanArr3 = []
  for (let i = 0; i < data1.length; i++) {
    if (i === 0) {
      data.pos = 0
      data.pos2 = 0
      data.pos3 = 0
      data.spanArr.push(1)
      data.spanArr2.push(1)
      data.spanArr3.push(1)
    } else {
      // 判断当前元素与上一个元素是否相同
      if (data1[i].workName === data1[i - 1].workName) {
        data.spanArr[data.pos] += 1
        data.spanArr.push(0)
      } else {
        data.spanArr.push(1)
        data.pos = i
      }

      // 判断当前元素与上一个元素是否相同
      if (data1[i].detailType === data1[i - 1].detailType) {
        data.spanArr2[data.pos2] += 1
        data.spanArr2.push(0)
      } else {
        data.spanArr2.push(1)
        data.pos2 = i
      }

      // 判断当前元素与上一个元素是否相同(审核人)
      if (data1[i].typename === data1[i - 1].typename) {
        data.spanArr3[data.pos3] += 1
        data.spanArr3.push(0)
      } else {
        data.spanArr3.push(1)
        data.pos3 = i
      }
    }
  }
}

function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
  // 合并工种
  if (columnIndex === 0 || columnIndex === 1) {
    const _row = data.spanArr[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }

  // 合并二级分类
  if (columnIndex === 2) {
    const _row = data.spanArr2[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }

  // 合并审核人
  if (column.property === 'clerkId') {
    const _row = data.spanArr3[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }
}

function indexFormat(index) {
  let i = 0
  const formatArr = data.spanArr.map((v) => {
    if (v > 0) i++
    return v > 0 ? i : 0
  })
  return index === props.item.dobdList.length - 1 ? '合计' : formatArr[index]
}
</script>

<style scoped lang="scss">
header {
  padding: 12px 12px;
}
.bar-title-left {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  .reject-info {
    font-size: 12px;
    margin-left: 16px;
  }
}
.operate-bar {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 10px;
}

:deep() {
  .vertical-middle {
    text-align: center;
    vertical-align: middle;
  }
  .hz-house-table th:first-child .cell {
    padding-left: 0px;
  }
  .table-header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 10px;
    .header-item {
      flex: 1;
    }
  }
  .footer-content {
    height: 40px;
    line-height: 40px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 10px;
    .footer-item {
      flex: 1;
    }
  }
  // 合计样式
  .el-table__fixed-footer-wrapper tbody td {
    background-color: rgba(51, 112, 255, 0.08);
    border-top: 1px solid #baccf5;
    .cell {
      font-weight: 600;
      color: #3370ff;
      display: none;
    }
  }
  .el-table__footer-wrapper td {
    background-color: rgba(51, 112, 255, 0.08);
    border-top: 1px solid #baccf5;
    .cell {
      font-weight: 600;
      color: #3370ff;
    }
  }
  // 合计行不展示信息
  .el-table__body-wrapper .el-table__row {
    &:last-child {
      .no-summary .cell {
        display: none;
      }
    }
  }
  .el-table__fixed-body-wrapper .el-table__row {
    &:last-child {
      .no-summary .cell {
        display: none;
      }
    }
  }
}
</style>
