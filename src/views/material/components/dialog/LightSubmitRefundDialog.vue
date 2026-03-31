<!--
 * @Description: 轻辅退料单-提交操作-选择对应的审核文员
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-02-08 08:59:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-08 18:34:00
-->
<template>
  <el-dialog title="提交" :model-value="visible" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="轻辅文员"
          prop="clerkId"
          :rules="[{ required: true, message: '请选择轻辅文员', trigger: 'change' }]"
        >
          <el-select v-model="form.clerkId" placeholder="请选择轻辅文员" filterable>
            <el-option v-for="item in clerkList" :key="item.userId" :label="item.userName" :value="item.userId" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  otherCode: {
    type: String,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealType: {
    type: [String, Number],
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
  clerkList: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    dealCode: props.dealCode,
    otherCode: props.otherCode,
    type: props.dealType,
    clickType: 0, // 0提交,2修改3作废,4审核通过,5驳回,6反审核
    clerkId: '',
    clerkName: '',
  },
})
const { visible, form } = toRefs(data)

watch(
  () => data.form.clerkId,
  (val) => {
    if (val) {
      const findObj: any = props.clerkList.find((v: any) => v.userId === val)
      data.form.clerkName = findObj.userName
    }
  }
)

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightRefundChangeStatus(data.form)
      if (res.code === 200) {
        successMessage('操作成功!')
        emit('determine')
      }
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped></style>
