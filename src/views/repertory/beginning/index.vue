<template>
  <div v-loading="loading" class="setting-container">
    <div v-if="data.butPcPerm?.length" class="hz-flex-row-start header-card">
      <el-button v-auth="[data.butPcPerm, PERM.save]" type="primary" :disabled="enableStatus === 1" @click="onSave"
        >保 存</el-button
      >
      <el-button
        v-auth="[data.butPcPerm, PERM.enable]"
        class="hz-mr16"
        type="success"
        :disabled="enableStatus === 1"
        @click="toEnable"
        >启 用
      </el-button>
      <el-link v-auth="[data.butPcPerm, PERM.downExcel]" class="hz-mr16" type="primary" :href="downlaodPath"
        >下载Excel模板</el-link
      >
      <div v-if="!enableStatus" class="hz-mr16 inline-block">
        <label for="uploads" class="el-link el-link--primary is-underline">导入Excel</label>
        <input
          id="uploads"
          ref="uploadInput"
          type="file"
          multiple
          class="el-upload__input"
          accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
          @change="importExcel($event)"
        />
      </div>
      <!--  插槽方式-->
      <DownExcel
        ref="exportExcelRef"
        v-auth="[data.butPcPerm, PERM.exportAll]"
        :response="exportData"
        :show-button="false"
        filename="期初数据"
      >
        <el-button type="primary" style="margin-left: 20px" @click="exportAll" v-text="'导出全部'" />
      </DownExcel>
    </div>

    <!-- 表头的线 -->
    <div class="table-border">
      <div class="borders" />
      <div class="border" />
    </div>
    <TableBox
      :columns="columnList"
      :total="detailsTotal"
      :size="detailsSize"
      :current-page="detailsPage"
      @current-change="(e) => ((data.detailsPage = e), pageChange())"
      @size-change="(e) => ((data.detailsSize = e), pageChange())"
    >
      <template #default="{ maxHeight }">
        <div id="tableId" ref="tableRef">
          <el-table
            show-summary
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
            :summary-method="getSummaries"
          >
            <el-table-column prop="goodsCode" label="物料代码" min-width="152">
              <template #default="scope">
                <template v-if="enableStatus === 1">{{ scope.row.goodsCode }}</template>
                <template v-else>
                  <!-- :disabled="!scope.row.houseId" -->
                  <el-select
                    v-model="scope.row.goodsCode"
                    filterable
                    placeholder="请选择"
                    @change="onGoodsChange(scope.$index, scope.row)"
                  >
                    <el-option
                      v-for="(item, index) in goodsOptions"
                      :key="index"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </template>
            </el-table-column>
            <el-table-column prop="goodsAbbr" label="物料名称" min-width="176" />
            <el-table-column prop="goodsModel" label="规格型号" min-width="176" />
            <el-table-column prop="goodsUnitName" label="单位" min-width="60" />
            <el-table-column prop="number" label="期初数量" min-width="130" align="right">
              <template #default="scope">
                <template v-if="enableStatus === 1">{{ scope.row.number }}</template>
                <template v-else>
                  <!--                  v-interage-->
                  <el-input v-model="scope.row.number" v-number :disabled="!!enableStatus" placeholder="请输入" />
                </template>
              </template>
            </el-table-column>
            <el-table-column prop="price" label="单价(元)" min-width="130" align="right">
              <template #default="scope">
                <template v-if="enableStatus === 1">{{ scope.row.price.toFixed(2) }}</template>
                <template v-else>
                  <!--                  v-interage="2"-->
                  <el-input v-model="scope.row.price" v-number="2" :disabled="!!enableStatus" placeholder="请输入" />
                </template>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="期初金额(元)" min-width="130" align="right">
              <template #default="scope">{{ calculateAmount(scope.row) }}</template>
            </el-table-column>
            <el-table-column prop="periodDate" label="入库日期" min-width="150">
              <template #default="scope">
                <template v-if="enableStatus === 1">{{ scope.row.periodDate }}</template>
                <template v-else>
                  <el-input v-model="scope.row.periodDate" disabled placeholder="请输入" />
                </template>
              </template>
            </el-table-column>
            <el-table-column label="期间" prop="term" min-width="116" />
            <el-table-column label="仓库名称" prop="houseName" min-width="152" />
          </el-table>
        </div>
      </template>
      <template #header>
        <!-- @change="onStoreChange(scope.row)" -->
        <div class="hz-flex-row-start table-header-wrap">
          <span class="hz-mr8">期初默认仓库:</span>
          <el-select v-model="houseId" :disabled="!!enableStatus" placeholder="请选择">
            <el-option
              v-for="(item, index) in storeOptions"
              :key="`${index}_${item.value}`"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script lang="ts" setup>
import { isLoading as loading } from '@/utils/http'
import moment from 'dayjs'
import { deepClone } from '@hz_org/utils'
import * as api from '@/api/inAndOutManagement'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { storeBeginningExport } from '@/api/export'
import useTableColumns from '../../../hook/useTableColumns'
import useEnum from '@/hook/useEnum'

const PERM = inject('PERM')
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()
initEnum()
// initTableColumns()
const tableRef = ref()
const uploadInput = ref()
process.env = {
  VUE_APP_BASE_API: 'dsadasdsadsa',
}
const data = reactive({
  tableData: [],
  enableStatus: 0, // 0:未启用; 1:已启用
  currentPeriodDate: '',
  storeOptions: [],
  currentPeriodId: '',
  houseId: '', // 仓库id
  storeEnum: {}, // 仓库enum
  goodsOptions: [], // 物料
  periodRecords: {},
  size: 1,
  current: 1,
  total: 0,
  detailsPage: 1,
  detailsTotal: 0,
  detailsSize: 20,
  butPcPerm: [],
  updateTime: '',
  maxHeight: null,
  downlaodPath: `${process.env.VUE_APP_BASE_API}/excel/QiChu.xlsx`,
  goodsProps: {
    label: 'goodsCode',
    value: 'goodsCode',
    children: 'child',
  },
})
const {
  tableData,
  enableStatus,
  currentPeriodDate,
  storeOptions,
  currentPeriodId,
  houseId,
  storeEnum,
  goodsOptions,
  periodRecords,
  size,
  current,
  total,
  detailsPage,
  detailsTotal,
  detailsSize,
  updateTime,
  maxHeight,
  downlaodPath,
  butPcPerm,
  goodsProps,
} = toRefs(data)
const exportExcelRef = ref()
const exportData = ref()
watch(
  () => data.houseId,
  (val) => {
    if (val) {
      api.getGoodsGroup({ houseId: val }).then((res) => {
        data.goodsOptions = (res.data || []).map((v) => ({
          label: `${v.goodsName} ${v.goodsCode}`,
          value: v.goodsCode,
        }))
      })
    }
  }
)
onMounted(() => {
  getPeriodList()
  getStoreList()
})

function getStoreList() {
  api.requesStoreHouseType().then((res) => {
    const storeOptions = (res.data || []).map((item) => ({
      value: item.id,
      label: item.houseName,
    }))
    data.storeEnum = storeOptions.reduce((acc, curr) => {
      acc[curr.value] = curr.label
      return acc
    }, {})
    data.storeOptions = storeOptions
    if (storeOptions.length > 0) data.houseId = (storeOptions[0] || {}).value || ''
  })
}

function exportAll() {
  ElMessageBox.confirm('即将导出符合条件的全部数据, 是否继续?', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  }).then(() => {
    successMessage('正在导出，请稍后...')

    storeBeginningExport({ periodId: data.currentPeriodId }).then((res) => {
      // console.log(res)
      // const blob = new Blob([res])
      exportData.value = res
      exportExcelRef.value.exportAll()
      // const url = window.URL.createObjectURL(blob)
      // console.log(url)
      // const link = document.createElement('a')
      // link.download = `期初数据.xls`
      // link.href = url
      // link.click()
    })
  })
}

/**
 * @desc 获取期初库存列表
 */
function getPeriodList() {
  api
    .listPeriod({
      current: data.current,
      size: data.size,
    })
    .then((res) => {
      data.total = res.total
      const currentRecord = (res.data || [])[0] || {}
      data.enableStatus = currentRecord.enableStatus || 0
      data.butPcPerm = currentRecord.butPcPerm || []
      // 建立新期初
      if (!currentRecord['id']) {
        addNewEmptyData()
      }

      // 存在期初库存查询期初明细
      if (currentRecord['id']) {
        data.currentPeriodId = currentRecord['id']
        // getPeriodDetails()
        data.tableData = currentRecord.detail.map((v) => ({
          ...v,
          goodsOptions: (v.goods || []).map((v) => ({
            label: `${v.goodsName} ${v.goodsCode}`,
            value: v.goodsCode,
          })),
        }))
      }
    })
    .catch(() => undefined)
}

// function getPeriodDetails() {
//   api
//     .periodDetails({
//       periodId: data.currentPeriodId,
//       current: data.detailsPage,
//       size: data.detailsSize,
//     })
//     .then((res) => {
//       const { collection = [], total = 0 } = res.data || {}
//       data.detailsTotal = total
//       if (collection.length > 0) {
//         data.tableData = collection.map((v) => ({
//           ...v,
//           houseName: data.storeEnum[data.houseId],
//           goodsOptions: (v.goods || []).map((v) => ({
//             label: `${v.goodsName} ${v.goodsCode}`,
//             value: v.goodsCode,
//           })),
//         }))
//       }
//
//       // 启用时,新增一行数据
//       if (data.enableStatus === 0) {
//         addNewEmptyData()
//       }
//     })
//     .catch(() => ({}))
// }

function toEnable() {
  ElMessageBox.confirm(
    '期初数据初始化后基本资料数据将被确认下来，不能在进行删除修改操作，您确认启用期初数据吗',
    '启用期初数据',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }
  ).then(() => {
    api
      .toEnableStatus()
      .then((res) => {
        successMessage('启用成功')
        getPeriodList()
      })
      .catch(() => ({}))
  })
}

function updatePeriod(params) {
  api
    .updatePeriod(params)
    .then((res) => {
      successMessage('提交成功')
      getPeriodList()
    })
    .catch(() => ({}))
}

function savePeriod(params) {
  api
    .savePeriod(params)
    .then((res) => {
      successMessage('提交成功')
      getPeriodList()
    })
    .catch(() => ({}))
}

function onSave() {
  const periodDetails = data.tableData
    .filter((item) => item.goodsId)
    .map((item) => ({
      goodsId: item.goodsId || '',
      id: item.id || '',
      number: Number(item.number),
      price: Number(item.price),
      amount: item.number * item.price,
    }))
  const currentPeriodId = data.currentPeriodId
  const params = {
    detail: periodDetails,
    id: currentPeriodId,
    houseId: data.houseId,
  }

  if (currentPeriodId) {
    updatePeriod(params)
  } else {
    savePeriod(params)
  }
}

function addNewEmptyData() {
  nextTick(() => {
    addClick()
  })
}

function onGoodsChange(index, row = {}) {
  api
    .fontGetMaterial({ goodsCode: row.goodsCode })
    .then((res) => {
      const resData = res.data || []
      const tableData = deepClone(data.tableData)
      const houseName = data.storeEnum[data.houseId]
      const convertData = resData.map((item, index) => ({
        id: '',
        goodsId: item.id,
        houseId: item.houseId,
        goodsAbbr: item.goodsAbbr,
        goodsModel: item.goodsModel,
        goodsUnitName: item.goodsUnitName,
        goodsCode: row.goodsCode,
        number: '',
        price: '',
        amount: '',
        periodDate: moment().format('YYYY-MM-DD'),
        duration: row.duration,
        goodsOptions: row.goodsOptions,
        houseName,
      }))
      tableData[index] = convertData[0]
      data.tableData = tableData

      // 不存在空数据时，表格自动新增一行
      if (data.tableData.filter((v) => !v.goodsId && !v.houseId).length === 0) {
        addNewEmptyData()
      }
    })
    .catch(() => ({}))
}

function getSummaries(param) {
  const { columns, data } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }
    if (![4, 5, 6].includes(index)) {
      sums[index] = '-'
      return
    }

    const values = data.map((item) => Number(item[column.property]))
    if (!values.every((value) => Number.isNaN(value))) {
      sums[index] = values.reduce((prev, curr) => {
        const value = Number(curr).toFixed(2)
        if (!Number.isNaN(value)) {
          return Number(Number(prev || 0) + Number(curr || 0)).toFixed(2)
        } else {
          return prev
        }
      }, 0)
      sums[index] += ''
    } else {
      sums[index] = ''
    }
  })
  return sums
}

async function addClick() {
  const res = await api.requestPeriodDate()
  const { duration = '', year = '' } = res.data || {}
  const month = duration < 10 ? `0${duration}` : duration
  const currentPeriodDate = `${year}-${month}期`
  const houseName = data.storeEnum[data.houseId]

  const list = {
    id: '',
    goodsId: '',
    goodsCode: '',
    goodsAbbr: '',
    goodsModel: '',
    goodsUnitName: '',
    number: '',
    price: '',
    amount: '',
    periodDate: moment().format('YYYY-MM-DD'),
    duration: currentPeriodDate,
    goodsOptions: [],
    houseName,
  }
  data.tableData.push(list)
}

function pageChange() {
  // data.detailsPage = val._currentPage
  // data.detailsSize = val._pageSize
  const enableStatus = data.enableStatus
  console.log(enableStatus)
  if (enableStatus === 1) {
    // getPeriodDetails()
  } else {
    // 点击下一页时，提示是否保存数据，保存的话执行更新接口,取消时正常跳转分页
    ElMessageBox.confirm('是否保存当前页数据', '期初库存', {
      confirmButtonText: '保存',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        onSave()
      })
      .catch(() => {
        // getPeriodDetails()
      })
  }
}

function uploadExcelData(file) {
  const uploadFile = file.target.files[0]
  if (uploadFile) {
    const formData = new FormData()
    formData.append('file', uploadFile)
    this.fileUpload
      .post(api.importBeginPeriodExcelUrl, formData, {
        baseURL: process.env.VUE_APP_BASE_API,
      })
      .then((res) => {
        successMessage('导入成功')
        data.tableData = res.data || []
        // 导入数据后，表格自动新增一行
        addNewEmptyData()
        uploadInput.value.value = ''
      })
      .catch(() => {
        uploadInput.value.value = ''
      })
  }
}

function importExcel(file) {
  const { tableData = [] } = this
  // 第一次导入Excel数据不展示确认框
  if (tableData.length === 1) {
    uploadExcelData(file)
  } else {
    ElMessageBox.confirm('导入Excel模板将覆盖当前数据', '确认上传', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        // 导入Excel前删除原有数据
        const response = await api.deleteBeginStore(data.currentPeriodId)
        uploadExcelData(file)
      })
      .catch(() => {
        uploadInput.value.value = ''
        return false
      })
  }
}

function calculateAmount(row) {
  const { number = 0, price = 0 } = row
  row.amount = Number(number * price).toFixed(2)
  return row.amount
}

function downlaodTemplate() {
  api.downloadBegTemplate().then((res) => {
    if (res.code === 200) {
      successMessage('下载成功!')
    }
  })
}
</script>

<style lang="scss" scoped>
.setting-container {
  .header-card {
    padding: 10px;
    background: #ffffff;
    border: 1px solid #d0d6df;
    margin-bottom: 8px;
  }

  .borders {
    border-top: 2px solid #515459;
    margin-top: 12px;
  }

  .border {
    border-top: 1px solid #515459;
    margin-top: 2px;
  }

  .footer-border {
    border-top: 1px solid #515459;
    margin-top: 8px;
  }

  .footer {
    padding-right: 10px;
  }
}

.table-header-wrap {
  padding-left: 10px;
  font-size: 14px;
  font-weight: bold;
}

:deep() .table-box .footer {
  padding-right: 20px;
  justify-content: flex-end;
}

:deep() .hz-house-table {
  .el-table__footer-wrapper {
    margin-top: 0;

    tbody td {
      background: rgba(51, 112, 255, 0.08);
      border-top: 1px solid #5c8dff;
      border-bottom: 1px solid #5c8dff;
      font-weight: 600;
      z-index: 1;

      .cell {
        color: #3370ff;
      }
    }
  }

  .el-table__body tr:hover > td {
    background-color: #d7deef;
  }
}
</style>
