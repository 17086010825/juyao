<!--
 * @Description: 区间组件
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-01 13:20:01
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 18:34:12
-->
<script setup lang="ts">
import { reactive, watchEffect } from 'vue'
import { ElMessage } from 'element-plus'

const emits = defineEmits(['change'])
const props = defineProps({
  defaultPlaceholder: {
    type: String,
    default: '请选择',
  },
  placeholder: {
    type: String,
    default: null,
  },
  enums: {
    type: Array,
    default: () => [],
  },
  unit: {
    type: String,
    default: '万元',
  },
  // 回显最小值
  defaultMin: {
    type: String,
    default: null,
  },
  // 回显最大值
  defaultMax: {
    type: String,
    default: null,
  },
})

const state = reactive({
  visible: false,
  active: null,
  min: null,
  max: null,
})

const handleClickInterval = (code) => {
  state.active = code
  if (state.min || state.max) {
    state.min = null
    state.max = null
  }
}

const handleCancel = () => {
  state.visible = false
  state.active = null
  state.min = null
  state.max = null
  emits('change', { code: null, codeName: null, min: null, max: null, mixName: null })
}

const handleConfirm = () => {
  if (Number(state.min) > Number(state.max)) {
    return ElMessage.error('最小值不能大于最大值!')
  }

  state.visible = false
  const findObj = props.enums.find((v) => v.code === state.active)
  let mixName = ''
  if (state.min && !state.max) {
    mixName = `${state.min + props.unit}以上`
  } else if (!state.min && state.max) {
    mixName = `${state.max + props.unit}以下`
  } else if (state.min || state.max) {
    mixName = `${state.min}-${state.max}${props.unit}`
  }
  emits('change', { code: state.active, codeName: findObj?.label, min: state.min || '', max: state.max || '', mixName })
}

watch(
  () => props.placeholder,
  (nVal, oVal) => {
    if (!nVal) {
      state.active = null
      state.min = null
      state.max = null
    }
  }
)
watchEffect(() => {
  if (state.min || state.max) {
    state.active = null
  }

  // 应用场景：回显价格区间
  if (!props.placeholder && props.defaultMin && props.defaultMax) {
    state.min = props.defaultMin
    state.max = props.defaultMax
    state.active = null

    let mixName = ''
    if (state.min && !state.max) {
      mixName = `${state.min + props.unit}以上`
    } else if (!state.min && state.max) {
      mixName = `${state.max + props.unit}以下`
    } else if (state.min || state.max) {
      mixName = `${state.min}-${state.max}${props.unit}`
    }
    emits('change', { code: null, codeName: null, min: state.min || '', max: state.max || '', mixName })
  }
})
</script>

<template>
  <div class="interval-wrap">
    <el-popover
      v-model:visible="state.visible"
      placement="bottom-end"
      :width="350"
      trigger="click"
      popper-class="interval-search"
    >
      <div class="interval-header">
        <div
          v-for="item in props.enums"
          :key="item.code"
          class="header-item"
          :class="state.active === item.code ? 'active' : ''"
          @click="handleClickInterval(item.code)"
        >
          {{ item.label }}
        </div>
      </div>
      <div class="interval-content">
        <div class="left">
          <el-input v-model="state.min" v-number class="input-item" placeholder="请输入最低值" />
          <div class="line">-</div>
          <el-input v-model="state.max" v-number class="input-item" placeholder="请输入最高值" />
        </div>
        <div class="unit">{{ props.unit }}</div>
      </div>
      <div class="interval-footer">
        <el-button type="primary" @click="handleCancel">取消</el-button>
        <el-button type="default" @click="handleConfirm">确定</el-button>
      </div>

      <template #reference>
        <div class="text-box" :class="state.active || state.min || state.max ? 'text-active' : ''">
          {{ props.placeholder || props.defaultPlaceholder }}
        </div>
      </template>
    </el-popover>
  </div>
</template>

<style lang="scss" scoped>
.interval-search {
  .interval-header {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    grid-gap: 10px;
    padding-bottom: 20px;
    .header-item {
      height: 30px;
      background: #eaebf0;
      color: #646a73;
      display: flex;
      align-items: center;
      justify-content: center;
      &:hover {
        cursor: pointer;
        color: #3370ff;
        background: #dee8ff;
      }
      &.active {
        color: #3370ff;
        background: #dee8ff;
      }
    }
  }
  .interval-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 20px;
    border-bottom: 1px solid #dfe1e6;
    margin-bottom: 10px;
    .line {
      width: 50px;
      text-align: center;
    }
    .left {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .unit {
      min-width: 30px;
      margin-left: 10px;
    }
  }
  .interval-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}
.interval-wrap {
  position: relative;
  font-size: 14px;
  color: #c3ccd9;
  width: 100%;
  height: 32px;
  line-height: 32px;
  padding: 0 28px 0 12px;
  border-radius: 2px;
  border: 1px solid #dadee9;
  background: #ffffff;
  margin-bottom: 0;
  .text-box {
    color: #a4a8b0;
  }
  .text-active {
    color: #606266;
  }
}
</style>
