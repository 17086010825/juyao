<script lang="ts" setup>
import { useRouter } from 'vue-router'
import OutPrintDialog from '../dialog/OutPrintDialog.vue'
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'
import { usePage } from '@/views/repertory/out/hook/usePage'
import { useUtil } from '../input/hook/useUtil'
import { useEdit } from './hook/useEdit'
import useEnum from '@/hook/useEnum'
import useLocation from '@/hook/useLocation'
import { PERM } from '@/directives/permission/Perm'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'

const { initEnum, enumMap } = useEnum()

const tableRef = ref()
const uploadInput = ref()

const {
  data,
  initialize,
  getStoreList,
  getStoreDetails,
  initOutNumber,
  initStoreOption,
  initGoodsList,
  addressChange,
  addNewEmptyLine,
  uploadExcelData,
  onSelectionChange,
  validateGoodsNumber,
  onInputChange,
  onPrev,
  onNext,
  onSelectVisible,
} = usePage(uploadInput, {})
const { getSummaries } = useUtil(data, null, null)
const {
  validateParams,
  onSave,
  onEdit,
  onReset,
  resetFun,
  onDelete,
  onApprove,
  onAdverse,
  onInvalid,
  addNewRecord,
  onPrint,
  onSearch,
  updateStore,
  importExcel,
} = useEdit(data, getStoreList, initOutNumber)
const {
  canSave,
  clearFlag,
  currentDay,
  outNumber,
  outType,
  outTypeOpitions,
  checkStatus,
  tableData,
  currentPage,
  currentTotal,
  checkedRow,
  checkUserName,
  checkDate,
  keepAccounts,
  bookkeeper,
  createByName,
  createBy,
  // downlaodPath,
  dialogData,
  contractCode,
  enums,
  listQuery,
  depDict,
  departmentId,
  outPrintDialog,
  houseAddress,
  searchForm,
  butPcPerm,
} = toRefs(data)

onMounted(() => {
  initEnum()
  initialize()
})

const handleChange = (row) => {
  console.log(row)
}

const prevPageEnable = computed(() => {
  return data.currentPage > 1
})

const nextPageEnable = computed(() => {
  const { currentPage = 1, currentTotal = 1 } = data
  return currentPage < currentTotal
})

const removalRepeatGoods = computed(() => {
  const existsGoodsCode = data.tableData.map((v) => v.goodsCode)
  const list = data.goodsList.map((v) => ({
    ...v,
    disabled: existsGoodsCode.includes(v.goodsCode),
  }))
  return list
})

watch(
  () => data.checkStatus,
  (val) => {
    data.needNewEmptyData = ![2, 3].includes(val)
  },
)

watch(
  () => (data.searchForm as any).userList,
  (val) => {
    if (val && val.length > 0) {
      data.listQuery.outUserId = val[val.length - 1]
    }
  },
)

watch(
  () => data.searchForm.deptIdList,
  (val) => {
    if (val && val.length === 1) {
      data.listQuery.deptId = val[0]
    }
    if (val && val.length === 2) {
      data.listQuery.deptId = val[1]
    }
  },
)
</script>
<template>
  <div v-loading="loading" class="out-container">
    <div class="header-card">
      <div class="header-search">
        <QueryBox
          class="search-form"
          :has-more="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="制单人">
              <PeopleSearch
                v-model="searchForm.userIdList"
                :placeholder="'请选择'"
              />
            </QueryItem>
            <QueryItem label="领料部门">
              <DeptSearch
                v-model="searchForm.deptIdList"
                :placeholder="'请选择'"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </div>
      <div class="hz-flex-row-between flex items-center">
        <div class="flex-grow">
          <el-button type="primary" :disabled="canSave" @click="onSave"
            >保 存
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.edit]"
            type="primary"
            :disabled="!canSave"
            @click="onEdit(addNewEmptyLine)"
            >修 改
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.flow_adopt]"
            type="success"
            @click="onApprove"
            >审 核
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.flow_no_check]"
            type="warning"
            @click="onAdverse"
            >反审核
          </el-button>
          <el-button type="primary" :disabled="!prevPageEnable" @click="onPrev">
            上一单
          </el-button>
          <span class="page">{{ currentPage }} / {{ currentTotal }}</span>
          <el-button type="primary" :disabled="!nextPageEnable" @click="onNext">
            下一单
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.destroy]"
            type="danger"
            @click="onInvalid"
            >作废
          </el-button>
          <el-link
            v-auth="[data.butPcPerm, PERM.downExcel]"
            class="ml-16px"
            type="primary"
            :href="downlaodPath"
          >
            下载Excel模板
          </el-link>
          <div class="inline-block hz-ml16">
            <label for="uploads" class="el-link el-link--primary is-underline"
              >导入Excel</label
            >
            <input
              id="uploads"
              ref="uploadInput"
              type="file"
              multiple="multiple"
              class="el-upload__input"
              accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
              @change="importExcel($event)"
            />
          </div>
        </div>
        <div class="">
          <el-button
            v-auth="[data.butPcPerm, PERM.delete]"
            class="ml14"
            type="danger"
            @click="onDelete"
            >删除
          </el-button>
          <el-button
            v-auth="['inventoryOut:save']"
            type="primary"
            @click="
              addNewRecord(addNewEmptyLine, initialize), (canSave = false)
            "
            >新 增
          </el-button>
          <el-button type="primary" @click="onPrint">打印</el-button>
        </div>
      </div>
    </div>

    <div class="container">
      <Bill2 header-class="hz-flex-row-between ">
        <template #header>
          <div class="flex items-center">日期：{{ currentDay }}</div>
          <div class="header-item ml-20px flex items-center">
            编号：{{ outNumber }}
          </div>

          <div class="hz-flex-row-start header-item flex items-center">
            <div class="name flex-shrink0">领料部门：</div>
            <!--            <DeptSearch v-model="depDict.deptIdList" disabled :placeholder="depDict.outDeptName" @change="handleChange" />-->
            <div>{{ depDict.deptName }}</div>
          </div>
          <div class="hz-flex-row-start header-item flex items-center">
            <div class="name ml-20px">门店地址：</div>
            <el-select
              v-model="contractCode"
              :disabled="canSave"
              @change="addressChange"
            >
              <el-option
                v-for="item in enums"
                :key="item.contractCode"
                :value="item.contractCode"
                :label="item.houseAddress"
              />
            </el-select>
          </div>
          <div class="hz-flex-row-start header-item flex items-center">
            <div class="name">出库类型：</div>
            <el-select
              v-model="outType"
              placeholder="请选择"
              :disabled="checkStatus === 2 || checkStatus === 3 || canSave"
            >
              <el-option
                v-for="item in enumMap['InventoryOutTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </div>
        </template>

        <template #content>
          <div ref="tableRef">
            <el-table
              show-summary
              class="hz-house-table"
              :data="tableData"
              :max-height="400"
              :summary-method="getSummaries"
              @selection-change="onSelectionChange"
            >
              <el-table-column type="selection" width="50" />
              <el-table-column width="60" type="index" label="序号" />
              <el-table-column prop="goodsCode" min-width="150">
                <template #header> 物料代码</template>
                <template #default="scope">
                  <template v-if="[2, 3].includes(checkStatus) || canSave">{{
                    scope.row.goodsCode
                  }}</template>
                  <template v-else>
                    <el-select
                      v-model="scope.row.goodsCode"
                      filterable
                      placeholder="请选择"
                      @visible-change="
                        (visible) => {
                          onSelectVisible(visible, scope.$index, scope.row)
                        }
                      "
                      @change="onInputChange(scope.$index, scope.row)"
                    >
                      <el-option
                        v-for="(item, index) in removalRepeatGoods"
                        :key="index"
                        :label="
                          scope.row.showGoodsAbbr
                            ? `${item.goodsAbbr} ${item.goodsCode}`
                            : item.goodsCode
                        "
                        :value="item.goodsCode"
                        :disabled="item.disabled"
                      />
                    </el-select>
                  </template>
                </template>
              </el-table-column>
              <el-table-column
                prop="goodsAbbr"
                label="物料名称"
                min-width="120"
                show-overflow-tooltip
              />
              <el-table-column
                prop="goodsModel"
                label="规格型号"
                min-width="120"
                show-overflow-tooltip
              />
              <el-table-column
                prop="houseName"
                label="收料仓库"
                min-width="100"
                show-overflow-tooltip
              />
              <el-table-column
                prop="goodsUnitName"
                label="单位"
                min-width="80"
              />
              <el-table-column
                prop="number"
                label="出库数量"
                min-width="230"
                align="right"
              >
                <template #default="scope">
                  <template v-if="[2, 3].includes(checkStatus) || canSave">{{
                    scope.row.number
                  }}</template>
                  <template v-else>
                    <!--                    v-interage="2"-->
                    <el-input
                      v-model="scope.row.number"
                      placeholder="请输入"
                      :class="
                        scope.row.goodsCode && +scope.row.number === 0
                          ? 'empty-input'
                          : ''
                      "
                      @input="validateGoodsNumber(scope.row)"
                    >
                      <template #append>
                        <div class="append-number">
                          库存量:{{
                            Number(scope.row.immediateNumber) -
                            Number(scope.row.number)
                          }}
                        </div>
                      </template>
                    </el-input>
                  </template>
                </template>
              </el-table-column>
              <el-table-column
                prop="priceAmount"
                label="单价(元)"
                min-width="100"
                align="right"
              >
                <template #default="scope">
                  <template>{{ toFixedTwo(scope.row.priceAmount) }}</template>
                </template>
              </el-table-column>
              <el-table-column label="分摊方式" min-width="100" align="right">
                <template #default="scope">
                  <el-select
                    v-if="!canSave"
                    v-model="scope.row.amortizationStatus"
                    placeholder="请选择"
                    :class="
                      scope.row.goodsCode && !scope.row.amortizationStatus
                        ? 'empty-input'
                        : ''
                    "
                  >
                    <el-option
                      v-for="item in enums.every((e) => e.isSelf !== 1)
                        ? [
                            { code: 1, name: '自摊' },
                            { code: 2, name: '公摊' },
                          ]
                        : [{ code: 1, name: '自摊' }]"
                      :key="item.code"
                      :label="item.name"
                      :value="item.code"
                    />
                  </el-select>
                  <div v-else>
                    <span v-if="scope.row.amortizationStatus === 1">{{
                      '自摊'
                    }}</span>
                    <span v-else-if="scope.row.amortizationStatus === 2">{{
                      '公摊'
                    }}</span>
                    <span v-else>-</span>
                  </div>
                </template>
              </el-table-column>
              <el-table-column
                prop="amount"
                label="金额(元)"
                min-width="100"
                align="right"
              >
                <template #default="scope">{{
                  toFixedTwo(scope.row.amount)
                }}</template>
              </el-table-column>
              <el-table-column prop="remark" label="备注" min-width="140">
                <template #default="scope">
                  <template v-if="[2, 3].includes(checkStatus) || canSave">{{
                    scope.row.remark
                  }}</template>
                  <template v-else>
                    <el-input
                      v-model="scope.row.remark"
                      placeholder="备注信息"
                    />
                  </template>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>

        <template #footer>
          <div class="footer-item">审核人：{{ checkUserName }}</div>
          <div class="footer-item">审核日期：{{ checkDate }}</div>
          <div class="footer-item">记账人：{{ bookkeeper }}</div>
          <div class="footer-item">制单人：{{ createByName }}</div>
        </template>
      </Bill2>
    </div>
    <!-- 出库单打印 -->
    <OutPrintDialog
      v-if="outPrintDialog"
      :data="dialogData"
      @determine="outPrintDialog = false"
      @cancel="outPrintDialog = false"
    />
  </div>
</template>

<style lang="scss" scoped>
.out-container {
  .header-card {
    padding: 10px;
    background: #ffffff;
    border: 1px solid #d0d6df;
    margin-bottom: 8px;

    .inline-block {
      display: inline-block;
    }

    .page {
      color: #2196f3;
      font-size: 14px;
      padding: 0 10px;
    }
  }

  .container {
    .header-item,
    .footer-item {
      min-width: 190px;
    }

    .footer-bar {
      padding: 6px 10px;
    }

    .append-number {
      text-align: left;
      color: #dd6161;
      font-weight: bold;
      width: 70px;
    }
  }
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

:deep() .table-box {
  padding-bottom: 42px !important;

  .header {
    padding: 6px 10px;
  }

  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }

  .empty-input input {
    border-color: rgb(244, 67, 54);
  }

  .empty-select input {
    border-color: rgb(244, 67, 54);
  }
}
</style>
