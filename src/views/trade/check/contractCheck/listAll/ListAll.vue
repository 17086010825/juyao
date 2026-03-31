<!--
 * @Description: 合同审核列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-25 10:06:32
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable//useList'
import useDialog from '@/hook/useDialog'
import Check from '@/views/trade/check/contractCheck/listAll/components/check/Check.vue'
import ChangeCheck from '@/views/trade/check/contractCheck/listAll/components/check/ChangeCheck.vue'
import OffLineCheck from '@/views/trade/check/contractCheck/listAll/components/check/OffLineCheck.vue'
import BreakOffCheck from '@/views/trade/check/contractCheck/listAll/components/check/BreakOffCheck.vue'
// import SeeDetailCheck from '@/views/trade/check/contractCheck/listAll/components/check/SeeDetailCheck.vue'
import { dealContractChecksPage } from '@/api/trade/Contracts'
import useEnum from '@/hook/useEnum'
const { openDialog, closeDialog, dialog } = useDialog()
const { initEnum, enumMap } = useEnum()
const listQuery = reactive({
  XXXXXXX: '2',
})
const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  onReady,
  maxHeight,
} = useList(dealContractChecksPage, listQuery)

// const {
//   paymentEnum,
//   officeSituationEnum,
//   paymentStatusEnum,
//   // tradePriceEnum,
//   // tradeAreaEnum,
//   keyword,
//   keywordEnum,
//   jumpNew,
// } = usePage()

function openCheck(row) {
  if (row.contractProperty === 1) {
    if (row.draftMethod === 1) {
      openDialog('chcek', row)
    }
    if (row.draftMethod === 2) {
      openDialog('OffLineCheck', row)
    }
  }
  if (row.contractProperty === 2) {
    // 变更审核
    openDialog('ChangeCheck', row)
  }
  if (row.contractProperty === 3) {
    // 解约审核
    openDialog('BreakOffCheck', row)
  }
  // useJump().jumpQuery('tradeSecondHandHouseContractNew', { pageType: 'edit', contractId: row.id })
}
function closeCheck() {
  closeDialog('check')
  closeDialog('ChangeCheck')
  closeDialog('OffLineCheck')
  closeDialog('BreakOffCheck')
  closeDialog('SeeDetailCheck')
}

onSearch()
initEnum()
</script>
<template>
  <div>
    <TableBox
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      :show-setting="false"
      @ready="onReady"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @add="jumpNew" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="编号">
              <div class="flex w-full">
                <el-select
                  v-model="keyword"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in keywordEnum"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <div class="w-full">
                  <el-input
                    v-model="listQuery[keyword]"
                    class="w-full"
                    placeholder="请输入关键字"
                  />
                </div>
              </div>
            </QueryItem>

            <QueryItem label="合同类型">
              <el-select
                v-model="listQuery.XXXXXXX"
                class="w-full"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in paymentEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="交易类型">
              <el-select
                v-model="listQuery.XXXXXXX"
                class="w-full"
                multiple
                placeholder="请选择"
              >
                <el-option
                  v-for="item in officeSituationEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="创建人">
              <el-select
                v-model="listQuery.XXXXXXX"
                style="width: 100%"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in paymentStatusEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="创建时间">
              <el-select
                v-model="listQuery.XXXXXXX"
                style="width: 100%"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in paymentStatusEnum"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="合同性质">
              <el-select class="w-full" v-model="listQuery.contractProperty">
                <el-option
                  v-for="item in enumMap['ContractPropertyEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="成交金额">
              <el-select class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="付款方式">
              <el-select class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="所属部门">
              <el-select class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核人">
              <el-select class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核时间">
              <el-select class="w-full">
                <el-option
                  v-for="item in []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" :max-height="maxHeight">
          <!-- <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width || 100"
          >
            <template #default="{ row }">
              {{ row[item.fieldName] ?? '-' }}
            </template>
          </el-table-column> -->
          <el-table-column
            label="合同编号"
            prop="contractCode"
            min-width="100"
          />
          <el-table-column label="合同类型" prop="contractType" min-width="100">
            <template #default="{ row }">
              {{
                enumMap['ContractTypeEnum'].find(
                  (e) => e.code === row.contractType,
                )?.label
              }}
            </template>
          </el-table-column>
          <el-table-column label="性质" prop="contractProperty" min-width="100">
            <template #default="{ row }">
              {{
                enumMap['ContractPropertyEnum'].find(
                  (e) => e.code === row.contractProperty,
                )?.label
              }}
            </template>
          </el-table-column>
          <el-table-column label="交易编号" prop="dealCode" min-width="100" />
          <el-table-column label="交易类型" prop="dealType" min-width="100">
            <template #default="{ row }">
              {{
                enumMap['DealTypeEnum'].find((e) => e.code === row.dealType)
                  ?.label
              }}
            </template>
          </el-table-column>
          <el-table-column
            label="成交金额(万元)"
            prop="transactionAmount"
            min-width="120"
          />
          <el-table-column
            label="付款方式"
            prop="paymentMethodName"
            min-width="100"
          >
            <template #default="{ row }">
              {{
                enumMap['PayModeSecondDeal']?.find(
                  (e) => e.code === row.paymentMethod,
                )?.label
              }}
            </template>
          </el-table-column>
          <el-table-column
            label="合同创建人"
            prop="makerUserName"
            min-width="100"
          />
          <el-table-column
            label="所属部门"
            prop="makerDeptName"
            min-width="100"
          />
          <el-table-column label="创建时间" prop="makerDate" min-width="100" />

          <el-table-column label="操作" fixed="right" width="80px">
            <template #default="{ row }">
              <el-link type="primary" @click="openCheck(row)">去审核</el-link>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Check
      v-if="dialog['check']"
      title="合同审核"
      :row="dialog['row']"
      page-type="offline"
      @close="closeCheck"
    />
    <OffLineCheck
      v-if="dialog['OffLineCheck']"
      title="合同线下审核"
      :row="dialog['row']"
      @close="closeCheck"
    />
    <BreakOffCheck
      v-if="dialog['BreakOffCheck']"
      title="合同解约审核"
      :row="dialog['row']"
      @close="closeCheck"
    />
    <!-- <SeeDetailCheck v-if="dialog['check']" title="合同审核" :row="dialog['row']" @close="closeCheck" /> -->
    <ChangeCheck
      v-if="dialog['ChangeCheck']"
      title="合同变更审核"
      :row="dialog['row']"
      @close="closeCheck"
    />
  </div>
</template>

<style lang="scss" scoped></style>
