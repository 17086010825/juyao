<!--
 * @Author: bowen
 * @Date: 2022-11-24 10:58:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-17 09:36:43
 * @Description: 条件组件
-->
<script setup lang="ts">
import { ComponentInternalInstance, getCurrentInstance } from 'vue'
const props = defineProps({
  label: String,
  labelCheckbox: { type: Boolean, default: true }, //input后缀
  checkbox: { type: Boolean, default: false },
  hasDays: { type: Boolean, default: false },
  hasBtn: { type: Boolean, default: true },
  componentType: String,
  btnText: String,
  days: String,
  labelText: String,
  list: {
    type: Array,
    default: () => {
      return []
    },
  },
  symbol: {
    // 是否展示
    type: Boolean,
    default: true,
  },
})

const emit = defineEmits(['add', 'delete', 'getVal', 'getAgencyFee', 'getAgentFee'])
const faList = ref([])
const checkboxValue = ref(false)
watchEffect(() => {
  props.list?.forEach((i: any) => {
    if (i.agencyFee) {
      checkboxValue.value = true
      return
    }
  })
  faList.value = props.list
})

// 中介费提点
const agencyFeeBlur = (e) => {
  console.log('🚀 ~ file: ConditionsList.vue:50 ~ abc ~ e', faList.value)
  emit('getAgencyFee', faList.value, props.label)
}

// 代办费提点
const agentFeeFeeBlur = () => {
  emit('getAgentFee', faList.value, props.label)
}
watch(
  () => faList.value,
  (nVal) => {
    // 数组改变将值传回父组件
    emit('getVal', nVal, props.label)
  },
  { deep: true }
)
</script>

<template>
  <div>
    <div class="jy-flex-row">
      <div class="jy-flex-row" style="margin-left: 362px; margin-bottom: 6px">
        <div style="width: 150px">中介费提点</div>
        <div style="width: 150px">代办费提点</div>
      </div>
    </div>

    <div class="jy-flex-row">
      <div class="all_check">
        <el-checkbox v-if="labelCheckbox" v-model="checkboxValue" :label="label" />
        <template v-else>{{ label }}</template>
      </div>
      <div>
        <div v-for="(item, index) in faList" :key="index" class="jy-align-center" style="margin-bottom: 12px">
          <div style="width: 150px; margin-right: 12px" class="jy-justify-between jy-align-center">
            <template v-if="checkbox">
              <el-checkbox v-model="item.checked" :disabled="!checkboxValue && labelCheckbox" :label="item.label" />
            </template>
            <template v-else>
              <span v-if="symbol" style="margin-right: 6px">&lt;=</span>
              <span v-else style="margin-right: 6px; width: 50px">排名前</span>
              <el-input
                v-model="item[days]"
                v-number
                :disabled="!checkboxValue && labelCheckbox"
                class="input"
                size="small"
              >
                <template #append>{{ labelText }}</template>
              </el-input>
            </template>
          </div>
          <div style="width: 150px">
            <el-input
              v-model="item.agencyFee"
              v-number
              :disabled="!checkboxValue && labelCheckbox"
              class="input"
              size="small"
              @blur="agencyFeeBlur"
            >
              <template #append>%</template>
            </el-input>
          </div>

          <div style="width: 150px">
            <el-input
              v-model="item.agentFee"
              v-number
              :disabled="!checkboxValue && labelCheckbox"
              class="input"
              size="small"
              @blur="agentFeeFeeBlur"
            >
              <template #append>%</template>
            </el-input>
          </div>
          <el-button v-if="hasBtn && index === 0" @click="emit('add', componentType)">{{ btnText }}</el-button>
          <el-button v-if="hasBtn && index !== 0" type="danger" @click="emit('delete', componentType, index)"
            >删除</el-button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.all_check {
  width: 200px;
}
.input {
  width: 120px;
}
</style>
