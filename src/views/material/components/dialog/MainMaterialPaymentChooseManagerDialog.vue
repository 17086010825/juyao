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
    <div v-if="[4, 5, 11].includes(data.details.type)">
      <div class="hz-mb10">请选择银行:</div>
      <el-select v-model="cardCode" clearable class="hz-w100p" placeholder="请选择">
        <el-option v-for="item in bankCardList" :key="item.cardCode" :label="item.bankInfo" :value="item.cardCode" />
      </el-select>
      <div v-if="[4].includes(data.details.type)" class="hz-m-col10">请输入付款金额:</div>
      <!--        v-interage="2"-->
      <el-input v-if="[4].includes(data.details.type)" v-model="payNum" placeholder="请输入" />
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
import { mainCarryManagerList, mainPaymentOperation, mainPaymentPayment } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
const getBankListDate = () => ({})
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
  if ([4, 5, 11].includes(props.data.details.type)) {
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
  if (props.data.details.type === 1) {
    if (!data.managerCheckId) {
      return errorMessage('请选择行政经理')
    }
    mainPaymentOperation({
      managerId: data.managerCheckId,
      subType: 1,
      paymentId: props.data.details.id,
    }).then((res) => {
      if (res.code === 200) {
        successMessage('提交成功')
        emit('complete')
      }
    })
  }
  if ([4, 5, 11].includes(props.data.details.type)) {
    if (!data.cardCode) {
      return errorMessage('请选择银行')
    }
    const { payableMoney, type, id, balancePayment } = props.data.details

    const queryData: any = {
      paymentId: id,
      bankCard: (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).cardNum,
      bankName: (data.bankCardList.find((e) => e.cardCode === data.cardCode) || {}).bankInfo,
      bankCode: data.cardCode,
      paymentType: type,
    }
    // 全部
    if (type === 11) {
      queryData.paymentMoney = payableMoney
    }
    // 首款
    if (type === 4) {
      if (data.payNum >= payableMoney) {
        return errorMessage('首款金额不能超出付款总额！！')
      }
      queryData.paymentMoney = data.payNum
    }
    // 尾款
    if (type === 5) {
      queryData.paymentMoney = balancePayment
    }

    ElMessageBox.confirm('是否继续付款?', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        mainPaymentPayment(queryData).then((res) => {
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
