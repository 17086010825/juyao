<!--
 * @Author: bowen
 * @Date: 2023-02-08 19:21:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 17:40:54
 * @Description: 业务项目单
-->
<script setup lang="ts">
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'
import * as api from '@/api/trade/finance/detail/incomeAndExpenditure/businessProject'
import { ElMessage } from 'element-plus'
import { useIAEStore } from '@/views/trade/financeTrade/detail/store/useIAEStore'

const IAEStore = useIAEStore()

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'refresh'])

const activeTab = ref('rule')

const modalFormRef = ref(null)
const submitLoading = ref(false)
// 金额用
const form = reactive({
  /** 金额 */
  amount: null,
})

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await api.saveBusinessProjectList({
          ...form,
          dealId: infoStore.primaryId,
        })

        ElMessage.success('提交成功!')
        emits('close')
        // 刷新列表
        IAEStore.getBusinessProjectList()
      } catch (error) {
        // handle error
      } finally {
        submitLoading.value = false
      }
    }
  })
}

/**
 * @description:dialog展示时
 * @return {*}
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      if (props.data.id) {
        const { data } = await api.previewBusinessProjectList(props.data)
        form.amount = data
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    width="1000px"
    destroy-on-close
    @close="
      () => {
        emits('close')
      }
    "
  >
    <el-form ref="modalFormRef" :model="form" label-width="120px">
      <el-form-item
        prop="amount"
        label="佣金金额"
        width="200px"
        v-number="2"
        :rules="[
          { required: true, message: '请填写佣金金额', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.amount" placeholder="请填写佣金金额" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.el-input-group) {
  width: 300px;
}
</style>
<style>
.el-table-selected {
  background: var(--el-color-primary-light-9) !important;
}
</style>
