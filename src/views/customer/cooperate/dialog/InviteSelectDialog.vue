<!--
 * @Description: 合作客-邀请指定人和指定部门
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 08:02:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-14 14:39:36
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/cooperate/types'
import { isLoading as loading } from '@/utils/http'
import useInviteSelectDialog from '@/views/customer/cooperate/hook/useInviteSelectDialog'

const { closeInviteSelectDialog, requestGoOnInvite } = useInviteSelectDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 合作客id
  cooperateId: {
    type: String,
    required: true,
  },
  // person:邀请指定人 department邀请部门
  inviteType: {
    type: String as PropType<'person' | 'department'>,
    required: true,
  },
  // 版本号
  version: {
    type: Number,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.GoOnInviteForm>({
  id: props.cooperateId,
  version: props.version,
  receiverIds: [],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      // 仅存部门当前id,非级联全路径
      formState.receiverIds = formState.receiverIds.map((v) => v[v.length - 1])
      requestGoOnInvite(formState, emits)
    }
  })
}

console.log('props.inviteType:::::::::>', props.inviteType)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="继续邀请"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeInviteSelectDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item label="邀请对象" class="mix-wrap"
          >{{ props.inviteType === 'person' ? '指定人' : '指定部门' }}
        </el-form-item>
        <el-form-item
          prop="receiverIds"
          :rules="[
            {
              required: true,
              message: '请选择邀请对象',
              trigger: 'blur',
            },
          ]"
        >
          <!-- 选择人员  -->
          <template v-if="props.inviteType === 'person'">
            <PeopleSearch ref="peopleSearchRef" v-model="formState.receiverIds" input-width="410px" multiple />
          </template>
          <!-- 选择部门 -->
          <template v-if="props.inviteType === 'department'">
            <DeptSearch ref="deptSearchRef" v-model="formState.receiverIds" input-width="410px" multiple />
          </template>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeInviteSelectDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
