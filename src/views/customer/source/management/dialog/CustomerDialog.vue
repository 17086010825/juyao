<!--
 * @Description: 新增&&编辑 客源信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-02 10:01:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 14:59:07
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import CustomerInfoForm from '@/views/customer/source/management/component/form/CustomerInfoForm.vue'
import NewDemandForm from '@/views/customer/source/management/component/form/NewDemandForm.vue'
import SecondDemandForm from '@/views/customer/source/management/component/form/SecondDemandForm.vue'
import RentDemandForm from '@/views/customer/source/management/component/form/RentDemandForm.vue'
import FinancialDemandForm from '@/views/customer/source/management/component/form/FinancialDemandForm.vue'
import FitmentDemandForm from '@/views/customer/source/management/component/form/FitmentDemandForm.vue'
import useCustomerDialog from '@/views/customer/source/management/hook/useCustomerDialog'
import useDemandSubmitForm from '@/views/customer/source/management/hook/useDemandSubmitForm'

const {
  customerInfoForm,
  newDemandForm,
  secondDemandForm,
  rentDemandForm,
  financialDemandForm,
  fitmentDemandForm,
  handleSubmit,
} = useDemandSubmitForm()
const emits = defineEmits(['close', 'submit'])
const { enumMap, initEnums, closeCustomerDialog, requestCustomerDemandInfo, requestCustomerInfo } = useCustomerDialog()
const timestamp = ref(Date.now())
const customerInfoFormRef = ref(null)
const newDemandFormRef = ref(null)
const secondDemandFormRef = ref(null)
const rentDemandFormRef = ref(null)
const financialDemandFormRef = ref(null)
const fitmentDemandFormRef = ref(null)

const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    default: null,
  },
  //  1:买新房 2:买二手 3:租房 4:金融 5:装修
  demandType: {
    type: Number as PropType<1 | 2 | 3 | 4 | 5>,
    default: null,
  },
  // 新增or修改
  type: {
    type: String as PropType<'add-customer' | 'add-demand' | 'edit-customer' | 'edit-demand'>,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    default: null,
  },
})

// 当前步骤
const currentStep = ref(null)
const handleNext = async () => {
  await customerInfoFormRef.value.ref.validate((valid) => {
    if (valid) {
      currentStep.value = 2
    }
  })
}

const handlePrev = async () => {
  currentStep.value = 1
}

const title = computed(() => {
  const dict = {
    'add-customer': '新增客源',
    'add-demand': '新增需求',
    'edit-customer': '编辑客源',
    'edit-demand': '编辑需求',
  }
  return dict[props.type]
})

// 1.新增客源（客源加需求） 2.新增需求（客源详情中）3.编辑客源信息（客源详情中）4.编辑需求信息（客源详情中）
const submitForm = async () => {
  let remandRef = null
  switch (customerInfoForm.demandType) {
    // 新房
    case 1:
      remandRef = newDemandFormRef
      break
    // 二手
    case 2:
      remandRef = secondDemandFormRef
      break
    // 租房
    case 3:
      remandRef = rentDemandFormRef
      break
    //金融
    case 4:
      remandRef = financialDemandFormRef
      break
    // 装修
    case 5:
      remandRef = fitmentDemandFormRef
      break
  }
  console.log('remandRef:::', remandRef)

  handleSubmit({
    type: props.type,
    guestId: props.guestId,
    demandId: props.demandId,
    demandType: customerInfoForm.demandType,
    customerRef: customerInfoFormRef,
    remandRef,
    emits,
  })
}

// 初始化
const init = async () => {
  await initEnums()
  // 新增客源+需求
  if (props.type === 'add-customer') {
    currentStep.value = 1
    customerInfoForm.demandType = props.demandType
    customerInfoForm.guestTelList = [
      {
        key: timestamp.value++,
        guestRelationType: 1,
        guestTel: null,
      },
    ]
  }

  // 新增需求
  if (props.type === 'add-demand') {
    currentStep.value = 2
    customerInfoForm.demandType = props.demandType
  }

  // 编辑客源信息
  if (props.type === 'edit-customer') {
    currentStep.value = 1
    customerInfoForm.demandType = props.demandType
    const data = await requestCustomerInfo(props.guestId)
    Object.assign(customerInfoForm, data)

    if (data.guestTel?.length > 0) {
      customerInfoForm.guestTelList = data.guestTel.map((v) => ({
        key: timestamp.value++,
        guestRelationType: v.guestRelationType,
        guestTel: v.guestTel,
      }))
    }
  }

  // 编辑需求
  if (props.type === 'edit-demand') {
    currentStep.value = 2
    customerInfoForm.demandType = props.demandType
    const data = await requestCustomerDemandInfo(props.demandType, props.demandId)

    switch (props.demandType) {
      // 买新房
      case 1:
        Object.assign(newDemandForm, data)
        newDemandForm.expectAreaCodes = data.areaCodesList
        break
      // 买二手
      case 2:
        Object.assign(secondDemandForm, data)
        secondDemandForm.expectAreaCodes = data.areaCodesList
        break
      // 租房
      case 3:
        Object.assign(rentDemandForm, data)
        rentDemandForm.expectAreaCodes = data.areaCodesList
        break
      // 金融
      case 4:
        Object.assign(financialDemandForm, data)
        break
      // 装修
      case 5:
        Object.assign(fitmentDemandForm, data)
        fitmentDemandForm.expectAreaCodes = data.areaCodesList
        break
    }
  }
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="960px" :title="title" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeCustomerDialog(emits)
        }
      ">
      <!-- 第一步:客源信息 -->
      <CustomerInfoForm v-if="currentStep === 1" ref="customerInfoFormRef" :enums="enumMap" :form="customerInfoForm"
        :type="props.type" />

      <!-- 第二步：需求信息 -->
      <template v-if="currentStep === 2">
        <!-- 买新房 -->
        <NewDemandForm v-if="customerInfoForm.demandType === 1" ref="newDemandFormRef" :enums="enumMap"
          :form="newDemandForm" />

        <!-- 买二手 -->
        <SecondDemandForm v-if="customerInfoForm.demandType === 2" ref="secondDemandFormRef" :enums="enumMap"
          :form="secondDemandForm" />

        <!-- 租赁 -->
        <RentDemandForm v-if="customerInfoForm.demandType === 3" ref="rentDemandFormRef" :enums="enumMap"
          :form="rentDemandForm" />

        <!-- 金融 -->
        <FinancialDemandForm v-if="customerInfoForm.demandType === 4" ref="financialDemandFormRef" :enums="enumMap"
          :form="financialDemandForm" />

        <!-- 装修 -->
        <!-- <FitmentDemandForm v-if="customerInfoForm.demandType === 5" ref="fitmentDemandFormRef" :enums="enumMap" :form="fitmentDemandForm" /> -->
      </template>
      <template #footer>
        <!-- 客源列表-新增客源信息 -->
        <span v-if="props.type === 'add-customer'" class="dialog-footer">
          <el-button v-if="currentStep === 1" @click="closeCustomerDialog(emits)">取消</el-button>
          <el-button v-if="currentStep === 1" type="primary" @click="handleNext">下一步</el-button>
          <el-button v-if="currentStep === 2" type="primary" @click="handlePrev">上一步</el-button>
          <el-button v-if="currentStep === 2" :loading="loading" type="primary" @click="submitForm">保存</el-button>
        </span>
        <!-- 客源详情-编辑客源信息 -->
        <span v-else-if="props.type === 'edit-customer'" class="dialog-footer">
          <el-button @click="closeCustomerDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">保存</el-button>
        </span>

        <!-- 客源详情-新增需求 -->
        <span v-else-if="props.type === 'add-demand'" class="dialog-footer">
          <el-button @click="closeCustomerDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">保存</el-button>
        </span>

        <!-- 客源详情-编辑需求 -->
        <span v-else class="dialog-footer">
          <el-button @click="closeCustomerDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
