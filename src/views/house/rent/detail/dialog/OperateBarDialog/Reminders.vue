<!-- 设置提醒 -->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { useOperateBarStore } from '@/views/house/rent/detail/store/useOperateBarStore'
import {
  remindList,
  setRemind,
  delRemind,
  upRemind,
} from '@/api/house/rent/operate'
const { barState, getRemindList } = useOperateBarStore()
const emit = defineEmits(['onCancel', 'refresh'])
const form = ref()
const state = reactive({
  list: [],
})
state.list = barState.remindList
/* 添加一条 */
const addTip = () => {
  state.list.push({
    id: null,
    remindReason: '',
    remindTime: '',
    disabled: false,
  })
}
/* 删除 */
const deleteTip = (row) => {
  ElMessageBox.confirm('此操作将永久删除该数据, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    delRemind(row.id).then(() => {
      ElMessage.success('删除成功')
      getRemindList()
      emit('refresh')
    })
  })
}
const onSubmit = (row, index) => {
  if (!state.list[index].remindTime || !state.list[index].remindReason) {
    return ElMessage.error('请输入完整信息')
  }
  const params = {
    ...row,
    version: row.id ? row.version : 0,
    leaseId: barState.info.id,
  }
  state.list[index].disabled = row.id ? false : true
  !row.id &&
    setRemind(params).then(() => {
      ElMessage.success('新增成功')
      getRemindList()
      emit('refresh')
    })
}
// 把保存修改
const onSubmitEdit = (row, index) => {
  const params = {
    ...row,
    version: row.id ? row.version : 0,
    leaseId: barState.info.id,
  }
  upRemind(row.id, params).then(() => {
    ElMessage.success('修改成功')
    getRemindList()
    emit('refresh')
  })
  state.list[index].disabled = true
}
const disabledDate = (time) => {
  return time.getTime() < Date.now() - 3600 * 1000 * 24
}
const onCancel = () => {
  emit('onCancel')
}
</script>
<template>
  <el-dialog
    :model-value="true"
    title="设置提醒"
    width="450px"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="onCancel"
  >
    <el-form
      v-for="(item, index) in state.list"
      :key="index"
      :model="state.list[index]"
      ref="form"
    >
      <el-form-item
        label="提醒时间"
        prop="remindTime"
        :rules="[{ required: true, message: '请选择时间', trigger: 'change' }]"
      >
        <el-date-picker
          :disabled="item.disabled"
          :disabled-date="disabledDate"
          v-model="item.remindTime"
          value-format="YYYY-MM-DD hh:mm:ss"
          type="datetime"
          placeholder="选择日期时间"
        />
        <el-button
          type="primary"
          v-if="item.id && item.disabled"
          link
          @click="onSubmit(item, index)"
          >编辑</el-button
        >
        <el-button
          type="primary"
          v-if="item.id && !item.disabled"
          link
          @click="onSubmitEdit(item, index)"
          >保存修改</el-button
        >
        <el-button
          type="primary"
          v-if="!item.id"
          link
          @click="onSubmit(item, index)"
          >保存</el-button
        >
        <el-button type="danger" v-if="item.id" link @click="deleteTip(item)"
          >删除</el-button
        >
      </el-form-item>
      <el-form-item
        label="提醒原因"
        prop="remindReason"
        :rules="[
          { required: true, message: '请输入提醒原因', trigger: 'blur' },
        ]"
      >
        <el-input
          :disabled="item.disabled"
          type="textarea"
          placeholder="请输入内容"
          v-model="item.remindReason"
          maxlength="20"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <div class="add-btn">
      <el-button @click="addTip">添加一条</el-button>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.tip-box {
  border-bottom: 1px solid #eee;
  margin-top: 10px;
}

.add-btn {
  margin-top: 20px;
  text-align: center;
}
</style>
