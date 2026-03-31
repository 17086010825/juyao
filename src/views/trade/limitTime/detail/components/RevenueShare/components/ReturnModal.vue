<!--
 * @Author: bowen
 * @Date: 2023-02-10 10:35:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-12 10:02:31
 * @Description: 设置投资返还单
-->
<script setup lang="ts">
import * as api from '@/api/trade/limit/detail/revenueShare'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import { deepClone } from '@/utils/common'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'complete'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive<any>({
  list: [],
})

const investData = ref({
  detailsVOList: [],
})
const handleUpload = (e) => {
  form.fileUrls = e.map((i) => i.url)
}

/**
 * @description:提交
 * @return {*}
 */
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true

      form.investId = props.data.id
      form.investPrice = props.data.investPrice

      try {
        if (props.type === 'add') {
          await api.saveInvestmentReturnForms(form)
        } else if (props.type === 'edit') {
          await api.InvestmentReturnFormsEdit(form)
        }
        ElMessage.success('修改成功')

        emits('close')
        emits('complete')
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
      if (props.type === 'add') {
        // 新增时 data里的id是投资人id
        api
          .previewBeforeInvestmentReturnForms({
            investId: props.data.id,
          })
          .then((res) => {
            investData.value = res.data
          })
      } else if (props.type === 'edit') {
        // 编辑时id是单据id
        api
          .InvestmentReturnFormsBeforeEditPreview({
            voucherId: props.data.id,
          })
          .then((res) => {
            Object.assign(form, res.data)
          })
      }
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="150px">
      <div class="jy-align-center">
        <div>{{ props.data.investRoleName }}</div>
        <div style="margin-left: 24px">
          {{ data.investDeptName }}
          {{ data.investUserName }}
        </div>
      </div>
      <el-table :data="investData.detailsVOList">
        <el-table-column prop="typeName" label="类型" />
        <el-table-column prop="investPrice" label="投资款总计(元)" />
        <el-table-column prop="waitPrice" label="待返投资款(元)" />
        <el-table-column prop="returnPrice" label="返还金额(元)" />
      </el-table>

      <el-divider content-position="center">银行信息</el-divider>
      <el-form-item
        prop="remark"
        label="备注"
        :rules="[
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请填写备注"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
      <el-form-item prop="fileUrls" label="证明材料">
        <FileUploadVue
          file-type="voucher_deal"
          accept="image/png,image/jpeg"
          tip="不超过20张,格式jpg,png,jpeg"
          @upload="handleUpload"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >提 交</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.tag_box {
  margin-top: 12px;
  background: #eee;
  padding: 12px;
  border-radius: 3px;
  &_tag {
    background: #fff;
    display: inline-block;
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
    margin-right: 12px;
  }
}
.block {
  width: 532px;
  background: #f0f1f2;
  border: 1px solid #e4e7ec;
  margin-top: 17px;
  padding: 12px;
}
</style>
