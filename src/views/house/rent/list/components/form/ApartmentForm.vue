<!--
 * @Description:二手房源： 新增&&编辑 公寓核心信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 15:55:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 08:43:42
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import useRules from '@/hook/useRules'
import useRequired from '@/hook/useRequired'
import { findTreeNode } from '@/utils/utils'
import useFormCommon from '@/views/house/rent/list/hook/useFormCommon'
import useValidateFormTip from '@/views/house/rent/list/hook/useValidateFormTip'
import { useRentFormStore } from '@/views/house/rent/list/store/useRentFormStore'
import CheckTungDialog from '@/dialog/CheckTungDialog.vue'
import VillageMapDialog from '@/views/house/rent/list/dialog/VillageMapDialog.vue'
import RentHouseTipDialog from '@/views/house/rent/list/dialog/RentHouseTipDialog.vue'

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
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // add:新增 edit:修改 open-edit:开盘修改
  type: {
    type: String as PropType<'add' | 'edit' | 'open-edit'>,
    required: true,
  },
  // 用途 1:住宅 2：别墅 3：公寓 4：商铺 5：写字楼 8：车位
  purpose: {
    type: Number as PropType<1 | 2 | 3 | 4 | 5>,
    required: true,
  },
})
const formState = ref(null)
const formRef = ref(null)
const timestamp = ref(Date.now())

const { formConfig, setFormConfig } = useRentFormStore()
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

const purposeDict = {
  1: '住宅',
  2: '别墅',
  3: '公寓',
  4: '商铺',
  5: '写字楼',
  8: '车位',
}

const initRequiredRule = async () => {
  let formCode = null
  switch (props.purpose) {
    // 住宅
    case 1:
      formCode =
        props.type === 'add' ? 'lease_residence' : 'lease_edit_residence'
      break
    // 别墅
    case 2:
      formCode = props.type === 'add' ? 'lease_villa' : 'lease_edit_villa'
      break
    // 公寓
    case 3:
      formCode =
        props.type === 'add' ? 'lease_apartment' : 'lease_edit_apartment'
      break
    // 商铺
    case 4:
      formCode = props.type === 'add' ? 'lease_shops' : 'lease_edit_shops'
      break
    // 写字楼
    case 5:
      formCode = props.type === 'add' ? 'lease_office' : 'lease_edit_office'
      break
  }
  await initRequired(formCode)
}

const init = async () => {
  formState.value = props.modelValue
  initLayout()
  initRequiredRule()
}
init()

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
      'background: #222; color: #bada55',
    )
  },
  { deep: true },
)

// 前端根据回显的小区，在区域树中实时判断是否开启座栋(后端不返回flagOpenTung字段)
const handleFindTungRealTime = (tree) => {
  if (props.type === 'edit' || props.type === 'open-edit') {
    const treeNode = findTreeNode(tree, formState.value.codeVillage, 'code')
    if (treeNode) {
      formState.value.flagOpenTung = treeNode.flagOpenTung
    }
    console.log(
      `%c 小区默认是否开启座栋?${formState.value.flagOpenTung === 1}`,
      `background: #222; color: #bada55`,
    )
  }
}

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
  },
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
  },
)

// formState双向绑定
watch(
  () => formState.value,
  (nVal) => {
    emits('update:modelValue', nVal)
  },
  { deep: true },
)

const enumMap = computed(() => {
  return props.enums || {}
})

// 仅新增房源展示资源设置选项
const showIfPublicField = computed(() => {
  return (
    formConfig.isPrivateEnable &&
    formConfig.isPublicEnable &&
    props.type === 'add'
  )
})

// 展示开盘修改区域下拉框
const showOpenEditVillageSelect = computed(() => {
  return (
    formState.value.inputType === 0 ||
    (formState.value.inputType === 1 && formConfig.flagEditVillage)
  )
})

// 展示开盘修改区域下输入框
const showOpenEditVillageInput = computed(() => {
  return formState.value.inputType === 1 && !formConfig.flagEditVillage
})

// 开盘修改展示: 选择座栋按钮
const showOpenEditTungBtn = computed(() => {
  return formState.value.flagOpenTung === 1 && formConfig.flagEditTung
})

//  区域(下拉选)是否禁用
const isAreaSearchDisabled = computed(() => {
  return !formConfig.flagEditVillage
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

// 开盘修改-座栋号是否禁用
const isOpenApplicationTungDisabled = computed(() => {
  return formState.value.flagOpenTung !== 1 ? false : true
})

// 新增&&编辑 座栋号是否禁用
const isTungDisabled = computed(() => {
  let iseDisabled = true

  // 开启手动选小区时，选择楼盘字典方式，禁用编辑
  if (formConfig.flagHand) {
    // 选择楼盘字典
    if (formState.value.inputType === 0) {
      iseDisabled = formState.value.flagOpenTung === 1
    } else {
      iseDisabled = false
    }
  } else {
    // 未开手动小区时，开启座栋规则，禁用编辑
    iseDisabled = formState.value.flagOpenTung === 1
  }

  return iseDisabled
})

// 座栋必填样式
const isTungRequired = computed(() => {
  let required = false
  if (formState.flagOpenTung === 1) {
    required = true
  }
  if (
    requiredForm?.value?.tungName ||
    requiredForm?.value?.unitName ||
    requiredForm?.value?.houseName
  ) {
    required = true
  }
  return required
})

// 户室必填样式
const isRoomRequired = computed(() => {
  let required = false
  if (
    requiredForm?.value?.numBedroom ||
    requiredForm?.value?.numLivingRoom ||
    requiredForm?.value?.numKitchen ||
    requiredForm?.value?.numRestRoom ||
    requiredForm?.value?.numBalcony
  ) {
    required = true
  }
  return required
})

defineExpose({
  ref: formRef,
  requiredForm: requiredForm,
})
</script>

<template>
  <el-form
    ref="formRef"
    status-icon
    label-width="100px"
    class="jy-form"
    :model="formState"
  >
    <TitleBar v-if="showIfPublicField"
      ><template #title>基本信息</template></TitleBar
    >
    <el-row>
      <el-col :span="24">
        <el-form-item
          v-if="showIfPublicField"
          label="资源设置"
          prop="ifPublic"
          :rules="[
            {
              required: requiredForm?.ifPublic,
              message: '请选择资源设置',
              trigger: 'change',
            },
          ]"
        >
          <el-radio-group v-model="formState.ifPublic">
            <el-radio :label="1">私盘</el-radio>
            <el-radio :label="2">公盘</el-radio>
          </el-radio-group>
          <span v-if="tipText" class="jy-bg-red public-tip">{{ tipText }}</span>
        </el-form-item>
      </el-col>
    </el-row>
    <TitleBar><template #title>业主信息</template></TitleBar>
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="姓名"
          prop="contactName"
          :rules="
            formRule.chineseRule({
              required: requiredForm?.contactName,
              min: 2,
              max: 50,
              message: '请输入姓名',
            })
          "
        >
          <el-input
            v-model="formState.contactName"
            placeholder="请输入业主姓名"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="性别"
          prop="contactSex"
          :rules="
            formRule.radioRule({
              required: requiredForm?.contactSex,
              message: '请选择性别',
            })
          "
        >
          <el-radio-group v-model="formState.contactSex">
            <el-radio :label="2">男</el-radio>
            <el-radio :label="1">女</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
    </el-row>
    <!-- 电话号：仅新增房源展示 -->
    <el-row v-if="props.type === 'add'">
      <el-col
        v-for="(item, index) in formState.contacts"
        :key="item.key"
        :span="12"
        class="more-floor-box"
      >
        <el-form-item
          :key="item.key"
          label="电话"
          :prop="'contacts.' + index + '.contactTel'"
          :rules="formRule.telRule({ required: requiredForm?.contacts })"
        >
          <div class="tel-wrap">
            <div class="tel-input">
              <el-select
                v-model="formState.contacts[index].ownerRelation"
                style="width: 100px"
              >
                <el-option label="本人" :value="1" />
                <el-option label="配偶" :value="2" />
                <el-option label="亲属" :value="3" />
                <el-option label="朋友" :value="4" />
                <el-option label="授权委托人" :value="5" />
              </el-select>
              <el-input
                v-model="formState.contacts[index].contactTel"
                placeholder="请输入客户电话"
                style="width: 180px"
                @change="validateHouseContact($event, openDialog)"
              />
            </div>
            <div class="tel-btn-wrap">
              <el-button
                v-if="formState.contacts.length > 1 && index > 0"
                type="danger"
                circle
                @click="handleDeleteTel(index)"
              >
                <IconifyIconOffline icon="minus" />
              </el-button>
              <el-button
                v-if="
                  index === formState.contacts.length - 1 &&
                  formState.contacts.length < 5
                "
                type="primary"
                circle
                @click="handleAddTel"
              >
                <IconifyIconOffline icon="plus" />
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <!-- 电话号：仅开盘修改展示 -->
    <el-row v-if="props.type === 'open-edit'">
      <el-col
        v-for="(item, index) in formState.contacts"
        :key="item.key"
        :span="12"
        class="more-floor-box"
      >
        <el-form-item
          :key="item.key"
          label="电话"
          :prop="'contacts.' + index + '.contactTel'"
          :rules="formRule.telRule({ required: requiredForm?.contacts })"
        >
          <div class="tel-wrap">
            <div class="tel-input">
              <el-select
                v-model="formState.contacts[index].ownerRelation"
                style="width: 100px"
                :disabled="formState.contacts[index].isDisabled"
              >
                <el-option label="本人" :value="1" />
                <el-option label="配偶" :value="2" />
                <el-option label="亲属" :value="3" />
                <el-option label="朋友" :value="4" />
                <el-option label="授权委托人" :value="5" />
              </el-select>
              <!-- 原业主电话 -->
              <template v-if="formState.contacts[index].isDisabled">
                <el-input
                  v-model="formState.contacts[index].starTel"
                  style="width: 180px"
                  :disabled="true"
                />
              </template>
              <template v-else>
                <el-input
                  v-model="formState.contacts[index].contactTel"
                  placeholder="请输入客户电话"
                  style="width: 180px"
                  @change="validateHouseContact($event, openDialog)"
                />
              </template>
            </div>
            <div class="tel-btn-wrap">
              <el-button
                v-if="
                  formState.contacts[index].isDisabled ||
                  (formState.contacts.length > 1 && index > 0)
                "
                type="danger"
                circle
                @click="handleDeleteTel(index)"
              >
                <IconifyIconOffline icon="minus" />
              </el-button>
              <el-button
                v-if="
                  index === formState.contacts.length - 1 &&
                  formState.contacts.length < 5
                "
                type="primary"
                circle
                @click="handleAddTel"
              >
                <IconifyIconOffline icon="plus" />
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <TitleBar><template #title>房源核心信息</template></TitleBar>
    <el-row>
      <el-col v-if="formConfig.flagHand && type !== 'open-edit'" :span="24">
        <el-form-item
          label="录入模式"
          prop="inputType"
          :rules="
            formRule.selectRule({
              required: requiredForm?.inputType,
              message: '请选择录入模式',
            })
          "
        >
          <el-radio-group v-model="formState.inputType">
            <el-radio :label="0">楼盘字典</el-radio>
            <el-radio :label="1" :disabled="!formState.address"
              >手动录入</el-radio
            >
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

      <!-- (开盘修改Layout) -->
      <template v-if="props.type === 'open-edit'">
        <!-- villageType: 1, 2 -->
        <el-col v-if="showOpenEditVillageSelect" :span="12">
          <el-form-item
            label="区域"
            prop="area"
            :rules="
              formRule.selectRule({
                required: requiredForm?.nameVillage,
                message: '请选择',
              })
            "
          >
            <!-- 加v-if原因：防止 areaSearch接口返回后，formState.value.village 还没初始化完 -->
            <AreaSearch
              v-if="formState.id"
              v-model="formState.area"
              :has-format="true"
              :is-init-test="true"
              input-width="200px"
              :disabled="isAreaSearchDisabled"
              @format="handleFormatAreaData"
              @ready="handleFindTungRealTime"
            />
            <span v-if="formConfig.flagEditVillage" class="jy-font-color-red"
              >小区名称与楼盘字典不符,请重新选择小区</span
            >
          </el-form-item>
        </el-col>
        <!-- villageType: 3 -->
        <el-col v-if="showOpenEditVillageInput" :span="12">
          <el-form-item
            label="小区名称"
            prop="address"
            :rules="
              formRule.textRule({
                required: requiredForm?.nameVillage,
                message: '请输入小区名称',
              })
            "
          >
            <el-input
              v-model="formState.address"
              :disabled="true"
              placeholder="手动输入小区地址"
            />
          </el-form-item>
        </el-col>
        <el-col
          v-if="formState.address || formState.area?.length > 0"
          :span="24"
        >
          <el-form-item
            label="座栋号"
            class="tung-wrap"
            :required="isTungRequired"
          >
            <el-row>
              <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
              <el-col :span="5">
                <el-form-item
                  prop="tungName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.tungName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.tungName"
                    :disabled="isOpenApplicationTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>栋</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
                <el-form-item
                  prop="unitName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.unitName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.unitName"
                    :disabled="isOpenApplicationTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>单元</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
                <el-form-item
                  prop="houseName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.houseName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.houseName"
                    :disabled="isOpenApplicationTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>房号</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <!-- 模式是选择楼盘字典时,并且开启选择座栋 -->
              <el-col v-if="showOpenEditTungBtn" :span="6">
                <el-form-item label-width="20">
                  <el-button
                    type="primary"
                    @click="openDialog('CheckTungDialog')"
                    >选择座栋</el-button
                  >
                </el-form-item>
              </el-col>
            </el-row>
            <span v-if="formConfig.flagEditTung" class="jy-font-color-red"
              >小区座栋号与楼盘字典不符,请重新选择座栋</span
            >
          </el-form-item>
        </el-col>
      </template>

      <!-- (新增&&修改Layout) -->
      <template v-if="['add', 'edit'].includes(props.type)">
        <el-col v-if="formState.inputType === 0" :span="12">
          <el-form-item
            label="区域"
            prop="area"
            :rules="
              formRule.selectRule({
                required: requiredForm?.nameVillage,
                message: '请选择区域',
              })
            "
          >
            <!-- 加v-if原因：防止 areaSearch接口返回后，formState.value.village 还没初始化完 -->
            <AreaSearch
              v-if="type === 'add' || formState.id"
              v-model="formState.area"
              :has-format="true"
              :is-init-test="true"
              input-width="200px"
              @format="handleFormatAreaData"
              @ready="handleFindTungRealTime"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="formState.inputType === 1" :span="12">
          <el-form-item
            label="小区名称"
            prop="address"
            :rules="
              formRule.textRule({
                required: requiredForm?.nameVillage,
                message: '请输入小区名称',
              })
            "
          >
            <el-input
              v-model="formState.address"
              placeholder="手动输入小区地址"
            />
          </el-form-item>
        </el-col>
        <el-col
          v-if="formState.address || formState.area?.length > 0"
          :span="24"
        >
          <el-form-item
            label="座栋号"
            class="tung-wrap"
            :required="isTungRequired"
          >
            <el-row>
              <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
              <el-col :span="5">
                <el-form-item
                  prop="tungName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.tungName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.tungName"
                    :disabled="isTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>栋</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
                <el-form-item
                  prop="unitName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.unitName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.unitName"
                    :disabled="isTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>单元</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <!-- 开启座栋时必填;未开启时，根据配置项获取 -->
                <el-form-item
                  prop="houseName"
                  :rules="
                    formRule.textRule({
                      required:
                        formState.flagOpenTung === 1
                          ? true
                          : requiredForm?.houseName,
                      message: '请输入',
                    })
                  "
                >
                  <el-input
                    v-model="formState.houseName"
                    :disabled="isTungDisabled"
                    placeholder="请输入"
                  >
                    <template #append>房号</template>
                  </el-input>
                </el-form-item>
              </el-col>
              <!-- 模式是选择楼盘字典时,并且开启选择座栋 -->
              <el-col v-if="formState.flagOpenTung === 1" :span="6">
                <el-form-item label-width="20">
                  <el-button
                    type="primary"
                    @click="openDialog('CheckTungDialog')"
                    >选择座栋</el-button
                  >
                </el-form-item>
              </el-col>
            </el-row>
          </el-form-item>
        </el-col>
      </template>
    </el-row>
    <el-row>
      <el-col :span="24">
        <el-form-item
          label="居室信息"
          class="house-type"
          :required="isRoomRequired"
        >
          <el-form-item
            prop="numBedroom"
            :rules="
              formRule.numberRule({
                required: requiredForm?.numBedroom,
                message: '请输入',
                max: 999,
              })
            "
          >
            <el-input
              v-model="formState.numBedroom"
              v-number
              placeholder="请输入"
              style="width: 160px"
            >
              <template #append>室</template>
            </el-input>
          </el-form-item>
          <el-form-item
            prop="numLivingRoom"
            :rules="
              formRule.numberRule({
                required: requiredForm?.numLivingRoom,
                message: '请输入',
                max: 999,
              })
            "
          >
            <el-input
              v-model="formState.numLivingRoom"
              v-number
              placeholder="请输入"
              style="width: 160px"
            >
              <template #append>厅</template>
            </el-input>
          </el-form-item>
          <el-form-item
            prop="numKitchen"
            :rules="
              formRule.numberRule({
                required: requiredForm?.numKitchen,
                message: '请输入',
                max: 999,
              })
            "
          >
            <el-input
              v-model="formState.numKitchen"
              v-number
              placeholder="请输入"
              style="width: 160px"
            >
              <template #append>厨</template>
            </el-input>
          </el-form-item>
          <el-form-item
            prop="numRestRoom"
            :rules="
              formRule.numberRule({
                required: requiredForm?.numRestRoom,
                message: '请输入',
                max: 999,
              })
            "
          >
            <el-input
              v-model="formState.numRestRoom"
              v-number
              placeholder="请输入"
              style="width: 160px"
            >
              <template #append>卫</template>
            </el-input>
          </el-form-item>
          <el-form-item
            prop="numBalcony"
            :rules="
              formRule.numberRule({
                required: requiredForm?.numBalcony,
                message: '请输入',
                max: 999,
              })
            "
          >
            <el-input
              v-model="formState.numBalcony"
              v-number
              placeholder="请输入"
              style="width: 160px"
            >
              <template #append>阳台</template>
            </el-input>
          </el-form-item>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="建筑面积"
          prop="buildArea"
          :rules="
            formRule.numberRule({
              required: requiredForm?.buildArea,
              message: '请输入',
            })
          "
        >
          <el-input
            v-model="formState.buildArea"
            v-number="2"
            placeholder="请输入"
          >
            <template #append>㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="月租金"
          prop="monthRent"
          :rules="
            formRule.mixRule({
              required: requiredForm?.monthRent,
              message: '请输入',
              minField: 'monthRentMin',
              maxField: 'monthRent',
              formRef: formRef,
              form: formState,
              minAndMaxMsg: '底价不能大于月租金',
            })
          "
        >
          <el-input
            v-model="formState.monthRent"
            v-number="1"
            placeholder="请输入"
          >
            <template #append>元/月</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="付款周期"
          prop="payPeriod"
          :rules="[
            {
              required: requiredForm?.payPeriod,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.payPeriod"
            placeholder="请选择"
            filterable
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['LeasePayPeriodEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="底价"
          prop="monthRentMin"
          :rules="
            formRule.mixRule({
              required: requiredForm?.monthRentMin,
              message: '请输入',
              minField: 'monthRentMin',
              maxField: 'monthRent',
              formRef: formRef,
              form: formState,
              minAndMaxMsg: '底价不能大于售价',
            })
          "
        >
          <el-input
            v-model="formState.monthRentMin"
            v-number="2"
            placeholder="请输入底价"
          >
            <template #append>元/月</template>
          </el-input>
        </el-form-item>
      </el-col>
    </el-row>

    <!-- 提示信息 -->
    <RentHouseTipDialog
      v-if="dialog[`RentHouseTipDialog`]"
      :msg="dialog.row.msg"
      @close="closeDialog('RentHouseTipDialog')"
    />

    <!-- 地图找小区 -->
    <VillageMapDialog
      v-if="dialog[`VillageMapDialog`]"
      @close="closeDialog('VillageMapDialog')"
      @submit="handleSubmitVillageMap"
    />

    <!-- 选择座栋 -->
    <CheckTungDialog
      v-if="dialog[`CheckTungDialog`]"
      params-type="villageCode"
      :has-link="true"
      :village-code="formState.codeVillage"
      @close="closeDialog('CheckTungDialog')"
      @linkClose="emits('linkClose')"
      @submit="handleSubmitCheckTungDialog"
    />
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

.public-tip {
  margin-left: 10px;
  border-radius: 10px;
}
</style>
