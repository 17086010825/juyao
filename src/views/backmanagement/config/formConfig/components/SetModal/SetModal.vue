<!--
 * @Author: bowen
 * @Date: 2023-01-18 13:04:47
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-02 16:19:36
 * @Description: 配置
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { formConfigDetailList, saveFormConfigDetailList } from '@/api/backmanagement'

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
  data: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'after-modal-submit'])
const list = ref([])
// 按钮提交loading
const submitLoading = ref(false)

const submit = async () => {
  submitLoading.value = true

  // 去除不让编辑的
  const arr = list.value.filter((item) => {
    return item.flagEdit === 1
  })
  await saveFormConfigDetailList(props.data.id, props.data.version, arr)
  ElMessage.success({
    message: '设置成功！',
  })
  submitLoading.value = false
  emits('after-modal-submit')
}

watch(
  () => props.data,
  async (data) => {
    const res = await formConfigDetailList(data.id)
    list.value = res.data
  }
)
</script>

<template>
  <div>
    <el-dialog :model-value="visible" :title="title" destroy-on-close width="500px" @close="emits('close')">
      <el-table :data="list">
        <el-table-column prop="filedName" label="表单项" />
        <el-table-column label="是否必填">
          <template #default="{ row }">
            <el-switch
              v-model="row.flagRequired"
              :active-value="1"
              :inactive-value="0"
              :disabled="!Boolean(row.flagEdit)"
            />
          </template>
        </el-table-column>
      </el-table>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="emits('close')">取 消</el-button>
          <el-button type="primary" :loading="submitLoading" @click="submit">提 交</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
