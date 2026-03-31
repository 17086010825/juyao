<!--
  入库单
-->

<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import moment from 'moment'
import { deepClone } from '@hz_org/utils'
import * as api from '@/api/inAndOutManagement'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { usePage } from './hook/usePage'
import { useUtil } from '@/views/repertory/input/hook/useUtil'
import { useEdit } from '@/views/repertory/input/hook/useEdit'
import { useValidate } from '@/views/repertory/input/hook/useValidate'
import { usePageEnum } from '@/views/repertory/input/hook/usePageEnum'
import useLocation from '@/hook/useLocation'
import { PERM } from '@/directives/permission/Perm'

const tableRef = ref()
const uploadInput = ref()
// 页面主要逻辑
const {
  data,
  initialize,
  onSelectVisible,
  addNewInStoreRecord,
  onPrev,
  onNext,
  getInStoreList,
  addNewEmptyData,
  upDateClick,
  onInputChange,
} = usePage()
// 其它
const { calculateAmount, importExcel, getSummaries } = useUtil(
  data,
  uploadInput,
  addNewEmptyData,
)
// 校验
const { validateParams } = useValidate()
// 操作 （删除 审核 反审核 付款 作废）
const {
  onSelectionChange,
  onAdverse,
  onInvalid,
  onApprove,
  onDelete,
  saveInStore,
  updateInStore,
} = useEdit(data, getInStoreList, validateParams)
const { enumMap } = usePageEnum()

const router = useRouter()

const {
  canSave,
  currentDay,
  addNumber,
  supplierOptions,
  supplierId,
  inMode,
  inModeOpitions,
  purchase,
  checkStatus,
  tableData,
  goodsList,
  storeOptions,
  currentInStoreId,
  currentPage,
  currentSize,
  currentTotal,
  currentDetailPage,
  currentDetailSize,
  currentDetailTotal,
  checkedRow,
  checkUserName,
  checkDate,
  keepAccounts,
  createBy,
  hasNextPage,
  downlaodPath,
  needNewEmptyData,
  hrefInCode,
} = toRefs(data)

const prevPageEnable = computed(() => data.currentPage > 1)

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
    data.needNewEmptyData = ![3, 4].includes(val)
  },
)
onMounted(() => {
  initialize()
  getInStoreList(useLocation().params.inCode)
})
</script>
<template>
  <div v-loading="loading" class="input-container">
    <div class="header-card">
      <div class="hz-flex-row-between flex justify-between">
        <div>
          <el-button
            v-auth="['inventoryIn:save']"
            type="primary"
            :disabled="canSave"
            @click="saveInStore"
            >保 存
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.save]"
            type="primary"
            :disabled="canSave"
            @click="updateInStore"
            >保存修改
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.edit]"
            type="primary"
            :disabled="!canSave"
            @click="upDateClick"
            >修 改
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.flow_adopt]"
            type="success"
            :disabled="!canSave"
            @click="onApprove"
            >审 核
          </el-button>
          <el-button
            v-auth="[data.butPcPerm, PERM.flow_no_check]"
            type="warning"
            :disabled="!canSave"
            @click="onAdverse"
            >反审核
          </el-button>
          <el-button tpe="default" :disabled="!prevPageEnable" @click="onPrev">
            上一单
          </el-button>
          <span class="page">{{ currentPage }} / {{ currentTotal }}</span>
          <el-button type="default" :disabled="!nextPageEnable" @click="onNext">
            下一单
          </el-button>
          <el-button
            v-if="data.butPcPerm.includes(PERM.destroy)"
            type="default"
            :disabled="!canSave"
            @click="onInvalid"
            >作废
          </el-button>
          <el-link
            v-auth="[data.butPcPerm, PERM.downExcel]"
            class="hz-ml16 mx-12px"
            type="primary"
            :href="downlaodPath"
          >
            下载Excel模板
          </el-link>
          <div v-if="checkStatus === 2" class="inline-block hz-ml16">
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
        <div>
          <el-button
            v-if="data.butPcPerm.includes(PERM.delete)"
            :disabled="
              checkedRow.length === 0 || checkStatus === 3 || checkStatus === 4
            "
            class="ml14"
            type="danger"
            :loading="loading"
            @click="onDelete"
            >删除
          </el-button>
          <!-- :disabled="checkStatus === 1"  -->
          <el-button
            v-auth="['inventoryIn:save']"
            type="success"
            @click="addNewInStoreRecord"
            >新 增
          </el-button>
        </div>
      </div>
    </div>
    <!-- 表格 -->
    <div class="container">
      <Bill2>
        <template #header>
          <div class="header-item flex items-center">
            日期：{{ currentDay }}
          </div>
          <div class="header-item flex items-center">编号：{{ addNumber }}</div>
          <div class="flex items-center justify-center">
            <div class="name">供应商：</div>
            <el-select
              v-model="supplierId"
              placeholder="请选择"
              :disabled="checkStatus === 2 || checkStatus === 3"
            >
              <el-option
                v-for="item in supplierOptions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
          <div class="flex items-center justify-center">
            <div class="name">采购方式：</div>
            <el-select
              v-model="inMode"
              placeholder="请选择"
              :disabled="checkStatus === 2 || checkStatus === 3"
            >
              <el-option
                v-for="item in inModeOpitions"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </div>
        </template>
        <template #content="{ maxHeight }">
          <div ref="tableRef">
            <el-table
              show-summary
              class="hz-house-table"
              :data="tableData"
              :max-height="maxHeight"
              :summary-method="getSummaries"
              @selection-change="onSelectionChange"
            >
              <el-table-column type="selection" width="50" />
              <el-table-column width="60" type="index" label="序号" />
              <el-table-column
                prop="goodsCode"
                label="物料代码"
                min-width="150"
              >
                <template #default="scope">
                  <template v-if="[3, 4].includes(checkStatus) || canSave">{{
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
                      <!--  v-for="(item, index) in goodsList" -->
                      <el-option
                        v-for="(item, index) in removalRepeatGoods"
                        :key="index"
                        :value="item.goodsCode"
                        :disabled="item.disabled"
                        :label="
                          scope.row.showGoodsAbbr
                            ? `${item.goodsAbbr} ${item.goodsCode}`
                            : item.goodsCode
                        "
                      />
                    </el-select>
                  </template>
                </template>
              </el-table-column>
              <el-table-column
                prop="goodsAbbr"
                label="物料名称"
                min-width="175"
              />
              <el-table-column
                prop="goodsModel"
                label="规格型号"
                min-width="150"
              />
              <el-table-column
                prop="houseName"
                label="收料仓库"
                min-width="150"
              />
              <el-table-column
                prop="goodsUnitName"
                label="单位"
                min-width="100"
              />

              <el-table-column
                prop="number"
                label="入库数量"
                min-width="130"
                align="right"
              >
                <template #default="scope">
                  <template v-if="[3, 4].includes(checkStatus) || canSave">{{
                    scope.row.number
                  }}</template>
                  <template v-else>
                    <el-input
                      v-model="scope.row.number"
                      v-number="2"
                      placeholder="请输入"
                      :class="
                        scope.row.goodsCode && +scope.row.number === 0
                          ? 'empty-input'
                          : ''
                      "
                      @input="() => calculateAmount(scope)"
                    />
                  </template>
                </template>
              </el-table-column>

              <el-table-column
                prop="price"
                label="单价(元)"
                min-width="130"
                align="right"
              >
                <template #default="scope"> {{ scope.row.price }}</template>
              </el-table-column>

              <el-table-column
                prop="amount"
                label="金额(元)"
                min-width="100"
                align="right"
              >
                <template #default="scope">
                  <div v-if="[3, 4].includes(checkStatus) || canSave">
                    {{ scope.row.amount }}
                  </div>

                  <el-input
                    v-else
                    v-model="scope.row.amount"
                    v-number="2"
                    placeholder="请输入"
                    :class="
                      scope.row.goodsCode && +scope.row.amount === 0
                        ? 'empty-input'
                        : ''
                    "
                    @input="() => calculateAmount(scope)"
                  />
                </template>
              </el-table-column>

              <el-table-column
                prop="remark"
                label="备注"
                min-width="150"
                show-overflow-tooltip
              >
                <template #default="scope">
                  <template v-if="[3, 4].includes(checkStatus) || canSave">{{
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
          <div class="footer-item">记账人：{{ keepAccounts }}</div>
          <div class="footer-item">制单人：{{ createBy }}</div>
        </template>
      </Bill2>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.input-container {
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
  .header {
    padding: 6px 10px;
  }

  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }

  // padding-bottom: 0 !important;
  .footer-border {
    background: #fff !important;
  }

  .empty-input input {
    border-color: rgb(244, 67, 54);
  }
}
</style>
