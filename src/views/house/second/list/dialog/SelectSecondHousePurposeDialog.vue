<!--
 * @Description: 二手房源-新增房源-选择用途
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 14:02:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-14 14:14:54
-->
<script setup lang="ts">
// TODO: UI缺少icon(svg)
import FinancialIcon from '@/assets/svg/financial.svg?component'
import FitmentIcon from '@/assets/svg/fitment.svg?component'
import TransferIcon from '@/assets/svg/transfer.svg?component'

const emits = defineEmits(['close', 'checked'])
const props = defineProps({
  // 枚举
  enums: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

// 关闭弹窗
const closeDialog = () => {
  emits('close')
}

const enumMap = computed(() => {
  return props.enums || []
})

const getIconComponent = (code: number) => {
  // 1:住宅 2：别墅 3：公寓 4：商铺 5：写字楼 8：车位
  const componentEnum = {
    1: FinancialIcon,
    2: FitmentIcon,
    3: TransferIcon,
    4: TransferIcon,
    5: TransferIcon,
    8: TransferIcon,
  }
  return componentEnum[code]
}

const handleCheckedPurpose = (purpose: number) => {
  emits('checked', purpose)
}
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="500px"
      title="选择房屋用途"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDialog"
    >
      <div class="purpose-list">
        <div
          v-for="item in enumMap['HousePurposeEnum']"
          :key="item.code"
          class="purpose-list-item"
          @click="handleCheckedPurpose(item.code)"
        >
          <component :is="getIconComponent(item.code)" class="icon" />
          <div class="label">{{ item.label }}</div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.purpose-list {
  display: grid;
  grid-template-columns: 150px 150px 150px;
  grid-template-rows: 100px 100px;
  .purpose-list-item {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    &:hover {
      cursor: pointer;
      transform: scale(1.1);
      transition: all 0.2s;
      color: #2196f3;
    }
    .icon {
      margin-bottom: 8px;
    }
    .label {
      font-size: 16px;
      font-weight: bold;
    }
  }
}
:deep(.el-dialog__body) {
  padding-top: 10px;
}
</style>
