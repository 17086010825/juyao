<!--
 * @Description: 
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-01 16:07:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 21:13:13
-->
<script setup lang="ts">
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import { secondDealContractsCompleteSigning } from '@/api/trade/Contracts/index.ts'
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  row: Object,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  imgList: [],
})

const handleSubmit = () => {
  secondDealContractsCompleteSigning({
    id: props.row.id,
    uploadUrl: form.imgList,
    version: props.row.version,
  }).then(() => {
    emits('close')
  })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form">
      <div>请确保所有签约方都在纸质合同上完成签字盖章</div>
      <div>提交后合同的状态会变为已签约,关于本合同的所有内容将不可更改</div>
      <div>请上传已完成签字盖章的合同扫描件</div>

      <el-form-item style="margin-top: 32px">
        <ImageUploadVue
          :img-list="form.imgList"
          @upload="(data) => (form.imgList = data)"
          file-type="second_deal"
          suggest-size-label="请上传已完成签字盖章的合同扫描件;支持格式:jpg、jpeg、png"
        />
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

<style lang="scss" scoped></style>
