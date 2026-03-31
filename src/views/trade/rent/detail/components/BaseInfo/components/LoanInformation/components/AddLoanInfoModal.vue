<!--
 * @Author: bowen
 * @Date: 2023-02-06 15:02:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 19:11:01
 * @Description: 新增贷款信息
-->

<script setup lang="ts">
import UploadLoanImageVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/LoanInformation/components/UploadLoanImage.vue'
defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  tel: '',
  imgList: ['http://192.168.0.3/8888/second_deal/2023/02/11/15690311636958128.webp'],
})

const handleUpload = async (arr) => {
  form.imgList = arr
}

const handleSubmit = () => {
  // modalFormRef.value.validate(async (valid) => {
  //   if (valid) {
  //   }
  // })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form">
      <el-form-item>
        <UploadLoanImageVue file-type="second_deal" :max="20" :img-list="form.imgList" @upload="handleUpload" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
