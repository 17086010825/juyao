<!--
 * @Description: 轻辅人工验收单 新增弹窗
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 20:59:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-27 21:41:16
-->

<template>
  <div>
    <el-dialog
      :title="dialogType === 0 ? '新增' : '修改'"
      :model-value="$props.data.visible && delay"
      width="700px"
      :before-close="onClose"
    >
      <el-form ref="formRef" :model="form" :rules="rules">
        <el-form-item v-if="dialogType === 0" label="选择工种" prop="workCode">
          <el-select v-model="form.workCode" class="hz-w100p">
            <el-option v-for="item in workList" :key="item.workCode" :value="item.workCode" :label="item.workName" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" />
        </el-form-item>
        <el-form-item label="验收图片" prop="pic">
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
            :img-list="form.picList"
            @upload="($event) => (form.picList = $event)"
          />
          <!--          <FileUpload class="hz-w100p" :form="form" photo-name="picList" />-->
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {
  decorationAcceptanceReceipt,
  decorationAcceptanceReceiptGet,
  decorationAcceptanceReceiptSave,
  decorationAcceptanceReceiptUpdate,
} from '@/api/renovation'

import { reactive, ref } from 'vue'
import useMaterialStore from '@/views/material/store'
import { deepClone } from '@hz_org/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  dialogType: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const formRef = ref()

const data = reactive({
  form: {
    workCode: '',
    remark: '',
    pic: '',
    picList: [],
  },
  workList: [],
  delay: true,
  rules: {
    workCode: { required: true, message: '请选择工种', trigger: 'blur' },
  },
  images: [],
})
const { form, workList, delay, rules, images } = toRefs(data)
function onCreated() {
  if (props.dialogType === 1) {
    getDetails()
  }
  if (props.dialogType === 0) {
    getWorkType()
  }
}
onCreated()

function getDetails() {
  data.delay = false
  decorationAcceptanceReceiptGet((props.data.details || {}).code).then((res) => {
    if (res.code === 200) {
      data.delay = true
      data.images = deepClone(res.data.images || []) as any
      data.form.picList = deepClone(res.data.images || []) as any
      data.form.remark = res.data.remark
      Object.assign(data.form, res.data)
    }
  })
}

function getWorkType() {
  data.delay = false
  decorationAcceptanceReceipt({
    type,
    dealCode,
    dealId,
  })
    .then((res) => {
      if (res.code === 200) {
        data.workList = res.data.childs || []
        data.delay = true
      } else {
        onClose()
      }
    })
    .catch(() => {
      onClose()
    })
}

function onClose() {
  emit('close')
}

function onCommit() {
  formRef.value.validate((flag) => {
    // 图片数组数据转换
    let images = data.form.picList.map((e) => {
      return {
        ...e,
        flagDel: 0,
      }
    })
    // 需要删除的图片
    const delImages = data.images.filter((e) => data.form.picList.findIndex((v) => e.fullUrl === v.fullUrl) === -1)
    if (!images.length) {
      errorMessage('至少上传一张验收图片!')
      flag = false
    }
    images = images.concat(
      delImages.map((e) => {
        e.flagDel = 1
        return e
      })
    )
    console.log(images, delImages)
    if (flag) {
      const resData = data.workList.find((e) => e.workCode === data.form.workCode) || {}
      const formData = {
        ...data.form,
        ...resData,
        images,
        type,
        dealCode,
        dealId,
        remark: data.form.remark,
      }
      const request =
        props.dialogType === 0 ? decorationAcceptanceReceiptSave(formData) : decorationAcceptanceReceiptUpdate(formData)
      request.then((res) => {
        if (res.code === 200) {
          successMessage('新增成功')
          emit('complete')
        }
      })
    }
  })
}
</script>

<style scoped lang="scss">
.dialog-footer {
  padding-right: 30px;
}
</style>
