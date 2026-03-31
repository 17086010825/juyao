<template>
  <el-dialog v-if="data.visible" v-model="visible" width="500px" :before-close="onClose" title="审核">
    <div v-if="data.details.type === 1">
      <div class="hz-mb10">请选择行政经理</div>
      <el-select v-model="managerCheckId" class="hz-w100p" placeholder="请选择" clearable>
        <el-option
          v-for="item in managerList"
          :key="item.managerCheckId"
          :value="item.managerCheckId"
          :label="item.managerCheckName"
        />
      </el-select>
    </div>
    <div v-if="[3].includes(data.details.type)">
      <div class="hz-mb10">请选择银行:</div>
      <el-select v-model="cardCode" clearable class="hz-w100p" placeholder="请选择">
        <el-option v-for="item in bankCardList" :key="item.cardCode" :label="item.bankInfo" :value="item.cardCode" />
      </el-select>
    </div>
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {
  mainCarryManagerList,
  mainPaymentOperation,
  mainPaymentPayment,
  returnPaymentChangeStatus,
  returnPaymentMakePayment,
} from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { getHexAuth } from '@/utils/material/utils'
const getBankListDate = () => ({})

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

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

const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})
const { managerCheckId, managerList, cardCode, bankCardList, payNum } = toRefs(data)

function onCreated() {
  getData()
}
onCreated()

async function getData() {
  if (props.data.details.type === 1) {
    const res = await mainCarryManagerList(undefined)
    if (res.code === 200) {
      data.managerList = res.data
    }
  }
  if ([3].includes(props.data.details.type)) {
    const res = await getBankListDate()
    if (res.code === 200) {
      data.bankCardList = res.data
      console.log(data.bankCardList)
    }
  }
}

function onClose() {
  emit('close')
}

function onSubmit() {
  if (props.data.details.type === 1) {
    if (!data.managerCheckId) {
      return errorMessage('请选择行政经理')
    }
    returnPaymentChangeStatus({
      managerId: data.managerCheckId,
      status: 1,
      paymentId: props.data.details.id,
    }).then((res) => {
      if (res.code === 200) {
        successMessage('提交成功')
        emit('complete')
      }
    })
  }
  if ([3].includes(props.data.details.type)) {
    if (!data.cardCode) {
      return errorMessage('请选择银行')
    }
    const { id } = props.data.details
    const queryData = {
      id,
      bankCard: (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).cardNum,
      bankName: (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).bankInfo,
      bankCode: data.cardCode,
    }

    returnPaymentMakePayment(queryData).then((res) => {
      if (res.code === 200) {
        successMessage('收款成功')
        emit('complete')
      }
    })
  }
}
</script>
