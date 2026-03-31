<!--
 * @Description: 下拉多选检索
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-06 13:44:43
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 15:26:27
-->
<template>
  <div class="multiple-select">
    <el-select v-model="state.selectModel" :style="{ width: selectWidth + 'px', minWidth: '100px' }">
      <el-option
        v-for="(item, index) in Object.keys(state.options)"
        :key="index"
        class="el-option"
        :value="item"
        :label="state.options[item]"
      />
    </el-select>
    <el-input v-model="state.inputModel" :style="{ width: inputWidth + 'px' }" :placeholder="placeholder" />
  </div>
</template>

<script setup lang="ts">
import { reactive, watchEffect } from 'vue'
const props = defineProps({
  form: {
    type: Object,
    required: true,
  },
  enums: {
    type: Object,
    required: true,
  },
  selectWidth: {
    type: [String, Number],
    default: 100,
  },
  inputWidth: {
    type: [String, Number],
    default: 150,
  },
  placeholder: {
    type: String,
    default: '请输入检索内容',
  },
})
const emits = defineEmits(['typeChange'])
const state = reactive({
  options: props.enums,
  selectModel: '',
  inputModel: '',
})
watchEffect(() => {
  Object.entries(state.options).forEach(([key]) => {
    emits('typeChange', {
      key,
      value: state.selectModel === key ? state.inputModel : '',
    })
  })
})
const clear = () => {
  state.inputModel = ''
  state.selectModel = ''
}

defineExpose({
  clear,
})
</script>

<style lang="scss" scoped>
.multiple-select {
  display: flex;
}
:deep(.el-select .el-input__inner) {
  border-right: none;
}
</style>
