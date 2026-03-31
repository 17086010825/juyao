<!--
 * @Description: 二手房源： 新增&&编辑 公寓基本新信息（第二步 ）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-10 20:09:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 11:20:46
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import useRules from '@/hook/useRules'
import useRequired from '@/hook/useRequired'
import * as api from '@/api/house/second/list'
import SelectTitleTemplateDialog from '@/views/house/second/list/dialog/SelectTitleTemplateDialog.vue'

const formRule = useRules()
const { requiredForm, initRequired } = useRequired()
const emits = defineEmits(['validateChange', 'linkClose', 'update:modelValue'])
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
  // 新增or修改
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

const { dialog, openDialog, closeDialog } = useDialog()
const enumMap = computed(() => {
  return props.enums || {}
})

const formState = ref(null)
const formRef = ref(null)
const houseTypeEnum = ref([])

const handleSelectTemplate = (template) => {
  formState.value.title = template
  closeDialog('SelectTitleTemplateDialog')
}

const initHouseTypeEnum = async () => {
  const res: any = await api.getHouseTypesByPurpose({ type: 'houseTypeEnum', purpose: formState.value.purpose })
  houseTypeEnum.value = res.data || []
}

const setDefaultTemplate = async () => {
  if (props.type === 'add') {
    const res: any = await api.getSecondHouseTitleTemplate({
      purpose: formState.value.purpose,
      nameVillage: formState.value.nameVillage,
      numBedroom: formState.value.numBedroom,
      numLivingRoom: formState.value.numLivingRoom,
      numRestRoom: formState.value.numRestRoom,
      buildArea: formState.value.buildArea,
    })
    // 设置第一条未默认标题
    if (res.data?.length > 0) {
      formState.value.title = res.data[0]
    }
  }
}

const initRequiredRule = async () => {
  let formCode = null
  switch (props.purpose) {
    // 公寓
    case 1:
      formCode = props.type === 'add' ? 'second_residence' : 'second_edit_residence'
      break
    // 别墅
    case 2:
      formCode = props.type === 'add' ? 'second_villa' : 'second_edit_villa'
      break
    // 公寓
    case 3:
      formCode = props.type === 'add' ? 'second_apartment' : 'second_edit_apartment'
      break
    // 商铺
    case 4:
      formCode = props.type === 'add' ? 'second_shops' : 'second_edit_shops'
      break
    // 写字楼
    case 5:
      formCode = props.type === 'add' ? 'second_office' : 'second_edit_office'
      break
  }
  await initRequired(formCode)
}

watch(
  () => formState.value,
  () => {
    emits('update:modelValue', formState.value)
  },
  { deep: true }
)

const init = async () => {
  formState.value = props.modelValue
  await setDefaultTemplate()
  await initHouseTypeEnum()
  initRequiredRule()
}
init()

defineExpose({
  ref: formRef,
  requiredForm: requiredForm
})
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <TitleBar><template #title>房源基本信息</template></TitleBar>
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
    <el-row class="division-line">
      <el-col :span="12">
        <!-- 根据所选的房屋用途带出选项，楼盘字典 -->
        <el-form-item label="房屋类型" prop="houseType" :rules="formRule.selectRule({ required: requiredForm?.houseType })">
          <el-select v-model="formState.houseType" placeholder="请选择" filterable class="jy-el-select">
            <el-option v-for="item in houseTypeEnum" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="朝向" prop="direction" :rules="formRule.selectRule({ required: requiredForm?.direction })">
          <el-select v-model="formState.direction" placeholder="请选择" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['orientation_type']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="装修" prop="fitUp" :rules="formRule.selectRule({ required: requiredForm?.fitUp })">
          <el-select v-model="formState.fitUp" placeholder="请选择" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['HouseFitUpEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="楼层" :required="requiredForm?.floor">
          <el-form-item label-width="0" prop="floor" :rules="
            formRule.mixRule({
              required: requiredForm?.floor,
              message: '请输入',
              minField: 'floor',
              maxField: 'maxFloor',
              formRef: formRef,
              form: formState,
              minAndMaxMsg: '最小层不能大于最大层',
            })
          ">
            <el-input v-model="formState.floor" v-number placeholder="请输入" style="width: 160px">
              <template #append>层</template>
            </el-input>
          </el-form-item>
          <span class="separator-line"> / </span>
          <el-form-item label-width="0" prop="maxFloor" :rules="
            formRule.mixRule({
              required: requiredForm?.floor,
              message: '请输入',
              minField: 'floor',
              maxField: 'maxFloor',
              formRef: formRef,
              form: formState,
              minAndMaxMsg: '最小层不能大于最大层',
            })
          ">
            <el-input v-model="formState.maxFloor" v-number placeholder="请输入" style="width: 160px">
              <template #append>层</template>
            </el-input>
          </el-form-item>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="有无电梯" prop="elevator" :rules="formRule.selectRule({ required: requiredForm?.elevator })">
          <el-select v-model="formState.elevator" placeholder="请选择" filterable class="jy-el-select">
            <el-option label="否" :value="0" />
            <el-option label="是" :value="1" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋梯户" :required="requiredForm?.numElevator || requiredForm?.numFamily">
          <el-form-item label-width="0" prop="numElevator"
            :rules="formRule.numberRule({ required: requiredForm?.numElevator, max: 999 })">
            <el-input v-model="formState.numElevator" v-number placeholder="请输入" style="width: 160px">
              <template #append>梯</template>
            </el-input>
          </el-form-item>
          <span class="separator-line"> / </span>
          <el-form-item label-width="0" prop="numFamily"
            :rules="formRule.numberRule({ required: requiredForm?.numFamily, max: 999 })">
            <el-input v-model="formState.numFamily" v-number placeholder="请输入" style="width: 160px">
              <template #append>户</template>
            </el-input>
          </el-form-item>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="把山情况" prop="situation"
          :rules="formRule.selectRule({ required: requiredForm?.situation, message: '请选择把山情况' })">
          <el-select v-model="formState.situation" placeholder="请选择把山情况" filterable multiple class="jy-el-select">
            <el-option v-for="item in enumMap['HouseSituationEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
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
        <el-form-item label="建造年代" prop="buildYear"
          :rules="formRule.selectRule({ required: requiredForm?.buildYear, message: '请选择建造年代' })">
          <el-date-picker v-model="formState.buildYear" type="year" value-format="YYYY" placeholder="请选择建造年代"
            style="width: 100%" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产权年限" prop="ownershipYears"
          :rules="formRule.selectRule({ required: requiredForm?.ownershipYears, message: '请选择产权年限' })">
          <el-select v-model="formState.ownershipYears" placeholder="请选择产权年限" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['OwnershipYearsEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋现状" prop="houseSituation"
          :rules="formRule.selectRule({ required: requiredForm?.houseSituation, message: '请选择房屋现状' })">
          <el-select v-model="formState.houseSituation" placeholder="请选择房屋现状" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['house_situation']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋配套" prop="houseMatching"
          :rules="formRule.selectRule({ required: requiredForm?.houseMatching, message: '请选择房屋配套' })">
          <el-select v-model="formState.houseMatching" placeholder="请选择房屋配套" multiple filterable class="jy-el-select">
            <el-option v-for="item in enumMap['HouseMatingEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="使用面积" prop="usableArea"
          :rules="formRule.textRule({ required: requiredForm?.usableArea, message: '请输入使用面积' })">
          <el-input v-model="formState.usableArea" v-number="2" placeholder="请输入使用面积">
            <template #append>㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="套内单价" prop="priceUsage"
          :rules="formRule.textRule({ required: requiredForm?.priceUsage, message: '请输入套内单价' })">
          <el-input v-model="formState.priceUsage" v-number placeholder="请输入套内单价">
            <template #append>元/㎡</template>
          </el-input>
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
      <el-col :span="12">
        <el-form-item label="房屋来源" prop="housingSource"
          :rules="formRule.selectRule({ required: requiredForm?.housingSource, message: '请选择房屋来源' })">
          <el-select v-model="formState.housingSource" placeholder="请选择房屋来源" filterable class="jy-el-select">
            <el-option v-for="item in enumMap['housing_source']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <!-- 仅商铺展示 -->
      <el-col v-if="formState.purpose === 4" :span="24">
        <el-form-item label="从事行业" prop="workTrade"
          :rules="formRule.radioRule({ required: requiredForm?.workTrade, message: '请选择从事行业' })">
          <el-radio-group v-model="formState.workTrade" class="checkbox-group-wrap">
            <el-radio v-for="item in enumMap['work_trade']" :key="item.code" :label="item.code">
              {{ item.label }}
            </el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="房源特点" prop="labelRecommend"
          :rules="formRule.radioRule({ required: requiredForm?.labelRecommend, message: '请选择房源特点' })">
          <el-checkbox-group v-model="formState.labelRecommend" class="checkbox-group-wrap">
            <el-checkbox v-for="item in enumMap['HouseLabelRecommendEnum']" :key="item.code" :label="item.code"
              name="type">
              {{ item.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="核心卖点" prop="sellPoints"
          :rules="formRule.radioRule({ required: requiredForm?.sellPoints, message: '请选择核心卖点' })">
          <el-checkbox-group v-model="formState.sellPoints" class="checkbox-group-wrap">
            <el-checkbox v-for="item in enumMap['sell_points']" :key="item.code" :label="item.code" name="type">
              {{ item.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item prop="sellText" :rules="
          formRule.textLenRule({
            required: requiredForm?.sellText,
            message: '请输入详细描述',
            min: 1,
            max: 200,
          })">
          <el-input v-model="formState.sellText" type="textarea" :autosizesellPoints="{ minRows: 2, maxRows: 4 }"
            show-word-limit maxlength="200" placeholder="详细描述" style="width: 100%" />
        </el-form-item>
      </el-col>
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

    <!-- 选择房源标题模板 -->
    <SelectTitleTemplateDialog v-if="dialog[`SelectTitleTemplateDialog`]" :purpose="dialog.row.purpose"
      :name-village="dialog.row.nameVillage" :num-bedroom="dialog.row.numBedroom"
      :num-living-room="dialog.row.numLivingRoom" :num-rest-room="dialog.row.numRestRoom"
      :build-area="dialog.row.buildArea" @close="closeDialog(`SelectTitleTemplateDialog`)"
      @select="handleSelectTemplate" />
  </el-form>
</template>

<style lang="scss" scoped>
.separator-line {
  width: 30px;
  text-align: center;
}

.division-line {
  padding-bottom: 10px;
  border-bottom: 1px dashed #ccc;
  margin-bottom: 10px;
}

.checkbox-group-wrap {
  display: flex;
  flex-wrap: wrap;
}
</style>
