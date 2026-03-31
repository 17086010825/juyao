<!--
 * @Description: 装修-公司信息
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2022-03-18 09:16:33
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-12-03 09:44:17
-->
<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="600px">
      <el-form ref="form" :model="data.form" label-width="100px">
        <el-form-item
          label="公司名称"
          prop="companyName"
          :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
        >
          <el-input v-model.trim="data.form.companyName" placeholder="请输入" />
        </el-form-item>
        <el-form-item
          label="企业执照"
          prop="licenseList"
          :rules="[{ required: true, message: '请上传', trigger: 'change' }]"
        >
          <!--          <FileUploadNew-->
          <!--            folder-name="materialCompany"-->
          <!--            up-load-fun-->
          <!--            del-flag-->
          <!--            :form="form"-->
          <!--            :photo-name="'licenseList'"-->
          <!--            :cover="false"-->
          <!--            :max-num="1"-->
          <!--            @uploadImgFun="uploadChange($event, 'licenseList')"-->
          <!--            @delUploadImg="deleteChange($event, 'licenseList')"-->
          <!--          />-->
          <!--          {{ data }}-->
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=materialCompany"
            :img-list="data.form.licenseList"
            :max="1"
            @upload="licenseListHandleUpload"
          />
        </el-form-item>
        <el-form-item
          label="质保单"
          prop="policyList"
          :rules="[{ required: true, message: '请上传', trigger: 'change' }]"
        >
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=materialCompany"
            :img-list="data.form.policyList"
            :max="1"
            @upload="policyListHandleUpload"
          />
          <!--          <FileUploadNew-->
          <!--            folder-name="materialCompany"-->
          <!--            up-load-fun-->
          <!--            del-flag-->
          <!--            :form="form"-->
          <!--            :photo-name="'policyList'"-->
          <!--            :cover="false"-->
          <!--            :max-num="1"-->
          <!--            @uploadImgFun="uploadChange($event, 'policyList')"-->
          <!--            @delUploadImg="deleteChange($event, 'policyList')"-->
          <!--          />-->
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="pr-32">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定 </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
// import FileUploadNew from '@/components/FileUpload/new'
import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    id: '',
    companyName: '',
    businessLicense: '',
    qualityPolicy: '',
    licenseList: [],
    policyList: [],
  },
})

const { visible } = toRefs(data)

const title = computed(() => {
  return props.type === 'edit' ? '编辑' : '新增'
})

function onCreated() {
  if (props.type === 'edit') initForm()
}

onCreated()

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const params = {
        id: props.type === 'edit' ? props.data.id : '',
        companyName: data.form.companyName,
        // businessLicense: data.form.licenseList.map((v) => v.fullUrl).join(),
        // qualityPolicy: data.form.policyList.map((v) => v.fullUrl).join(),
        businessLicense: data.form.licenseList,
        qualityPolicy: data.form.policyList,
      }
      console.log('params:::', params)
      const fetchFun = props.type === 'edit' ? api.editMaterialCompany : api.addMaterialCompany
      const res = await fetchFun(params)
      successMessage('操作成功!')
      emit('determine')
    }
  })
}

function initForm() {
  const propsData = props.data
  data.form = Object.assign(data.form, propsData)

  // 图片回显
  data.form.licenseList = propsData.businessLicense
  data.form.policyList = propsData.qualityPolicy
  // data.form.licenseList = [
  //   {
  //     fullUrl: propsData.businessLicense,
  //     url: propsData.businessLicense,
  //   },
  // ]
  // data.form.policyList = [
  //   {
  //     fullUrl: propsData.qualityPolicy,
  //     url: propsData.qualityPolicy,
  //   },
  // ]
}

function licenseListHandleUpload(list = []) {
  data.form.licenseList = list
}
function policyListHandleUpload(list = []) {
  data.form.policyList = list
}
// function uploadChange(obj, fieldType) {
//   const imageUrl = data.form[fieldType].map((v) => v.url)
//   const newImgList = [...imageUrl, ...obj.uris]
//   data.form[fieldType] = newImgList.map((v) => ({
//     fullUrl: `${obj.domainName}${v}`,
//     url: `${v}`,
//   }))
// }
//
// function deleteChange(index, fieldType) {
//   data.form[fieldType].splice(index, 1)
// }

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped></style>
