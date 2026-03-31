<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 08:35:15
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import {
  bankDeptModification,
  bankDeptSave,
  bankDeptUpdate,
  bankManagesListData,
} from '@/api/financial'
import useBank from '@/hook/useBank'
import { getTreeNodePath } from '@/utils/utils'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'after-modal-submit'])

const { bankInfoList, getBankManagesList } = useBank()

const defaultParams = () => ({
  bankInfo: '',
  cardCode: '',
  cardNum: '',
  flagValid: 1,
  userId: '',
  userIdList: [],
  clearUserId: false,
  userName: '',
  usingSubject: 1,
  fnumber: '',
  fshortname: '',
  remark: '',
  attribute: 1,
  bankCode: null,
  licenseFullName: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  bankInfo: [{ required: true, message: '请选择银行名称', trigger: 'change' }],
  cardNum: [
    { required: true, message: '请输入银行卡号', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value.length < 10) {
          callback(new Error('银行卡格式不正确'))
        } else {
          callback()
        }
      },
      trigger: 'blur',
    },
  ],
  flagValid: [{ required: true, message: '请选择状态', trigger: 'change' }],
  userId: [{ required: true, message: '请选择所属人', trigger: 'blur' }],
  usingSubject: [
    { required: true, message: '请选择使用主体', trigger: 'change' },
  ],
  fnumber: [{ required: true, message: '请输入银行编码', trigger: 'change' }],
})

const submit = async () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const fn = props.type === 'add' ? bankDeptSave : bankDeptUpdate
      fn(form)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '修改成功！',
            })
            emits('after-modal-submit')
          } else {
            ElMessage({
              type: 'warning',
              message: res.message,
            })
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}
// type为edit时 赋值form
watch(
  () => props.data,
  () => {
    if (props.data) {
      if (props.data.id) {
        Object.assign(form, props.data)
        bankDeptModification(props.data.id).then((res) => {
          Object.assign(form, res.data)
          console.log(form)
        })
      }
    }
  },
)
// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      getBankManagesList()

      if (props.data?.id) {
        Object.assign(form, props.data)
        bankDeptModification(props.data.id).then((res) => {
          Object.assign(form, res.data)
        })
      }
    } else {
      Object.assign(form, defaultParams())
    }
  },
)

watch(
  () => form.userIdList,
  (val) => {
    if (val && val.length > 0) {
      form.userId = form.userIdList[form.userIdList.length - 1]
    }
  },
)

watch(
  () => form.bankInfo,
  (val) => {
    const res = bankInfoList.find((e) => e.bankName === val)
    if (res) {
      form.bankCode = res.bankCode
    }
  },
)

const handlePeopleSearchReady = (tree) => {
  // 人员回显
  if (form?.userId) {
    const path = getTreeNodePath(tree, form.userId, 'id')
    console.log(path)
    form.userIdList = path
  }
}

// const peopleSearchRef = ref()
const onChange = (record) => {
  console.log(record)
  form.userId = record.id
  form.userName = record.userNick
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" label-width="95px" :rules="rules">
      <el-form-item label="银行名称" prop="bankInfo">
        <el-select
          v-model="form.bankInfo"
          placeholder="支持模糊检索"
          filterable
          :disabled="type === 'edit'"
        >
          <el-option
            v-for="item in bankInfoList"
            :key="item.bankCode"
            :label="item.bankName"
            :value="item.bankName"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="银行卡号" prop="cardNum">
        <el-input v-model="form.cardNum" />
      </el-form-item>
      <el-form-item label="执照全称" prop="licenseFullName">
        <el-input v-model="form.licenseFullName" />
      </el-form-item>

      <el-form-item label="使用主体" prop="usingSubject">
        <el-select v-model="form.usingSubject" placeholder="">
          <el-option label="门店" :value="1" />
          <el-option label="公司" :value="2" />
        </el-select>
      </el-form-item>
      <el-form-item label="银行卡属性">
        <el-radio v-model="form.attribute" :label="0">对公</el-radio>
        <el-radio v-model="form.attribute" :label="1">对私</el-radio>
      </el-form-item>
      <el-form-item label="所属人" prop="userId">
        <PeopleSearch
          v-model="form.userIdList"
          @change="onChange"
          @ready="handlePeopleSearchReady"
        />
        <!--          :form="form"-->
        <!--          :key-name="'userIdList'"-->
        <!--          :clear-flag="form.clearUserId"-->
        <!--          style="font-size: 12px; width: 100%"-->
        <!--          placeholder-default=" "-->
      </el-form-item>
      <el-form-item label="状态" prop="flagValid">
        <el-select v-model="form.flagValid" placeholder="" filterable>
          <el-option label="启用" :value="1" />
          <el-option label="未启用" :value="0" />
        </el-select>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input v-model="form.remark" type="textarea" />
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

<style lang="scss" scoped></style>
