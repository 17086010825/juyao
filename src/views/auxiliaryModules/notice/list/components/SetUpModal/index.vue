<script setup lang="ts">
import { ElMessage } from 'element-plus'

import * as api from '@/api/auxiliaryModules/notice'
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  row: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const modalFormRef = ref()

const form = reactive({
  hour: '',
})

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.row.type === 'top') {
          await api.noticeSetUpTop({ id: props.row.data.id, ...form, flag: 1 })
          ElMessage.success({
            message: '置顶成功！',
          })
        } else {
          await api.noticeSetUpPlacement({
            id: props.row.data.id,
            ...form,
            flag: 1,
          })
          ElMessage.success({
            message: '投放成功！',
          })
        }
        emits('close')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      if (props.row.type === 'top') {
        form.hour = props.row.data.topLength
      } else if (props.row.type === 'placement') {
        form.hour = props.row.data.pushLength
      } else {
        form.hour = null
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="row.title"
    destroy-on-close
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="120px"
      label-suffix=":"
    >
      <el-form-item
        :label="`${row.type === 'top' ? '置顶' : '投放'}时间`"
        prop="hour"
      >
        <div>
          <el-input
            v-model="form.hour"
            :placeholder="`请输入${row.type === 'top' ? '置顶' : '投放'}时间`"
          >
            <template #append>小时</template>
          </el-input>
          <div>
            {{
              row.type === 'top'
                ? '注:置顶至该通知通告会显示在列表的最上方'
                : '注:投放指用户登录成功后会以弹窗的形式收到通知公告'
            }}
          </div>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style scoped></style>
