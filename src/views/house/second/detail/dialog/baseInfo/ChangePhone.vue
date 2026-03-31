<!--
 * @Description: 修改电话号
 * @Date: 2023-01-11 16:03:32
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-18 13:30:31
 * @FilePath: \juyao-platform\src\views\house\second\detail\dialog\baseInfo\ChangePhone.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'

import { editRealNumber, queryRealNumber } from '@/api/house/second/detail'
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  id: String, //房源id
  info: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel', 'refresh'])
const visible = ref(true)
const ruleFormRef = ref()
const form = reactive({
  id: props.id,
  contacts: [],
})
const dialog = reactive({
  errorDialog: false,
  errorMessage: '',
})

const rules = ref({
  contactTel: { required: true, message: '请填入手机号', trigger: 'blur' },
})
watchEffect(() => {
  Object.assign(form, props.info)
})

// 获取真实电话
// const getPhone = async () => {
//   const res = await queryRealNumber(props.id)
//   if (res.data.flagSucceed) {
//     form.contacts = res.data.contactList || []
//     console.log('🚀 ~ file: ChangePhone.vue:31 ~ getPhone ~ form.contacts', res, form.contacts)
//   } else {
//     dialog.errorDialog = true
//     dialog.errorMessage = res.data.failCount
//   }
// }
// 新增
const onAdd = (index) => {
  form.contacts.push({})
}

// 删除
const onDelete = (index) => {
  form.contacts.splice(index, 1)
}

const onCancel = () => {
  emit('onCancel')
}
// 提交
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      console.log('提交')
      editRealNumber(form).then(() => {
        ElMessage.success('修改成功')
        emit('refresh')
        emit('onCancel')
      })
    }
  })
}

initEnum()
</script>
<template>
  <div>
    <el-dialog v-model="visible" title="修改电话" width="800px" :before-close="onCancel">
      <el-form ref="ruleFormRef" :model="form" label-width="120px">
        <el-form-item
          v-for="(item, index) in form.contacts"
          :key="index"
          label="联系电话"
          :prop="'contacts[' + index + ']contactTel'"
          :rules="rules.contactTel"
        >
          <div class="box">
            <el-select v-model="item.ownerRelation">
              <el-option
                v-for="item in enumMap['guest_relation']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
            <el-input v-model="item.contactTel" />
            <el-button style="margin-left: 10px" type="primary" @click="onAdd(index)">新增</el-button>
            <el-button v-if="index !== 0" type="danger" @click="onDelete(index)">删除</el-button>
          </div>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit(ruleFormRef)">提交</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<style lang="scss" scoped>
.box {
  display: flex;
}
</style>
