<template>
  <div>
    <!-- 新增弹窗 -->
    <el-dialog v-model="visible" title="新增" class="dialog" width="1200px" :before-close="closeDialog">
      <div class="dialog_wrapper">
        <main class="main">
          <Cascade @search="getList" @areaChange="areaChange" @reset="resetFun" />
          <div class="main_table">
            <el-table
              ref="tableRef"
              :height="340"
              :data="tableData"
              :border="true"
              row-key="materialCode"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" width="52" />
              <el-table-column label="序号" type="index" width="70" />
              <el-table-column label="编码" prop="materialsCode" min-width="130" />
              <el-table-column label="名称" prop="name" min-width="120" />
              <el-table-column label="供应商" prop="supplierName" min-width="120" />
              <el-table-column label="品牌" prop="brand" min-width="80" show-overflow-tooltip />
              <el-table-column label="单位" prop="unit" min-width="80" show-overflow-tooltip />
              <el-table-column label="规/型" prop="specification" min-width="90" />
              <el-table-column label="单价" prop="price" min-width="90" />
            </el-table>
            <div class="main_paging">
              <el-pagination
                :current-page="listQuery.current"
                :page-size="listQuery.size"
                :total="total"
                @current-change="pageChange"
                @size-change="sizeChange"
              />
            </div>
          </div>
        </main>
        <aside class="aside">
          <header class="aside_header">已选择 ({{ filterTableData.length }})</header>
          <main class="aside-main">
            <div class="aside-item header">
              <div class="aside-item-code">编码</div>
              <div class="aside-item-name">名称</div>
              <div class="aside-item-delete">操作</div>
            </div>
            <div v-for="item in filterTableData" :key="item.code" class="aside-item">
              <div class="aside-item-code">{{ item.materialsCode }}</div>
              <div class="aside-item-name">{{ item.name }}</div>
              <div class="aside-item-delete">
                <el-link type="primary" @click="delChoose(item)">删除</el-link>
              </div>
            </div>
          </main>
          <div class="aside_list" />
        </aside>
      </div>
      <footer class="dialog-footer">
        <el-button @click="closeDialog">取 消</el-button>
        <el-button type="primary" @click="commit">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { deepClone } from '@hz_org/utils'
import Cascade from '../common/Cascade.vue'
import { mainBudgetingGetDetailList } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'

const {
  globalData: { type, dealCode, dealId },
  state: storeState,
  SET_MAIN_BUDGET_DATA,
} = useMaterialStore()

const storeData = storeState.mainBudget_Data
const emits = defineEmits(['dialogChange'])
const enums: any = inject('enums')
const props = defineProps({
  dialog: {
    type: Object,
    default() {
      return {}
    },
  },
})

const visible = ref(props.dialog.visible)
watch(
  () => props.dialog.visible,
  (val) => {
    visible.value = val
  }
)
const state = reactive({
  initTableData: [],
  tableData: [],
  areaValue: '',
  arealist: [] as any[],
  listQuery: {
    current: 1,
    size: 10,
    pidList: [],
  } as any,
  filterTableData: [], // 右侧
  total: 0,
  chooseList: [], // 当前页已选择的列表
})
const { initTableData, tableData, areaValue, arealist, listQuery, filterTableData, total, chooseList } = toRefs(state)
const tableRef = ref()
/**
 * @desc 获取四级列表
 */
const getList = (pidList = state.listQuery.pidList || []) => {
  const rows = state.filterTableData || []

  state.listQuery.pidList = pidList
  state.listQuery.type = type
  state.listQuery.dealId = dealId
  state.listQuery.dealCode = dealCode

  mainBudgetingGetDetailList(state.listQuery).then((res) => {
    if (res.code === 200) {
      state.tableData = res.data.records || []
      state.initTableData = deepClone(res.data.records || []) as any
      state.total = res.data.total

      nextTick(() => {
        state.tableData.forEach((e) => {
          const el = rows.find((v) => e.materialsCode === v.materialsCode)
          if (el) {
            tableRef.value.toggleRowSelection(e, true)
          }
        })
        state.filterTableData = rows
      })
    }
  })
}

/**
 * @desc 重置四级列表
 */
const resetFun = () => {
  state.listQuery = {
    current: 1,
    size: 10,
    pidList: [],
  }
  getList()
}
/**
 * @desc 关闭弹窗
 */
const closeDialog = () => {
  emits('dialogChange', 'visible', false)
  state.listQuery = {
    current: 1,
    size: 10,
    pidList: [],
  }
  SET_MAIN_BUDGET_DATA('clear')
}
/**
 * @desc 分页功能
 */
const pageChange = (page) => {
  state.listQuery.current = page
  getList()
}
const sizeChange = (size) => {
  state.listQuery.size = size
  getList()
}

/**
 * @desc 四级列表 选中状态改变
 * @param rows {Array} 选中的内容
 */
const handleSelectionChange = (rows) => {
  const arr = []
  rows.forEach((e) => {
    const flag = state.filterTableData.find((v) => v.materialsCode === e.materialsCode) || {}
    if (flag) {
      arr.push({
        ...e,
        ...flag,
      })
    }
  })
  const otherRows = state.filterTableData.filter(
    (e) => state.tableData.findIndex((v) => v.materialsCode === e.materialsCode) === -1
  )
  state.filterTableData = [...arr, ...otherRows]
}

/**
 * @desc 删除选中的数据
 * @param data {Object} 对应行数据
 */
const delChoose = (row) => {
  const index = state.filterTableData.findIndex((e) => e.materialsCode === row.materialsCode)
  state.filterTableData.findIndex((e) => e.materialsCode === row.materialsCode)
  state.filterTableData.splice(index, 1)
  const el = state.tableData.find((e) => e.materialsCode === row.materialsCode)
  if (el) {
    tableRef.value.toggleRowSelection(el, false)
  }
}

/**
 * @desc 保存当前功能区域下的数据
 */
const commit = () => {
  SET_MAIN_BUDGET_DATA({
    key: state.areaValue,
    value: state.filterTableData,
  })
  // 开启确认新增弹窗
  emits('dialogChange', 'type', 1)
}
// 切换功能区域
const areaChange = ({ value, oldValue, list = [] }) => {
  state.areaValue = value
  state.arealist = list
  SET_MAIN_BUDGET_DATA({
    key: oldValue,
    value: state.filterTableData,
  })
  state.filterTableData = storeData[value] || []
  getList()
}

// created

state.areaValue = ((enums.areaPullDownList || [{}])[0] || {}).code
state.filterTableData = storeData[state.areaValue] || []
getList()
</script>
<style scoped lang="scss">
.dialog {
  .dialog_wrapper {
    width: 100%;
    display: grid;
    grid-template-columns: auto 1fr;
    grid-gap: 30px;
    padding: 30px;

    .main {
      width: 720px;

      .main_table {
        height: 430px;
        border: 1px solid #d0d6df;
        display: flex;
        flex-direction: column;
        justify-content: space-between;

        .main_paging {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          margin-right: 30px;
          height: 50px;
        }
      }
    }

    .aside {
      position: relative;
      top: 0;
      left: 0;
      border: 1px solid #d0d6df;

      .aside_header {
        display: flex;
        align-items: center;
        padding-left: 10px;
        height: 45px;
        border-bottom: 1px solid #d0d6df;
        font-size: 14px;
        font-weight: 700;
        color: #191d26;
      }

      .aside-main {
        height: 440px;
        overflow-y: auto;
        padding-top: 45px;

        .aside-item {
          display: grid;
          padding: 0 18px;
          align-items: center;
          grid-template-columns: 1fr 1fr auto;
          color: #1f2329;
          font-size: 14px;
          border-bottom: 1px solid rgba(216, 222, 230, 0.5);
          height: 40px;

          &.header {
            position: absolute;
            width: 100%;
            top: 45px;
            left: 0;
            height: 40px;
            background-color: #d4e1ff;
            border: none;
            font-weight: 700;
            z-index: 999;
          }

          .aside-item-name {
          }

          .aside-item-code {
          }
        }
      }
    }
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
  }
}
</style>
