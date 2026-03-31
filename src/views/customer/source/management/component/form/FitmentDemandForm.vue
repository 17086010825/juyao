<!--
 * @Description: 装修需求
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-06 11:01:25
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-20 09:22:31
-->
<script setup lang="ts">
import { checkedMix } from '@/utils/form'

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
const init = () => {
  formState.value = props.form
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
})
</script>

<template>
  <el-form ref="formRef" status-icon label-width="100px" class="jy-form" :model="formState">
    <el-row>
      <el-col :span="12">
        <el-form-item
          label="意愿"
          prop="demandLevel"
          :rules="[
            {
              required: false,
              message: '请选择意愿',
              trigger: 'change',
            },
          ]"
        >
          <el-rate
            v-model="formState.demandLevel"
            :max="3"
            size="large"
            text-color="#ff9900"
            disabled-void-color="#ccc"
          />
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="是否急切"
          prop="isUrgent"
          :rules="[
            {
              required: false,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-radio-group v-model="formState.isUrgent">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="预算" required>
          <el-col :span="9">
            <el-form-item
              prop="priceMin"
              :rules="[
                {
                  required: true,
                  message: '请输入最小预算',
                  trigger: 'change',
                },
                {
                  min: 'priceMin',
                  max: 'priceMax',
                  ref: formRef,
                  form: formState,
                  validator: checkedMix,
                  trigger: 'change',
                },
              ]"
            >
              <el-input v-model="formState.priceMin" v-number placeholder="请输入最小预算" />
            </el-form-item>
          </el-col>
          <el-col :span="2" class="jy-text-center">-</el-col>
          <el-col :span="9">
            <el-form-item
              prop="priceMax"
              :rules="[
                {
                  required: true,
                  message: '请输入最大预算',
                  trigger: 'change',
                },
                {
                  min: 'priceMin',
                  max: 'priceMax',
                  ref: formRef,
                  form: formState,
                  validator: checkedMix,
                  trigger: 'change',
                },
              ]"
            >
              <el-input v-model="formState.priceMax" v-number placeholder="请输入最大预算" />
            </el-form-item>
          </el-col>
          <el-col :span="4" class="jy-col-right">元</el-col>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="面积"
          prop="decorateArea"
          :rules="[
            {
              required: true,
              message: '请输入装修面积',
              trigger: 'blur',
            },
          ]"
        >
          <el-input v-model="formState.decorateArea" v-number placeholder="请输入装修面积">
            <template #append>㎡</template>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="风格"
          prop="decorCustomerStyle"
          :rules="[
            {
              required: false,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.decorCustomerStyle"
            placeholder="请选择"
            filterable
            multiple
            collapse-tags
            collapse-tags-tooltip
            class="jy-el-select"
          >
            <el-option
              v-for="item in enumMap['decor_customer_style']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item
          label="区域"
          prop="expectAreaCodes"
          :rules="[
            {
              required: true,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <AreaSearch v-model="formState.expectAreaCodes" multiple input-width="200px" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item
          label="详细地址"
          prop="address"
          :rules="[
            {
              required: true,
              message: '请输入',
              trigger: 'blur',
            },
            {
              min: 1,
              max: 100,
              trigger: 'change',
            },
          ]"
        >
          <el-input v-model="formState.address" placeholder="请输入详细地址" />
        </el-form-item>
      </el-col>
      <el-col :span="24">
        <el-form-item
          label="备注"
          prop="remark"
          :rules="[
            {
              required: false,
              min: 1,
              max: 1000,
              trigger: 'change',
              message: '1~1000个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.remark"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请输入备注信息"
            style="width: 100%"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>

<style lang="scss" scoped></style>
