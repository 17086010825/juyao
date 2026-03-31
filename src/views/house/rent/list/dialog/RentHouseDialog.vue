<!--
 * @Description: 二手房源-新增&修改
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-07 19:01:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 08:47:38
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { findTreeNode, formatTelStar } from '@/utils/utils'
import ApartmentForm from '@/views/house/rent/list/components/form/ApartmentForm.vue'
import VillageAndTelRepeatDialog from '@/views/house/rent/list/dialog/VillageAndTelRepeatDialog.vue'
import ApartmentFormStepTwo from '@/views/house/rent/list/components/form/ApartmentFormStepTwo.vue'
import CarPortForm from '@/views/house/rent/list/components/form/CarPortForm.vue'
import useDialog from '@/hook/useDialog'
import useRentHouseDialog from '@/views/house/rent/list/hook/useRentHouseDialog'
import useSubmitHouseForm from '@/views/house/rent/list/hook/useSubmitHouseForm'
import useValidateFormTip from '@/views/house/rent/list/hook/useValidateFormTip'
import { useRentFormStore } from '@/views/house/rent/list/store/useRentFormStore'

const { formConfig, setFormConfig, getAddFormConfig } = useRentFormStore()
const { dialog, openDialog, closeDialog } = useDialog()
const { validateVillageRepeatVBeforeSubmit } = useValidateFormTip()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // add:新增 edit:修改 open-edit:开盘修改
  type: {
    type: String as PropType<'add' | 'edit' | 'open-edit'>,
    required: true,
  },
  // 用途 1:住宅 2：别墅 3：公寓 4：商铺 5：写字楼 8：车位
  purpose: {
    type: Number as PropType<1 | 2 | 3 | 4 | 5 | 8>,
    default: null,
  },
  // 房源id
  houseId: {
    type: String,
    default: null,
  },
  // 小区是否需要更改(仅open-edit生效)
  flagEditVillage: {
    type: Boolean,
    default: false,
  },
  // 座栋是否需要更改(仅open-edit生效)
  flagEditTung: {
    type: Boolean,
    default: false,
  },
})

const title = computed(() => {
  const dict = {
    add: '新增房源',
    edit: '编辑房源',
  }
  return dict[props.type]
})

// 当前步骤
const currentStep = ref(null)
const timestamp = ref(Date.now())
const apartmentFormRef = ref(null)
const carPortFormRef = ref(null)
const apartmentFormStepTwoRef = ref(null)

const { initEnums, enumMap, getHouseDetail, closeRentHouseDialog } =
  useRentHouseDialog()
const { apartmentForm, handleSubmit } = useSubmitHouseForm()

// 1.住宅 2.别墅 3.公寓 4.商铺 5.写字楼 8.车位
const submitForm = async () => {
  const formRef =
    apartmentForm.purpose === 8 ? carPortFormRef : apartmentFormStepTwoRef
  await formRef.value.ref.validate((valid) => {
    if (valid) {
      // 小区方式 1:楼盘字典开启座栋 2:楼盘字典未开启座栋 3：手动录入
      apartmentForm.villageType =
        apartmentForm.inputType === 1 ? 3 : apartmentForm.flagOpenTung ? 1 : 2
      apartmentForm.nameVillage =
        apartmentForm.nameVillage || apartmentForm.address

      // 是否需要验证重盘
      if (formConfig.flagHeavyEdgeVerify) {
        const villageData = {
          id:
            props.type === 'edit' || props.type === 'open-edit'
              ? apartmentForm.id
              : null,
          purpose: apartmentForm.purpose,
          // 1:楼盘字典开启座栋 2:楼盘字典未开启座栋 3：手动录入
          villageType:
            apartmentForm.inputType === 1
              ? 3
              : apartmentForm.flagOpenTung
              ? 1
              : 2,
          codeArea: apartmentForm.codeArea,
          areaName: apartmentForm.areaName,
          nameVillage: apartmentForm.nameVillage || apartmentForm.address,
          tungName: apartmentForm.tungName,
          unitName: apartmentForm.unitName,
          houseName: apartmentForm.houseName,
          phoneList: apartmentForm.contacts?.map((v) => v.contactTel),
        }

        // 校验房源及电话号是否有重复
        validateVillageRepeatVBeforeSubmit(openDialog, villageData, () => {
          // 调用保存
          handleSubmit({
            purpose: props.purpose,
            type: props.type,
            emits,
            openDialog,
          })
        })
      } else {
        // 调用保存
        handleSubmit({
          purpose: props.purpose,
          type: props.type,
          emits,
          openDialog,
        })
      }
    }
  })
}

const handleNext = async () => {
  await apartmentFormRef.value.ref.validate((valid) => {
    if (valid) {
      const villageData = {
        id:
          props.type === 'edit' || props.type === 'open-edit'
            ? apartmentForm.id
            : null,
        purpose: apartmentForm.purpose,
        // 1:楼盘字典开启座栋 2:楼盘字典未开启座栋 3：手动录入
        villageType:
          apartmentForm.inputType === 1
            ? 3
            : apartmentForm.flagOpenTung
            ? 1
            : 2,
        codeArea: apartmentForm.codeArea, // 无
        areaName: apartmentForm.areaName, // 无
        nameVillage: apartmentForm.nameVillage || apartmentForm.address, // 无
        tungName: apartmentForm.tungName,
        unitName: apartmentForm.unitName,
        houseName: apartmentForm.houseName,
        phoneList: apartmentForm.contacts?.map((v) => v.contactTel),
      }

      // 校验房源是否重盘
      validateVillageRepeatVBeforeSubmit(openDialog, villageData, () => {
        // 未重盘进行下一步
        currentStep.value = 2
      })
    }
  })
}

const handlePrev = async () => {
  currentStep.value = 1
}

// 初始化
const init = async () => {
  // 初始化枚举
  await initEnums()

  // 初始化表单逻辑配置(是否需要验重，是否有手动选择小区功能)
  await getAddFormConfig(props.purpose)

  // 用途
  apartmentForm.purpose = props.purpose

  // 步骤表单
  currentStep.value = 1

  // 新增
  if (props.type === 'add') {
    apartmentForm.contacts = [
      {
        key: timestamp.value++,
        ownerRelation: 1,
        contactTel: null,
      },
    ]
  }

  // 编辑
  if (props.type === 'edit') {
    const detailData = await getHouseDetail(props.houseId)
    Object.assign(apartmentForm, detailData)
    // 区域回显
    if (
      apartmentForm.codeRegion ||
      apartmentForm.codeArea ||
      apartmentForm.codeVillage
    ) {
      apartmentForm.area = [
        apartmentForm.codeRegion,
        apartmentForm.codeArea,
        apartmentForm.codeVillage,
      ]
    }

    // 小区方式 1:楼盘字典且开启座栋;2:楼盘字典未开启座栋;3:手动选择小区
    apartmentForm.inputType = apartmentForm.villageType === 3 ? 1 : 0

    // 建造年代回显
    apartmentForm.buildYear = `${apartmentForm.buildYear}`

    // 房源特点格式化
    apartmentForm.labelRecommend = detailData.labelRecommend || []

    // 核心卖点格式化
    apartmentForm.sellPoints = detailData.sellPoints || []
    setFormConfig({ isNextDisabled: false })
  }

  // 开盘编辑
  if (props.type === 'open-edit') {
    const detailData = await getHouseDetail(props.houseId)
    Object.assign(apartmentForm, detailData)

    // 区域回显
    if (
      apartmentForm.codeRegion ||
      apartmentForm.codeArea ||
      apartmentForm.codeVillage
    ) {
      apartmentForm.area = [
        apartmentForm.codeRegion,
        apartmentForm.codeArea,
        apartmentForm.codeVillage,
      ]
    }

    // 变更业主电话默认数据
    apartmentForm.contacts = apartmentForm.contacts.map((v) => ({
      isDisabled: true,
      starTel: formatTelStar(v.contactTel),
      key: timestamp.value++,
      ownerRelation: v.ownerRelation,
      contactTel: v.contactTel,
    }))

    // 录入模式
    // 小区方式 1:楼盘字典且开启座栋;2:楼盘字典未开启座栋;3:手动选择小区
    apartmentForm.inputType = apartmentForm.villageType === 3 ? 1 : 0

    // 建造年代回显
    apartmentForm.buildYear = `${apartmentForm.buildYear}`

    // 房源特点格式化
    apartmentForm.labelRecommend = detailData.labelRecommend || []

    // 核心卖点格式化
    apartmentForm.sellPoints = detailData.sellPoints || []

    setFormConfig({
      // 禁用下一步
      isNextDisabled: false,
      // 小区是否需要更改(仅open-edit生效)
      flagEditVillage: props.flagEditVillage,
      // 座栋是否需要更改(仅open-edit生效)
      flagEditTung: props.flagEditTung,
    })

    console.log('villageType:::>>>>>>>>>', apartmentForm.villageType)
    console.log('formConfig:::::>>>>>>>>>', formConfig)
  }
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeRentHouseDialog(emits)
        }
      "
    >
      <!-- 车位 -->
      <template v-if="props.purpose === 8">
        <CarPortForm
          ref="carPortFormRef"
          v-model="apartmentForm"
          :enums="enumMap"
          :purpose="purpose"
          :type="props.type"
          @linkClose="closeRentHouseDialog(emits)"
        />
      </template>
      <template v-else>
        <!-- 第一步:房源核心信息 -->
        <template v-if="currentStep === 1">
          <ApartmentForm
            v-if="[1, 2, 3, 4, 5].includes(props.purpose)"
            ref="apartmentFormRef"
            v-model="apartmentForm"
            :enums="enumMap"
            :type="props.type"
            :purpose="purpose"
            @linkClose="closeRentHouseDialog(emits)"
          />
        </template>
        <!-- 第二步：基本信息 -->
        <template v-if="currentStep === 2">
          <ApartmentFormStepTwo
            v-if="[1, 2, 3, 4, 5].includes(props.purpose)"
            ref="apartmentFormStepTwoRef"
            v-model="apartmentForm"
            :enums="enumMap"
            :type="props.type"
            :purpose="purpose"
            @linkClose="closeRentHouseDialog(emits)"
          />
        </template>
      </template>

      <template #footer>
        <!-- 车位 -->
        <span v-if="props.purpose === 8" class="dialog-footer">
          <el-button @click="closeRentHouseDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            :disabled="formConfig.isNextDisabled"
            @click="submitForm"
            >保存</el-button
          >
        </span>
        <!-- 住宅、公寓、商铺、别墅、写字楼 -->
        <span v-else class="dialog-footer">
          <el-button @click="closeRentHouseDialog(emits)">取消</el-button>
          <el-button
            v-if="currentStep === 1"
            :loading="loading"
            type="primary"
            :disabled="formConfig.isNextDisabled"
            @click="handleNext"
            >下一步</el-button
          >
          <el-button
            v-if="currentStep === 2"
            :loading="loading"
            type="primary"
            @click="handlePrev"
            >上一步</el-button
          >
          <el-button
            v-if="currentStep === 2"
            :loading="loading"
            type="primary"
            @click="submitForm"
            >保存</el-button
          >
        </span>
      </template>
    </el-dialog>

    <!-- 校验房源及电话号是否有重复 -->
    <VillageAndTelRepeatDialog
      v-if="dialog[`VillageAndTelRepeatDialog`]"
      :type="dialog.row.heavyEdgeType"
      :count="dialog.row.failCount"
      :house-id="dialog.row.houseId"
      :code-deal="dialog.row.heavyEdgeCodeDeal"
      :is-repetition="dialog.row.flagPhoneRepetition"
      :contacts="dialog.row.contacts"
      @close="closeDialog('VillageAndTelRepeatDialog')"
      @linkClose="closeRentHouseDialog(emits)"
    />
  </div>
</template>

<style lang="scss" scoped></style>
