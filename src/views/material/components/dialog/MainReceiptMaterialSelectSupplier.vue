<!--  主材验收单 选择供应商弹窗 -->
<template>
  <div class="mainReceiptMaterialCheck">
    <el-dialog v-model="visible" title="选择供应商" width="400px" :before-close="onClose">
      <div class="ul">
        <div
          v-for="item in suppliersEnum"
          :key="item.code"
          :class="code === item.code ? 'active' : ''"
          class="li"
          :value="item.code"
          :label="item.name"
          @click="onChoose(item)"
        >
          {{ item.name }}
        </div>
      </div>
      <template #footer>
        <div class="plr32">
          <el-button @click="onClose">取消</el-button>
          <el-button type="primary" @click="onCommit">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/billCard.scss'
import { errorMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  suppliersEnum: {
    type: Array,
    required: true,
  },
})
const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})
const emit = defineEmits(['close', 'complete'])

const data = reactive({
  code: '',
})
const code = toRef(data, 'code')

function onClose() {
  emit('close')
}

function onChoose(item) {
  data.code = item.code
}

function onCommit() {
  if (!data.code) {
    return errorMessage('请选择供应商')
  }
  emit('complete', data.code)
}
</script>

<style scoped lang="scss">
.mainReceiptMaterialCheck {
  .ul {
    background-color: #f6f9ff;
    border: 1px solid #e4e7ec;
    border-bottom: none;
    .li {
      cursor: pointer;
      padding: 0 20px;
      border-bottom: 1px solid #e4e7ec;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      height: 40px;
      line-height: 40px;
      &.active {
        background-color: #d7deef;
      }
    }
  }
}
</style>
