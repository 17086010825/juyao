<!--
 * @Description: 添加陪签人
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 20:24:06
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import useRules from '@/hook/useRules'
import useEnum from '@/hook/useEnum'
import { dealConfigSignsSave, dealConfigSignsUpdate, dealConfigSignssSee } from '@/api/trade'
import UploadLoanImage from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/LoanInformation/components/UploadLoanImage.vue'
import { getTreeNodePath } from '@/utils/utils'
import * as commonApi from '@/api/common'

const props = defineProps({
  dialogType: {
    type: String as PropType<'new' | 'edit'>,
    default: 'new',
  },
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const { enumMap, initEnum } = useEnum()
const Rule = useRules()

const formRef = ref()
const formData = reactive({
  accompanySignType: '',
  employee: '',
  employeeName: '',
  credentialPic: '',
  credentialCode: '',
  userIdList: [],
  userId: '',
  idCard: '',
  phone: '',
  status: '',
  version: 0,
  urls: [],
  brokerCard: '',
})

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
    if (formData.userIdList.length) {
      formData.userId = formData.userIdList[formData.userIdList.length - 1]
    }
    if (props.dialogType === 'new') {
      onSave()
    }
    if (props.dialogType === 'edit') {
      onEdit()
    }
  })
}

async function onSave() {
  successMessage('保存成功')
  await dealConfigSignsSave(formData)
  emits('complete')
}

async function onEdit() {
  await dealConfigSignsUpdate(formData)
  successMessage('更新成功')
  emits('complete')
}

async function init() {
  initEnum()
  if (props.dialogType === 'edit') {
    const res = await dealConfigSignssSee(props.row.id)
    Object.assign(formData, res.data)
    const treeRes: any = await commonApi.commonDeptAndUserTree()
    const list = getTreeNodePath(treeRes.data, formData.userId, 'id')
    console.log(list)
    formData.userIdList = list
  }
}

init()
</script>
<template>
  <div>
    <el-dialog
      width="400"
      :title="props.dialogType === 'edit' ? '编辑' : '新增'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form ref="formRef" label-width="100px" :model="formData">
        <el-form-item
          label="员工类型"
          prop="accompanySignType"
          :rules="[{ message: '请选择员工类型', required: true, trigger: ['change', 'blur'] }]"
        >
          <el-select v-model="formData.accompanySignType" class="w-100" placeholder="请选择员工类型">
            <el-option
              v-for="item in enumMap['DealSignTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="选择员工"
          prop="userIdList"
          :rules="[{ message: '请选择员工', required: true, trigger: ['change', 'blur'] }]"
        >
          <PeopleSearch v-model="formData.userIdList" placeholder="请选择员工" />
        </el-form-item>
        <el-form-item
          label="员工姓名"
          prop="signName"
          :rules="[{ message: '请填写员工姓名', required: true, trigger: ['change', 'blur'] }]"
        >
          <el-input v-model="formData.signName" :maxlength="50" placeholder="必须与证件中的姓名相同" />
        </el-form-item>
        <el-form-item
          label="证书照片"
          prop="urls"
          :rules="[{ message: '请上传证书照片', required: true, trigger: ['change', 'blur'] }]"
        >
          <ImageUpload
            :img-list="formData.urls"
            :max="9"
            file-type="second_deal"
            @upload="(data) => (formData.urls = data)"
          />
        </el-form-item>
        <el-form-item
          label="证书编号"
          prop="brokerCard"
          :rules="[{ message: '请输入证书编号', required: true, trigger: ['change', 'blur'] }]"
        >
          <el-input v-model="formData.brokerCard" :maxlength="100" placeholder="请输入证书编号" />
        </el-form-item>
        <el-form-item label="身份证号" prop="idCard" :rules="Rule.idCardRule({ required: true })">
          <el-input v-model="formData.idCard" placeholder="请输入身份证号" />
        </el-form-item>
        <el-form-item label="电话号" prop="phone" :rules="Rule.telRule({ required: true })">
          <el-input v-model="formData.phone" placeholder="请输入电话号" />
        </el-form-item>
        <el-form-item
          label="状态"
          prop="status"
          :rules="[{ message: '请选择状态', required: true, trigger: ['change', 'blur'] }]"
        >
          <el-radio-group v-model="formData.status">
            <el-radio :label="1">启用</el-radio>
            <el-radio :label="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss"></style>
