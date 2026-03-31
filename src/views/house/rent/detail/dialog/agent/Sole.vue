<!--
 * @Description: 新增，修改独家人
 * @Date: 2023-01-14 15:18:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 08:40:30
 * @FilePath: \juyao-business\src\views\house\rent\detail\dialog\agent\Sole.vue
-->
<script lang="ts" setup>
import moment from 'moment'
import { ElMessage } from 'element-plus'
import { addExclusivePerson, changeExclusivePerson } from '@/api/house/rent/detail'
import { useRentDetailStore } from '@/views/house/rent/detail/store/useRentDetailStore'
const { detailState } = useRentDetailStore()
const props = defineProps({
  id: String, //房源id
  type: String,
})
const emit = defineEmits(['onCancel', 'refresh'])
const form = ref()
const state = reactive({
  visible: true,
  loading: false,
  form: {
    dept: '',
    time: moment(new Date()).format('YYYY-MM-DD hh:mm:ss'),
  },
  title: props.type === 'add' ? '新增' : '修改',
})
state.form.dept = detailState.detailData.presentUserName
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  const request = props.type === 'add' ? addExclusivePerson : changeExclusivePerson
  request(props.id).then((res) => {
    ElMessage.success('操作成功')
    onCancel()
    emit('refresh')
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" :title="state.title + '独家人'" width="400px" :before-close="onCancel">
    <div>
      <el-form ref="form" :model="state.form" label-width="100px">
        <el-form-item :label="'独家人'" prop="createByLists">
          <el-input v-model="state.form.dept" disabled />
        </el-form-item>
        <el-form-item label="开始时间" prop="time">
          <el-input v-model="state.form.time" disabled />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="state.loading" @click="onSubmit(form)">确定</el-button>
    </template>
  </el-dialog>
</template>
