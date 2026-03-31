<!--
 * @Description: 租赁需求表单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-06 09:15:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 08:49:09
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
  await initRequired('guest_info_detail_lease')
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
        <el-form-item label="房屋用途" prop="purpose"
          :rules="formRule.selectRule({ required: requiredForm?.purpose, message: '请选择购房用途' })">
          <el-select v-model="formState.purpose" placeholder="请选择购房用途" class="jy-el-select">
            <el-option v-for="item in enumMap['HousePurposeEnum']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="付款周期" prop="leasePayCycle"
          :rules="formRule.selectRule({ required: requiredForm?.leasePayCycle, message: '请选择付款周期' })">
          <el-select v-model="formState.leasePayCycle" multiple collapse-tags collapse-tags-tooltip placeholder="请选择付款周期"
            class="jy-el-select">
            <el-option v-for="item in enumMap['PayPeriodTypeEnum']" :key="item.code" :label="item.label"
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
          <el-col :span="4" class="jy-col-right">元/月</el-col>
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
        <el-form-item label="配套" prop="leaseFacilities"
          :rules="formRule.selectRule({ required: requiredForm?.leaseFacilities, message: '请选择配套' })">
          <el-select v-model="formState.leaseFacilities" multiple collapse-tags collapse-tags-tooltip placeholder="请选择配套"
            class="jy-el-select">
            <el-option v-for="item in enumMap['lease_facilities']" :key="item.code" :label="item.label"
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
        <el-form-item label="朝向" prop="orientation"
          :rules="formRule.selectRule({ required: requiredForm?.orientation, message: '请选择房屋朝向' })">
          <el-select v-model="formState.orientation" multiple collapse-tags collapse-tags-tooltip placeholder="请选择房屋朝向"
            class="jy-el-select">
            <el-option v-for="item in enumMap['orientation_type']" :key="item.code" :label="item.label"
              :value="item.code" />
          </el-select>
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
