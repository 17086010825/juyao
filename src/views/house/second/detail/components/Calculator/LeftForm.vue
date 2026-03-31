<!--
 * @Description: 计算器左侧
 * @Date: 2023-03-10 09:28:03
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-03 09:15:09
 * @FilePath: \juyao-business\src\views\house\second\detail\components\Calculator\LeftForm.vue
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import { getLrpConfig } from '@/api/house/rent/detail'
const props = defineProps({
  type: String, //1，按房屋总价 2，按贷款总额
})
const emit = defineEmits(['count'])
const { initEnum, enumMap } = useEnum()
const defaultData = () => {
  return {
    priceTotal: '',
    payments: '',
    loanMoney: '',
    loanRefundType: '',
    yearsEnum: '', //商贷年限
    rate: 0, //LPR利率
    basePoint: 0, //基点
    interestTate: 0, //利率
  }
}
const state = reactive({
  form: defaultData(),
  activeWay: 1,
  LPR: {
    accumulationFundRate: 0,
    commercialLoanRate: 0,
  },
})
const paymentsList = [
  { name: '5%', code: 1 },
  { name: '10%', code: 2 },
  { name: '15%', code: 3 },
  { name: '20%', code: 4 },
  { name: '25%', code: 5 },
  { name: '30%', code: 6 },
  { name: '35%', code: 7 },
  { name: '40%', code: 8 },
  { name: '45%', code: 9 },
  { name: '50%', code: 10 },
  { name: '55%', code: 11 },
  { name: '60%', code: 12 },
  { name: '65%', code: 13 },
  { name: '70%', code: 14 },
  { name: '75%', code: 15 },
  { name: '80%', code: 16 },
  { name: '85%', code: 17 },
  { name: '90%', code: 18 },
  { name: '95%', code: 19 },
  { name: '100%', code: 20 },
]
const rules = {
  loanMoney: [{ required: true, message: '请输入贷款金额', trigger: 'blur' }],
  loanRefundType: [
    { required: true, message: '请选择还款方式', trigger: 'change' },
  ],
  yearsEnum: [{ required: true, message: '请选择贷款年限', trigger: 'change' }],
  interestTate: [{ required: true, message: '请输入利率', trigger: 'blur' }],
}
// 获取百分比下拉
const getPercentage = () => {
  let percentage = 0
  let percentageText
  let percentageMoney
  paymentsList.forEach((i) => {
    percentage = percentage + 0.05
    percentageText = Math.round(percentage * 100)
    percentageMoney = Math.round(Number(state.form.priceTotal) * percentage)
    i.name = percentageText + '%(' + percentageMoney + '万)'
  })
}
// 获取LPR利率
const getLPR = () => {
  getLrpConfig().then((res) => {
    console.log('🚀 ~ file: LeftForm.vue:77 ~ getLrpConfig ~ res:', res)
    state.form.rate = res.data.commercialLoanRate || 0
    state.LPR = res.data
    state.form.interestTate = res.data.commercialLoanRate || 0
  })
}
// 计算利率
const baseBlur = (e) => {
  // console.log('🚀 ~ file: LeftForm.vue:89 ~ baseBlur ~ e:', e)
  // const interestTate = state.form.rate + state.form.basePoint * 0.01
  // console.log(
  //   '🚀 ~ file: LeftForm.vue:91 ~ baseBlur ~ state.form.basePoint * 0.01:',
  //   state.form.basePoint * 0.01,
  //   state.form.rate,
  // )
  // state.form.interestTate = Math.round(interestTate * 100) / 100
  // console.log(
  //   '🚀 ~ file: LeftForm.vue:97 ~ baseBlur ~ Math.floor(interestTate * 100):',
  //   interestTate * 100,
  // )
}

watch(
  () => state.activeWay,
  (nVal) => {
    state.form.rate =
      nVal === 1 ? state.LPR.commercialLoanRate : state.LPR.accumulationFundRate
    state.form.interestTate =
      nVal === 1 ? state.LPR.commercialLoanRate : state.LPR.accumulationFundRate
  },
)

// 计算利率
watch(
  () => state.form.rate,
  (nVal) => {
    console.log('🚀 ~ file: LeftForm.vue:117 ~ nVal:', isNaN(nVal))
    const interestTate = Number(nVal) + Number(state.form.basePoint) * 0.01
    state.form.interestTate = Math.round(interestTate * 100) / 100
  },
)
watch(
  () => state.form.basePoint,
  (nVal) => {
    console.log('🚀 ~ file: LeftForm.vue:124 ~ nVal:', isNaN(nVal))
    if (!isNaN(nVal)) {
      const interestTate = Number(state.form.rate) + Number(nVal) * 0.01
      state.form.interestTate = Math.round(interestTate * 100) / 100
    }
  },
)

initEnum()
getLPR()
</script>
<template>
  <el-form label-width="120px" :model="state.form" :rules="rules">
    <div v-if="type === '1'">
      <el-form-item label="房屋总价">
        <el-input
          v-model="state.form.priceTotal"
          v-number="2"
          @blur="getPercentage"
        >
          <template #append>万</template>
        </el-input>
      </el-form-item>
      <el-form-item label="首付选择">
        <el-select
          style="width: 100%"
          v-model="state.form.payments"
          placeholder="请选择"
          class="hz-w100p"
        >
          <el-option
            v-for="item in paymentsList"
            :key="item.code"
            :label="item.name"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
    </div>
    <el-form-item label="贷款金额" prop="loanMoney">
      <el-input
        v-model="state.form.loanMoney"
        v-number="2"
        placeholder="请输入"
        clearable
      >
        <template #append>万元</template>
      </el-input>
    </el-form-item>
    <el-form-item class="way-form" label="贷款方式">
      <div class="way-box">
        <div
          :class="['commerce', state.activeWay === 1 ? 'actived' : '']"
          @click="state.activeWay = 1"
        >
          商业贷
        </div>
        <div
          :class="['funds', state.activeWay === 2 ? 'actived' : '']"
          @click="state.activeWay = 2"
        >
          公积金贷
        </div>
      </div>
    </el-form-item>
    <el-form-item label="还款方式" prop="loanRefundType">
      <el-radio-group v-model="state.form.loanRefundType">
        <el-radio
          v-for="item in enumMap['LoanRefundTypeEnum']"
          :label="item.code"
          >{{ item.label }}</el-radio
        >
      </el-radio-group>
    </el-form-item>
    <div v-if="state.activeWay === 1">
      <el-form-item label="商贷年限" prop="yearsEnum">
        <el-select
          style="width: 100%"
          v-model="state.form.yearsEnum"
          placeholder="请选择"
          class="hz-w100p"
        >
          <el-option
            v-for="item in enumMap['LoanTermEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="LPR利率">
        <el-input
          v-model="state.form.rate"
          v-number="2"
          placeholder="请输入"
          clearable
        >
          <template #append>%</template>
        </el-input>
      </el-form-item>
      <el-form-item label="基点">
        <el-input
          v-model="state.form.basePoint"
          v-number="2"
          placeholder="请输入"
          @blur="baseBlur"
          clearable
        >
          <template #append>BP‰</template>
        </el-input>
      </el-form-item>
      <el-form-item label="利率">
        <el-input v-model="state.form.interestTate" disabled> </el-input>
      </el-form-item>
    </div>
    <div v-else>
      <el-form-item label="公积金贷款年限">
        <el-select
          style="width: 100%"
          v-model="state.form.yearsEnum"
          placeholder="请选择"
          class="hz-w100p"
        >
          <el-option
            v-for="item in enumMap['LoanTermEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="利率">
        <el-input
          v-model="state.form.interestTate"
          v-number="4"
          placeholder="请输入"
        >
        </el-input>
      </el-form-item>
    </div>
    <div class="btn-box">
      <el-button @click="state.form = defaultData()">清空</el-button>
      <el-button type="primary" @click="emit('count', state.form)"
        >计算</el-button
      >
    </div>
  </el-form>
</template>
<style lang="scss" scoped>
.way-form {
  .way-box {
    width: 100%;
    display: flex;
    justify-content: flex-end;

    .commerce {
      margin-right: 20px;
      cursor: pointer;
    }

    .actived {
      color: rgb(22, 132, 252);
      border-bottom: 2px solid rgb(22, 132, 252);
    }

    .funds {
      cursor: pointer;
    }
  }
}

:deep(.way-form .el-form-item__label) {
  font-weight: bold;
  font-size: 16px;
}
</style>
