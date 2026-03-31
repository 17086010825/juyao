<!--
 * @Description: 二手房源- 新增房源-校验房源及电话号是否有重复
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-10 17:48:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-10 19:53:30
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'

const { jumpMenu } = useJump()
const emits = defineEmits(['close', 'closeLink'])
const props = defineProps({
  // 重盘类型 1:有效房源 2：无效房源
  type: {
    type: Number as PropType<1 | 2>,
    required: true,
  },
  // 剩余失败次数
  count: {
    type: Number,
    default: 0,
  },
  // 重盘id
  houseId: {
    type: String,
    default: null,
  },
  // 重盘房源编码
  codeDeal: {
    type: String,
    default: null,
  },
  // 电话号是否重复
  isRepetition: {
    type: Boolean,
    default: false,
  },
  // 交易中失败的联系人
  contacts: {
    type: String,
    default: null,
  },
})

const handleLink = () => {
  jumpMenu('secondHandDetail', { id: props.houseId })
  emits('closeLink')
}

const title = computed(() => {
  return `录入失败，今日剩余录入失败次数${props.count || '-'}次`
})

// 关闭弹窗
const closeDialog = () => {
  emits('close')
}
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      center
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDialog"
    >
      <div class="tip-header">{{ title }}</div>

      <!-- 与有效房源重复 -->
      <div v-if="type === 1" class="tip-content">
        <div>
          <span>该房源在系统中存在有效房源，且与您录入的电话</span>
          <span class="information-text">{{ isRepetition ? '有' : '无' }}重复</span>
        </div>
        <div class="tip-content-item">
          房源编号为：<span class="information-code">{{ codeDeal }}</span>
        </div>
        <div class="tip-content-item">
          <span>系统限制每个账号当日可录入失败10次，超出10次当日不可录入房源，次日凌晨方可正常录入房源。</span>
        </div>
      </div>

      <!-- 与无效房源重复 -->
      <div v-if="type === 2" class="tip-content">
        <div>
          <span>该房源在系统中存在无效房源，且与您录入的电话</span>
          <span class="information-text">{{ isRepetition ? '有' : '无' }}重复</span>
        </div>
        <div class="tip-content-item">
          房源编号为：<span class="information-code">{{ codeDeal }}</span>
        </div>
        <div class="tip-content-item">
          <span>系统限制每个账号当日可录入失败10次，超出10次当日不可录入房源，次日凌晨方可正常录入房源。</span>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button type="default" style="width: 120px" @click="closeDialog">取 消</el-button>
          <el-button type="primary" @click="handleLink">查看房源详情</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tip-header {
  font-size: 16px;
  font-weight: bold;
  display: flex;
  justify-content: center;
  padding-bottom: 20px;
}
.tip-content {
  font-size: 15px;
  .information-text {
    color: #f44336;
  }
  .information-code {
    color: #409eff;
  }
  .tip-content-item {
    padding-bottom: 10px;
  }
}
.dialog-footer {
  padding-bottom: 40px;
}
</style>
