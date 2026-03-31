<!--
 * @Description:修改房屋图片人、户型图片人、VR拍摄人、户型图片人、钥匙人
 * @Date: 2023-01-13 16:05:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-08 13:08:07
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\agent\EditPeople.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { floorImageEdit, modifyImage, modifyVRPerson } from '@/api/house/second/detail'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
const props = defineProps({
  title: String,
  id: String,
})
// TODO:根据类型判断屋图片人、户型图片人、VR拍摄人、户型图片人、钥匙人
const emit = defineEmits(['onCancel'])
const form = ref()
const state = reactive({
  visible: true,
  loading: false,
  form: {
    createByLists: [],
  },
  subData: {
    imageUserId: '',
    deptId: '',
    deptName: '',
    imageUserName: '',
  },
  peopleList: [],
  title: `修改${props.title}`,
})
// 获取人员列表
const getTree = (e) => {
  state.peopleList = e
}
const getPeopleInfo = (e) => {
  console.log('🚀 ~ file: EditPeople.vue:39 ~ getPeopleInfo ~ e:', e)
  const length = e.length
  const deptNameList = getDeptName(state.peopleList, e[length - 1])
  state.subData.imageUserId = e[length - 1]
  state.subData.deptId = deptNameList[1].id
  state.subData.deptName = deptNameList[1].deptName
  state.subData.imageUserName = deptNameList[0].deptName
}

// 获人员部门名称，人员姓名
const getDeptName = (arr, id) => {
  // 递归查询该人员部门信息
  for (const i in arr) {
    if (arr[i].id === id) {
      return [arr[i]]
    }
    if (arr[i].children) {
      const node = getDeptName(arr[i].children, id)
      console.log('🚀 ~ file: EditPeople.vue:58 ~ getDeptName ~ node', node)
      if (node !== undefined) {
        return node.concat(arr[i])
      }
    }
  }
}

const onCancel = () => {
  emit('onCancel')
}
// 提交
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      let request
      const data = {
        floorUserId: state.subData.imageUserId,
        deptId: state.subData.deptId,
        deptName: state.subData.deptName,
        floorUserName: state.subData.imageUserName,
      }
      switch (props.title) {
        case '房屋图片人':
          request = modifyImage(props.id, state.subData)
          break
        case '户型图片人':
          request = floorImageEdit(props.id, data)
          break
        case 'VR拍摄人':
          const params = {
            deptId: state.subData.deptId,
            deptName: state.subData.deptName,
            vrUserName: state.subData.imageUserName,
            vrUserId: state.subData.imageUserId,
            version: 0
          }
          console.log('===============', state.subData)
          request = modifyVRPerson(props.id, params)
          break
      }
      request.then((res) => {
        ElMessage.success(`${props.title}变更成功`)
        emit('onCancel')
      })
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" :title="state.title" width="400px" :before-close="onCancel">
    <div>
      <el-form ref="form" :model="state.form" label-width="100px">
        <el-form-item :label="title" prop="createByLists"
          :rules="[{ required: true, message: '请选择', trigger: 'change' }]">
          <PeopleSearch ref="peopleSearchRef" v-model="state.form.createByLists" @update:modelValue="getPeopleInfo"
            @ready="getTree" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.loading" @click="onSubmit(form)">确定</el-button>
    </template>
  </el-dialog>
</template>
