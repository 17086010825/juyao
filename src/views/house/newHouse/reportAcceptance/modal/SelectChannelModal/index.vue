<!--
 * @Author: zengxianghui
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 08:53:11
 * @Description: modal模板
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import { isLoading as loading } from '@/utils/http'
import useSelectChannelModal from '@/views/house/newHouse/reportAcceptance/hook/useSelectChannelModal'

const { channelList, getChannelList, closeSelectChannelModal, requestSaveAccept } = useSelectChannelModal()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 报备id
  id: {
    type: String,
    required: true,
  },
  // 版本号
  version: {
    type: Number,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<NewHouseType.AcceptForm>({
  id: props.id,
  partners: null,
  version: props.version,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSaveAccept(formState, emits)
    }
  })
}

const init = () => {
  getChannelList(props.id)
}
init()
</script>

<template>
  <div class="partner-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="选择渠道"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSelectChannelModal(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="110px" class="jy-form" :model="formState">
        <el-form-item
          label="选择渠道"
          prop="partners"
          :rules="[
            {
              required: true,
              message: '请选择渠道',
              trigger: 'change',
            },
          ]"
        >
          <el-select v-model="formState.partners" placeholder="请选择渠道" class="jy-el-select">
            <el-option
              v-for="item in channelList"
              :key="item.platformId"
              :label="item.platformName"
              :value="item.platformId"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSelectChannelModal(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确认提交</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
