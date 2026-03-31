<!--
 * @Description: 新增房源：车位
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-15 10:25:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 16:54:07
-->
<script setup lang="ts">
import useRules from '@/hook/useRules'
import useRequired from '@/hook/useRequired'
import useDialog from '@/hook/useDialog'
import * as api from '@/api/house/second/list'
import { findTreeNode } from '@/utils/utils'
import { checkChinese, checkContinueCharacter, checkTelRequired, checkedTwoMix } from '@/utils/form'
import useFormCommon from '@/views/house/second/list/hook/useFormCommon'
import useValidateFormTip from '@/views/house/second/list/hook/useValidateFormTip'
import { useSecondFormStore } from '@/views/house/second/list/store/useSecondFormStore'
import CheckTungDialog from '@/dialog/CheckTungDialog.vue'
import VillageMapDialog from '@/views/house/second/list/dialog/VillageMapDialog.vue'
import SecondHouseTipDialog from '@/views/house/second/list/dialog/SecondHouseTipDialog.vue'
import SelectTitleTemplateDialog from '@/views/house/second/list/dialog/SelectTitleTemplateDialog.vue'

const formRule = useRules()
const { requiredForm, initRequired } = useRequired()
const emits = defineEmits(['linkClose', 'update:modelValue'])
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 用途
  purpose: {
    type: Number,
    required: true,
  },
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 新增or修改
  type: {
    type: String as PropType<'add' | 'edit' | 'open-edit'>,
    required: true,
  },
})
const formState = ref(null)
const formRef = ref(null)
const timestamp = ref(Date.now())
const houseTypeEnum = ref([])
const purposeDict = {
  1: '公寓',
  2: '别墅',
  3: '公寓',
  4: '商铺',
  5: '写字楼',
  8: '车位',
}

const { formConfig, setFormConfig } = useSecondFormStore()
const { dialog, openDialog, closeDialog } = useDialog()
const { validateAreaRangeByManual, validateHouseContact } = useValidateFormTip()
const {
  initLayout,
  handleAddTel,
  handleDeleteTel,
  handleAddByMap,
  handleSubmitVillageMap,
  handleFormatAreaData,
  handleSubmitCheckTungDialog,
  clearFormFieldsByDictionary,
} = useFormCommon(formState, formConfig, timestamp, openDialog, closeDialog)

const initHouseTypeEnum = async () => {
  const res: any = await api.getHouseTypesByPurpose({ type: 'houseTypeEnum', purpose: props.purpose })
  houseTypeEnum.value = res.data || []
}

const init = async () => {
  formState.value = props.modelValue
  initLayout()
  await initHouseTypeEnum()
  await initRequired(props.type === 'add' ? 'second_parking' : 'second_edit_parking')
}
init()

// 前端根据回显的小区，在区域树中实时判断是否开启座栋(后端不返回flagOpenTung字段)
const handleFindTungRealTime = (tree) => {
  const treeNode = findTreeNode(tree, props.modelValue.codeVillage, 'code')
  if (treeNode) {
    formState.value.flagOpenTung = treeNode.flagOpenTung
  }
}

const enumMap = computed(() => {
  return props.enums || {}
})

const handleSelectTemplate = (template) => {
  formState.value.title = template
  closeDialog('SelectTitleTemplateDialog')
}

// 打印测试日志
watch(
  () => formConfig,
  (nVal) => {
    console.log(
      `%c
    ${purposeDict[formConfig.purpose]}配置情况:
    配置情况:开启手动选择小区?${formConfig.flagHand};
    开启重盘校验?${formConfig.flagHeavyEdgeVerify};
    是否开启公盘?${formConfig.isPublicEnable};
    是否开启私盘?${formConfig.isPrivateEnable};
    公盘最大数量?${formConfig.publicMax};
    私盘最大数量?${formConfig.privateMax};
    是否验重?${formConfig.flagHeavyEdgeVerify};
    是否可以手动添加小区?${formConfig.flagHand};
    是否禁用下一步?${formConfig.isNextDisabled};
    小区是否需要更改?${formConfig.flagEditVillage};
    座栋是否需要更改?${formConfig.flagEditTung};`,
      'background: #222; color: #bada55'
    )
  },
  { deep: true }
)

// formState双向绑定
watch(
  () => formState.value,
  (nVal) => {
    emits('update:modelValue', formState.value)
  },
  { deep: true }
)

// 手动添加小区：校验是否在所属商圈范围内
watch(
  () => formState.value.address,
  async (nVal) => {
    if (nVal && formConfig.flagHand && formState.value.inputType === 1) {
      const data = await validateAreaRangeByManual(openDialog, {
        positionX: formState.value.coordX,
        positionY: formState.value.coordY,
        villageName: formState.value.address,
      })

      // 若小区在所在商圈内，则记录行政区和商圈信息
      if (data) {
        formState.value.codeArea = data?.codeArea
        formState.value.areaName = data?.areaName
        formState.value.codeRegion = data?.codeRegion
        formState.value.regionName = data?.regionName
      }

      // 更改下一步禁用状态
      setFormConfig({ isNextDisabled: !data })
    }
  }
)

// 录入模式改变时，清空楼盘字典中的表单数据
watch(
  () => formState.value.inputType,
  async (nVal) => {
    // 未开启手动选择小区
    if (!formConfig.flagHand) {
      return
    }

    // 清空从楼盘字典带过来的数据
    if (nVal === 0 || nVal === 1) {
      clearFormFieldsByDictionary()
    }
  }
)

// 根据售价和建筑面积计算均价
watchEffect(() => {
  // 根据售价和建筑面积计算均价
  if (formState.value.buildArea && formState.value.priceSell) {
    formState.value.priceAverage = ((formState.value.priceSell * 10000) / formState.value.buildArea).toFixed(0)
  }
})

// 是否展示资源设置选项
const showIfPublicField = computed(() => {
  return formConfig.isPrivateEnable && formConfig.isPublicEnable
})

//  区域(下拉选)是否禁用
const isAreaSearchDisabled = computed(() => {
  return !formConfig.flagEditVillage
})

// 展示开盘修改区域下拉框
const showOpenEditVillageSelect = computed(() => {
  return formState.value.inputType === 0 || (formState.value.inputType === 1 && formConfig.flagEditVillage)
})

// 展示开盘修改区域下输入框
const showOpenEditVillageInput = computed(() => {
  return formState.value.inputType === 1 && !formConfig.flagEditVillage
})

// 资源设置：公盘、私盘的数量上限提示信息
const tipText = computed(() => {
  let text = ''
  if (formConfig.isPrivateCount === 0) {
    text = `私盘数量已达上限(${formConfig.privateMax}套)`
  }
  if (formConfig.isPublicCount === 0) {
    text = `公盘数量已达上限(${formConfig.publicMax}套)`
  }
  return text
})

defineExpose({
  ref: formRef,
})
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <!-- <TitleBar v-if="showIfPublicField"><template #title>基本信息</template></TitleBar> -->
    <el-row>
      <el-col :span="24">
        <el-form-item v-if="showIfPublicField" label="资源设置" prop="ifPublic"
          :rules="formRule.radioRule({ required: requiredForm?.ifPublic, message: '请选择资源设置' })">
          <el-radio-group v-model="formState.ifPublic">
            <el-radio :label="1">私盘</el-radio>
            <el-radio :label="2">公盘</el-radio>
          </el-radio-group>
          <span v-if="tipText" class="jy-bg-red">{{ tipText }}</span>
        </el-form-item>
      </el-col>
    </el-row>
    <TitleBar><template #title>业主信息</template></TitleBar>
    <el-row>
      <el-col :span="12">
        <el-form-item label="姓名" prop="contactName" :rules="
          formRule.chineseRule({ required: requiredForm?.contactName, min: 2, max: 50, message: '请输入业主姓名' })
        ">
          <el-input v-model="formState.contactName" placeholder="请输入业主姓名" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="性别" prop="contactSex" :rules="
          formRule.radioRule({ required: requiredForm?.contactSex, message: '请选择性别' })
        ">
          <el-radio-group v-model="formState.contactSex">
            <el-radio :label="2">男</el-radio>
            <el-radio :label="1">女</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
    <!-- 仅新增展示 -->
    <el-row v-if="props.type === 'add'">
      <el-col v-for="(item, index) in formState.contacts" :key="item.key" :span="12" class="more-floor-box">
        <el-form-item :key="item.key" label="电话" :prop="'contacts.' + index + '.contactTel'"
          :rules="formRule.telRule({ required: requiredForm?.contacts })">
          <div class="tel-wrap">
            <div class="tel-input">
              <el-select v-model="formState.contacts[index].ownerRelation" style="width: 100px">
                <el-option label="本人" :value="1" />
                <el-option label="配偶" :value="2" />
                <el-option label="亲属" :value="3" />
                <el-option label="朋友" :value="4" />
                <el-option label="授权委托人" :value="5" />
              </el-select>
              <el-input v-model="formState.contacts[index].contactTel" placeholder="请输入客户电话" style="width: 180px"
                @change="validateHouseContact($event, openDialog)" />
            </div>
            <div class="tel-btn-wrap">
              <el-button v-if="formState.contacts.length > 1 && index > 0" type="danger" circle
                @click="handleDeleteTel(index)">
                <IconifyIconOffline icon="minus" />
              </el-button>
              <el-button v-if="index === formState.contacts.length - 1 && formState.contacts.length < 5" type="primary"
                circle @click="handleAddTel">
                <IconifyIconOffline icon="plus" />
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <!-- 仅开盘展示 -->
    <el-row v-if="props.type === 'open-edit'">
      <el-col v-for="(item, index) in formState.contacts" :key="item.key" :span="12" class="more-floor-box">
        <el-form-item :key="item.key" label="电话" :prop="'contacts.' + index + '.contactTel'"
          :rules="formRule.telRule({ required: requiredForm?.contacts })">
          <div class="tel-wrap">
            <div class="tel-input">
              <el-select v-model="formState.contacts[index].ownerRelation"
                :disabled="formState.contacts[index].isDisabled" style="width: 100px">
                <el-option label="本人" :value="1" />
                <el-option label="配偶" :value="2" />
                <el-option label="亲属" :value="3" />
                <el-option label="朋友" :value="4" />
                <el-option label="授权委托人" :value="5" />
              </el-select>
              <!-- 原业主电话 -->
              <template v-if="formState.contacts[index].isDisabled">
                <el-input v-model="formState.contacts[index].starTel" style="width: 180px" :disabled="true" />
              </template>
              <!-- 新增电话 -->
              <template v-else>
                <el-input v-model="formState.contacts[index].contactTel" placeholder="请输入客户电话" style="width: 180px"
                  @change="validateHouseContact($event, openDialog)" />
              </template>
            </div>
            <div class="tel-btn-wrap">
              <el-button v-if="formState.contacts[index].isDisabled || (formState.contacts.length > 1 && index > 0)"
                type="danger" circle @click="handleDeleteTel(index)">
                <IconifyIconOffline icon="minus" />
              </el-button>
              <el-button v-if="index === formState.contacts.length - 1 && formState.contacts.length < 5" type="primary"
                circle @click="handleAddTel">
                <IconifyIconOffline icon="plus" />
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <TitleBar><template #title>基本信息</template></TitleBar>
    <el-row>
      <el-col v-if="formConfig.flagHand && type !== 'open-edit'" :span="24">
        <el-form-item label="录入模式" prop="inputType" :rules="formRule.radioRule({ required: true, message: '请选择录入模式' })">
          <el-radio-group v-model="formState.inputType">
            <el-radio :label="0">楼盘字典</el-radio>
            <el-radio :label="1" :disabled="!formState.address">手动录入</el-radio>
          </el-radio-group>
          <div style="padding-left: 10px">
            <span>(如果找不到您要录入的小区,可点击</span>
            <el-button link type="primary" @click="handleAddByMap">{{
              formState.coordX ? '重选选择' : '手动添加'
            }}</el-button>
            <span>小区完成录入)</span>
          </div>
        </el-form-item>
      </el-col>
      <!-- 开盘修改 -->
      <template v-if="props.type === 'open-edit'">
        <!-- 从楼盘字典选择 -->
        <el-col v-if="showOpenEditVillageSelect" :span="12">
          <el-form-item label="区域" prop="area"
            :rules="formRule.selectRule({ required: requiredForm?.nameVillage, message: '请选择' })">
            <AreaSearch v-model="formState.area" :has-format="true" :is-init-test="true" input-width="200px"
              :disabled="isAreaSearchDisabled" @format="handleFormatAreaData" @ready="handleFindTungRealTime" />
            <span v-if="formConfig.flagEditVillage" class="jy-font-color-red">小区名称与楼盘字典不符,请重新选择小区</span>
          </el-form-item>
        </el-col>
        <!-- 手动选择小区 -->
        <el-col v-if="showOpenEditVillageInput" :span="12">
          <el-form-item label="小区名称" prop="address"
            :rules="formRule.textRule({ required: requiredForm?.nameVillage, message: '请输入小区名称' })">
            <el-input v-model="formState.address" :disabled="true" placeholder="手动输入小区地址" />
          </el-form-item>
        </el-col>
      </template>
      <!-- 新增&修改 -->
      <template v-if="['add', 'edit'].includes(props.type)">
        <!-- 从楼盘字典选择 -->
        <el-col v-if="formState.inputType === 0" :span="12">
          <el-form-item label="区域" prop="area"
            :rules="formRule.selectRule({ required: requiredForm?.nameVillage, message: '请选择' })">
            <AreaSearch v-model="formState.area" :has-format="true" :is-init-test="true" input-width="200px"
              @format="handleFormatAreaData" @ready="handleFindTungRealTime" />
          </el-form-item>
        </el-col>
        <!-- 手动选择小区 -->
        <el-col v-if="formState.inputType === 1" :span="12">
          <el-form-item label="小区名称" prop="address"
            :rules="formRule.textRule({ required: requiredForm?.nameVillage, message: '请输入小区名称' })">
            <el-input v-model="formState.address" placeholder="手动输入小区地址" />
          </el-form-item>
        </el-col>
      </template>

      <el-col :span="12">
        <el-form-item label="房屋类型" prop="houseType" :rules="formRule.selectRule({ required: requiredForm?.address })">
          <el-select v-model="formState.houseType" placeholder="请选择" filterable class="jy-el-select">
            <el-option v-for="item in houseTypeEnum" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="建筑面积" prop="buildArea"
          :rules="formRule.numberRule({ required: requiredForm?.buildArea, message: '请输入建筑面积' })">
          <el-input v-model="formState.buildArea" v-number="2" placeholder="请输入建筑面积">
            <template #append>㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="售价" prop="priceSell" :rules="
          formRule.mixRule({
            required: requiredForm?.priceSell,
            message: '请输入',
            minField: 'priceSellMin',
            maxField: 'priceSell',
            formRef: formRef,
            form: formState,
            minAndMaxMsg: '底价不能大于售价',
          })
        ">
          <el-input v-model="formState.priceSell" v-number="1" placeholder="请输入">
            <template #append>万元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="单价" prop="priceAverage">
          <el-input v-model="formState.priceAverage" v-number="1" disabled placeholder="请输入">
            <template #append>元/㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="底价" prop="priceSellMin" :rules="
          formRule.mixRule({
            required: requiredForm?.priceSell,
            message: '请输入',
            minField: 'priceSellMin',
            maxField: 'priceSell',
            formRef: formRef,
            form: formState,
            minAndMaxMsg: '底价不能大于售价',
          })
        ">
          <el-input v-model="formState.priceSellMin" v-number="2" placeholder="请输入底价">
            <template #append>万元</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房源税费" prop="housingTaxation"
          :rules="formRule.selectRule({ required: requiredForm?.housingTaxation, message: '请选择房源税费' })">
          <el-select v-model="formState.housingTaxation" placeholder="请选择房源税费" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['HouseHousingTaxationEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="是否抵押" prop="pledgeStatus"
          :rules="formRule.selectRule({ required: requiredForm?.pledgeStatus, message: '请选择是否抵押' })">
          <el-select v-model="formState.pledgeStatus" placeholder="请选择是否抵押" filterable class="jy-el-select">
            <el-option label="否" :value="0" />
            <el-option label="是" :value="1" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="付款方式" prop="payModeSecond"
          :rules="formRule.selectRule({ required: requiredForm?.payModeSecond, message: '请选择付款方式' })">
          <el-select v-model="formState.payModeSecond" placeholder="请选择付款方式" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['pay_mode_second']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="看房方式" prop="watchMode"
          :rules="formRule.selectRule({ required: requiredForm?.watchMode, message: '请选择看房方式' })">
          <el-select v-model="formState.watchMode" placeholder="请选择看房方式" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['HouseSecondWatchModeEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="20">
        <el-form-item label="房源标题" prop="title"
          :rules="formRule.houseTemplateTitle({ required: requiredForm?.title, message: '请输入房源标题' })">
          <el-input v-model="formState.title" placeholder="请输入房源标题" />
        </el-form-item>
      </el-col>
      <el-col :span="4">
        <el-button type="primary" class="jy-margin-l10"
          @click="openDialog('SelectTitleTemplateDialog', { ...formState })">选择模板</el-button>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24">
        <el-form-item label="备注" prop="remark" :rules="
          formRule.textLenRule({
            required: requiredForm?.remark,
            message: '请输入备注',
            min: 1,
            max: 1000,
          })">
          <el-input v-model="formState.remark" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" show-word-limit
            maxlength="1000" placeholder="请输入备注" style="width: 100%" />
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 提示信息 -->
    <SecondHouseTipDialog v-if="dialog[`SecondHouseTipDialog`]" :msg="dialog.row.msg"
      @close="closeDialog('SecondHouseTipDialog')" />

    <!-- 地图找小区 -->
    <VillageMapDialog v-if="dialog[`VillageMapDialog`]" @close="closeDialog('VillageMapDialog')"
      @submit="handleSubmitVillageMap" />

    <!-- 选择座栋 -->
    <CheckTungDialog v-if="dialog[`CheckTungDialog`]" params-type="villageCode" :has-link="true"
      :village-code="formState.codeVillage" @close="closeDialog('CheckTungDialog')" @linkClose="emits('linkClose')"
      @submit="handleSubmitCheckTungDialog" />

    <!-- 选择房源标题模板 -->
    <SelectTitleTemplateDialog v-if="dialog[`SelectTitleTemplateDialog`]" :purpose="dialog.row.purpose"
      :name-village="dialog.row.nameVillage" :num-bedroom="dialog.row.numBedroom"
      :num-living-room="dialog.row.numLivingRoom" :num-rest-room="dialog.row.numRestRoom"
      :build-area="dialog.row.buildArea" @close="closeDialog(`SelectTitleTemplateDialog`)"
      @select="handleSelectTemplate" />
  </el-form>
</template>

<style lang="scss" scoped>
.tel-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;

  .tel-input {
    display: flex;
    align-items: center;
    justify-content: flex-start;
  }

  .tel-btn-wrap {
    width: 100px;
    padding-left: 10px;
  }
}
</style>
