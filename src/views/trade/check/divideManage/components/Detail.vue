<script setup lang="ts">
import { saresDetail } from '@/api/trade/check'

const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close'])
const list = ref([])
function onClose() {
  emits('close')
}

async function init() {
  const res: any = await saresDetail(props.row)
  list.value = res.data.details ?? []
}
init()
</script>
<template>
  <div>
    <el-dialog width="700" :title="'查看分成'" center :model-value="true" :before-close="onClose">
      <el-table :data="list">
        <el-table-column prop="shareUserName" label="分成人" />
        <el-table-column prop="shareReasonName" label="分成理由" />
        <el-table-column prop="shareProportion" label="分成比例" />
      </el-table>
      <footer style="text-align: center; margin: 10px 0">
        <el-button type="" plain @click="onClose">关 闭</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
