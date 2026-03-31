<template>
  <el-dialog
    v-if="$props.data.visible"
    width="500px"
    :model-value="$props.data.visible"
    :before-close="onClose"
    title="审核"
  >
    <div v-if="$props.data.details.type === 0">
      <div class="hz-mb10">请选择行政经理</div>
      <el-select v-model="managerCheckId" class="hz-w100p" placeholder="请选择" clearable>
        <el-option v-for="item in managerList" :key="item.userId" :value="item.userId" :label="item.userName" />
      </el-select>
    </div>
    <div v-if="[5, 6, 7].includes($props.data.details.type)">
      <div class="hz-mb10">请选择银行:</div>
      <el-select v-model="cardCode" clearable class="hz-w100p" placeholder="请选择">
        <el-option v-for="item in bankCardList" :key="item.cardCode" :label="item.bankInfo" :value="item.cardCode" />
      </el-select>
      <div v-if="[5].includes($props.data.details.type)" class="hz-m-col10">请输入付款金额:</div>
      <!--      v-interage="2"-->

      <el-input v-if="[5].includes($props.data.details.type)" v-model="payNum" placeholder="请输入" />
    </div>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import { decorationOtherPaymentExamineState } from '@/api/renovation'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
const getBankListDate = () => ({})

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()
const type2 = type
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  managerCheckId: '',
  managerList: [],
  cardCode: '',
  bankCardList: [],
  payNum: '',
})
const { managerCheckId, managerList, cardCode, bankCardList, payNum } = toRefs(data)
function onCreated() {
  getData()
}
onCreated()

async function getData() {
  if (props.data.details.type === 0) {
    data.managerList = props.data.details.jobList
  }
  if ([5, 6, 7].includes(props.data.details.type)) {
    const res = await getBankListDate()
    if (res.code === 200) {
      data.bankCardList = res.data
    }
  }
}

function onClose() {
  emit('close')
}

function onSubmit() {
  if (props.data.details.type === 0) {
    if (!data.managerCheckId) {
      return errorMessage('请选择行政经理')
    }
    decorationOtherPaymentExamineState({
      adminManagerId: data.managerCheckId,
      adminManagerName: (props.data.details.jobList.find((e) => e.adminManagerId === data.managerCheckId) || {})
        .adminManagerName,
      dealCode,
      otherCode: props.data.details.otherCode,
      stateType: 0,
      type: type2,
    }).then((res) => {
      if (res.code === 200) {
        successMessage('提交成功')
        emit('complete')
      }
    })
  }
  if ([5, 6, 7].includes(props.data.details.type)) {
    if (!data.cardCode) {
      return errorMessage('请选择银行')
    }
    console.log(props.data.details)
    const queryData: any = {
      payBankName: (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).bankInfo,
      payBankCode: data.cardCode,
      dealCode,
      otherCode: props.data.details.otherCode,
      stateType: props.data.details.type,
      type: type2,
    }
    const type = props.data.details.type
    // 全部
    // if (type === 7) {
    // }
    // 首款
    if (type === 5) {
      if (
        Number(data.payNum) + Number(props.data.details.deductionAmount) + Number(props.data.details.roundAmount) >
        Number(props.data.details.totalAmount)
      ) {
        return errorMessage('首款金额和抹零扣款之和不能超出付款总额！')
      }
      queryData.downPayment = data.payNum
    }
    // 尾款
    if (type === 6) {
      // data.paymentMoney = balancePayment
    }

    this.$confirm('是否继续付款?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        decorationOtherPaymentExamineState(queryData).then((res) => {
          if (res.code === 200) {
            successMessage('付款成功')
            emit('complete')
          }
        })
      })
      .catch(() => ({}))
  }
}
</script>
