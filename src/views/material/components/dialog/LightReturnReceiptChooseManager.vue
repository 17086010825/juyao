<!--
 * @Description: 轻辅退料收款单 提交弹窗
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <el-dialog
    v-if="$props.data.visible"
    :model-value="$props.data.visible"
    width="500px"
    :before-close="onClose"
    title="审核"
  >
    <div v-if="$props.data.details.type === 0">
      <div class="hz-mb10">请选择行政经理</div>
      <el-select v-model="managerCheckId" class="hz-w100p" placeholder="请选择" clearable>
        <el-option
          v-for="item in $props.data.details.jobList || []"
          :key="item.userId"
          :value="item.userId"
          :label="item.userName"
        />
      </el-select>
    </div>
    <div v-if="[7].includes($props.data.details.type)">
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

<script lang="ts" setup>
import { decorationOtherRetPaymentCheckButtonBusiness } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { errorMessage, successMessage } from '@/utils/message'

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
const { managerCheckId, managerList, cardCode, bankCardList, payNum } = toRefs(data)
function onCreated() {
  getData()
}
onCreated()

async function getData() {
  if (props.data.details.type === 7) {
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
N

function onSubmit() {
  const detail = props.data.details
  const formData: any = {
    otherCode: detail.otherCode,
    buttonType: detail.type,
    dealCode,
    type,
  }
  // 提交
  if (detail.type === 0) {
    if (!data.managerCheckId) {
      return errorMessage('请选择行政经理')
    }
    formData.adminManagerId = data.managerCheckId
    formData.adminManagerName = (detail.jobList.find((e) => e.userId === data.managerCheckId) || {}).userName
  }
  // 收款
  if (detail.type === 7) {
    if (!data.cardCode) {
      return errorMessage('请选择银行')
    }
    formData.payBankName = (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).bankInfo
    formData.payBankCode = data.cardCode
  }

  decorationOtherRetPaymentCheckButtonBusiness(formData).then((res) => {
    if (res.code === 200) {
      successMessage('操作成功')
      emit('complete')
    }
  })
}
</script>
