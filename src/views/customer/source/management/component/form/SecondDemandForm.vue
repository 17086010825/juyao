<!--
 * @Description:买二手房需求表单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-06 08:09:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 08:38:22
-->
<script setup lang="ts">
import useRequired from '@/hook/useRequired'
import useRules from '@/hook/useRules'

const formRule = useRules()
const { requiredForm, initRequired } = useRequired()
const props = defineProps({
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
  form: {
    type: Object,
    required: true,
  },
})
const formRef = ref(null)
const formState = ref(null)
const init = async () => {
  formState.value = props.form
  await initRequired('guest_info_detail_second')
}
init()

const enumMap = computed(() => {
  return props.enums || {}
})

// 清除区域选择校验信息
watch(
  () => formState.value.expectAreaCodes,
  (nVal) => {
    if (nVal?.length > 0) {
      formRef.value.clearValidate('expectAreaCodes')
    }
  }
)

defineExpose({
  ref: formRef,
  requiredForm: requiredForm
})
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <el-row>
      <el-col :span="12">
        <el-form-item label="意愿" prop="demandLevel"
          :rules="formRule.radioRule({ required: requiredForm?.demandLevel, message: '请选择意愿' })">
          <el-rate v-model="formState.demandLevel" :max="3" size="large" text-color="#ff9900"
            disabled-void-color="#ccc" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="是否急切" prop="isUrgent" :rules="formRule.radioRule({ required: requiredForm?.isUrgent })">
          <el-radio-group v-model="formState.isUrgent">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="目的" prop="direction"
          :rules="formRule.selectRule({ required: requiredForm?.direction, message: '请选择购房目的' })">
          <el-select v-model="formState.direction" placeholder="请选择购房目的" class="jy-el-select">
            <el-option v-for="item in enumMap['guest_direction']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房屋用途" prop="purpose"
          :rules="formRule.selectRule({ required: requiredForm?.purpose, message: '请选择购房用途' })">
          <el-select v-model="formState.purpose" placeholder="请选择购房用途" class="jy-el-select">
            <el-option v-for="item in enumMap['HousePurposeEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12" type="flex-start">
        <el-form-item label="心里价位" :required="requiredForm?.priceRequired">
          <el-col :span="9">
            <el-form-item prop="priceMin" :rules="
              formRule.mixRule({
                required: requiredForm?.priceRequired,
                message: '请输入价位',
                minField: 'priceMin',
                maxField: 'priceMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.priceMin" v-number placeholder="最低价位" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item prop="priceMax" :rules="
              formRule.mixRule({
                required: requiredForm?.priceRequired,
                message: '请输入价位',
                minField: 'priceMin',
                maxField: 'priceMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.priceMax" v-number placeholder="最高价位" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">万元</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12" type="flex-start">
        <el-form-item label="面积" :required="requiredForm?.areaRequired">
          <el-col :span="9">
            <el-form-item prop="areaMin" :rules="
              formRule.mixRule({
                required: requiredForm?.areaRequired,
                message: '请输入面积',
                minField: 'areaMin',
                maxField: 'areaMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.areaMin" v-number placeholder="最小面积" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item prop="areaMax" :rules="
              formRule.mixRule({
                required: requiredForm?.areaRequired,
                message: '请输入面积',
                minField: 'areaMin',
                maxField: 'areaMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.areaMax" v-number placeholder="最大面积" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">㎡</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="居室" prop="room" :rules="formRule.selectRule({ required: requiredForm?.room })">
          <el-select v-model="formState.room" multiple collapse-tags collapse-tags-tooltip placeholder="请选择居室"
            class="jy-el-select">
            <el-option v-for="item in enumMap['AppHouseNewsLayoutEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="区域" prop="expectAreaCodes"
          :rules="formRule.selectRule({ required: requiredForm?.expectAreaRequired, message: '请选择区域' })">
          <AreaSearch v-model="formState.expectAreaCodes" multiple input-width="200px" />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="朝向" prop="orientation"
          :rules="formRule.selectRule({ required: requiredForm?.orientation, message: '请选择房屋朝向' })">
          <el-select v-model="formState.orientation" multiple collapse-tags collapse-tags-tooltip placeholder="请选择房屋朝向"
            class="jy-el-select">
            <el-option v-for="item in enumMap['orientation_type']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="楼层" :required="requiredForm?.floorRequired">
          <el-col :span="9">
            <el-form-item prop="floorMin" :rules="
              formRule.mixRule({
                required: requiredForm?.floorRequired,
                message: '请输入楼层',
                minField: 'floorMin',
                maxField: 'floorMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.floorMin" v-number placeholder="最小楼层" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item prop="floorMax" :rules="
              formRule.mixRule({
                required: requiredForm?.floorRequired,
                message: '请输入楼层',
                minField: 'floorMin',
                maxField: 'floorMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.floorMax" v-number placeholder="最大楼层" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">楼</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="装修" prop="renovation"
          :rules="formRule.selectRule({ required: requiredForm?.renovation, message: '请选择装修' })">
          <el-select v-model="formState.renovation" multiple collapse-tags collapse-tags-tooltip placeholder="请选择装修"
            class="jy-el-select">
            <el-option v-for="item in enumMap['HouseRenovationEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产权年限" prop="demandProperty"
          :rules="formRule.selectRule({ required: requiredForm?.demandProperty, message: '请选择产权年限' })">
          <el-select v-model="formState.demandProperty" multiple collapse-tags collapse-tags-tooltip placeholder="请选择产权年限"
            class="jy-el-select">
            <el-option v-for="item in enumMap['property_year_limit']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="房龄" :required="requiredForm?.houseAgeRequired">
          <el-col :span="11">
            <el-form-item prop="houseAgeMin" :rules="
              formRule.mixRule({
                required: requiredForm?.houseAgeRequired,
                message: '请输入房龄',
                minField: 'houseAgeMin',
                maxField: 'houseAgeMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.houseAgeMin" v-number placeholder="最小房龄" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="11">
            <el-form-item prop="houseAgeMax" :rules="
              formRule.mixRule({
                required: requiredForm?.houseAgeRequired,
                message: '请输入房龄',
                minField: 'houseAgeMin',
                maxField: 'houseAgeMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.houseAgeMax" v-number placeholder="最大房龄" />
            </el-form-item>
          </el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="付款方式" prop="payType"
          :rules="formRule.selectRule({ required: requiredForm?.payType, message: '请选择付款方式' })">
          <el-select v-model="formState.payType" placeholder="请选择付款方式" class="jy-el-select">
            <el-option v-for="item in enumMap['PayTypeEnum']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="首付" :required="requiredForm?.beginPayRequired">
          <el-col :span="9">
            <el-form-item prop="beginPayMin" :rules="
              formRule.mixRule({
                required: requiredForm?.beginPayRequired,
                message: '请输入首付',
                minField: 'beginPayMin',
                maxField: 'beginPayMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.beginPayMin" v-number placeholder="最小首付" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item prop="beginPayMax" :rules="
              formRule.mixRule({
                required: requiredForm?.beginPayRequired,
                message: '请输入首付',
                minField: 'beginPayMin',
                maxField: 'beginPayMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.beginPayMax" v-number placeholder="最大首付" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">万元</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="月供" :required="requiredForm?.monthPayRequired">
          <el-col :span="9">
            <el-form-item prop="monthPayMin" :rules="
              formRule.mixRule({
                required: requiredForm?.monthPayRequired,
                message: '请输入月供',
                minField: 'monthPayMin',
                maxField: 'monthPayMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.monthPayMin" v-number placeholder="最小月供" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item prop="monthPayMax" :rules="
              formRule.mixRule({
                required: requiredForm?.monthPayRequired,
                message: '请输入月供',
                minField: 'monthPayMin',
                maxField: 'monthPayMax',
                formRef: formRef,
                form: formState,
              })
            ">
              <el-input v-model="formState.monthPayMax" v-number placeholder="最大月供" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">元</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item label="备注" prop="remark" :rules="
          formRule.textLenRule({
            required: requiredForm?.remark,
            message: '请输入备注信息',
            min: 1,
            max: 1000,
          })
        ">
          <el-input v-model="formState.remark" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" show-word-limit
            maxlength="1000" placeholder="请输入备注信息" style="width: 100%" />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped></style>
