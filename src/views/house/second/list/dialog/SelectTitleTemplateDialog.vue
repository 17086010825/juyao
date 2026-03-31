<!--
 * @Description: 新增二手房源：选择房源标题模板
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-10 20:28:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-13 14:07:27
-->
<script setup lang="ts">
import * as api from '@/api/house/second/list'
import useJump from '@/hook/useJump'

const { jumpMenu } = useJump()
const emits = defineEmits(['close', 'select'])
const props = defineProps({
  // 用途
  purpose: {
    type: Number,
    default: null,
  },
  // 小区名称
  nameVillage: {
    type: String,
    default: null,
  },
  // 几室
  numBedroom: {
    type: Number,
    default: null,
  },
  // 几厅
  numLivingRoom: {
    type: Number,
    default: null,
  },
  // 几卫
  numRestRoom: {
    type: Number,
    default: null,
  },
  // 建筑面积
  buildArea: {
    type: String,
    default: null,
  },
})
// 关闭弹窗
const closeDialog = () => {
  emits('close')
}

const list = ref([])
const paramsState = reactive({
  purpose: props.purpose,
  nameVillage: props.nameVillage,
  numBedroom: props.numBedroom,
  numLivingRoom: props.numLivingRoom,
  numRestRoom: props.numRestRoom,
  buildArea: props.buildArea,
})

const handleSelect = (item) => {
  emits('select', item)
}

const init = async () => {
  const res: any = await api.getSecondHouseTitleTemplate(paramsState)
  list.value = res.data || []
}

init()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="选择房源标题模板"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDialog"
    >
      <div class="template-content">
        <div v-for="(item, index) in list" :key="index" class="template-item" @click="handleSelect(item)">
          【{{ index + 1 }}】{{ item }}
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.template-content {
  .template-item {
    margin-bottom: 10px;
    font-size: 16px;
    padding: 6px 0px;
    background: #f6f9ff;
    &:hover {
      background: #e7efff;
      cursor: pointer;
    }
  }
}
:deep(.el-dialog__body) {
  padding-top: 0;
}
</style>
