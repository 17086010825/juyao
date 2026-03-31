<!--
 * @Author: bowen
 * @Date: 2023-01-17 13:20:55
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:13:00
 * @Description: 查看规则modal
-->
<script setup lang="ts">
import useReportRulesHook from '@/views/house/newHouse/detail/components/ReportRules/hooks/useData'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  id: String,
})

const emits = defineEmits(['close', 'after-modal-submit'])

const { data, get } = useReportRulesHook()

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      get(props.id)
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    append-to-body
    @close="emits('close')"
  >
    <div style="padding: 24px">
      <div class="key">报备要求</div>
      <div class="value">{{ data.reportRequirement }}</div>
      <div class="key">接待流程</div>
      <div class="value">{{ data.receptionProcess }}</div>
      <div class="key">复访原则</div>
      <div class="value">{{ data.revisitPrinciple }}</div>
      <div class="key">判客规则</div>
      <div class="value">{{ data.judgeRule }}</div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.key {
  color: var(--jy-color-grey);
}
.value {
  margin-bottom: 12px;
}
</style>
