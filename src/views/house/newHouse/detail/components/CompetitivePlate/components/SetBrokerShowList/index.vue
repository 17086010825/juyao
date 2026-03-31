<!--
 * @Author: bowen
 * @Date: 2022-11-08 15:13:46
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-10 14:21:51
 * @Description: 设置竞品盘
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { queryCompetitivePlate, setCompetitivePlate } from '@/api/house/newHouse/detail/competitivePlate'
import { useInfoStore } from '../../../../store/useInfoStore'

const infoStore = useInfoStore()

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
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

// 按钮提交loading
const submitLoading = ref(false)

const competitivePlate = ref(null)

const submit = async () => {
  submitLoading.value = true

  try {
    await setCompetitivePlate({
      houseId: props.data.id,
      showType: competitivePlate.value,
      version: props.data.version,
    })
    ElMessage.success({ message: '修改成功！' })
    emits('close')
  } catch {}

  submitLoading.value = false
}

watch(
  () => props.visible,
  async () => {
    if (props.visible) {
      const res = await queryCompetitivePlate({ houseId: infoStore.houseId })
      competitivePlate.value = res.data
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close width="400px" @close="emits('close')">
    <el-radio-group v-model="competitivePlate">
      <el-radio :label="2">公司竞品盘</el-radio>
      <el-radio :label="0">住房宝竞品盘</el-radio>
    </el-radio-group>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
