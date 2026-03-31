<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-03 09:36:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-07 10:52:54
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\OperateBarDialog\taobao\ChangeInfo.vue
 * @Description: 修改信息
-->
<!-- TODO：盲对后续检查 -->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { editTaobao, queryValidData } from '@/api/house/second/operate'
import CheckTungDialog from '@/dialog/CheckTungDialog.vue'
const props = defineProps({
  id: String, //房源id
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel', 'refresh'])

const ruleFormRef = ref()
const state = reactive({
  visible: true,
  form: {
    address: '',
    tungName: '',
    unitName: '',
    houseName: '',
    codeRegion: '',
    codeArea: '',
    codeVillage: '',
    editHint: '',
  },
  checkTungDialog: false,
  openTung: false,
})
watchEffect(() => {
  Object.assign(state.form, props.data.editTaobaoReq)
})
// 选择座栋
const selectTung = () => {
  state.checkTungDialog = true
}
// 选择座栋回调
const handleSubmitCheckTungDialog = (row) => {
  closeDialog()
  // 座栋号
  state.form.tungName = row.tung.name
  // 单元号
  state.form.unitName = row.unit.name
  // 户室
  state.form.houseName = row.room.name
}
//关闭座栋
const closeDialog = () => {
  state.checkTungDialog = false
}
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (ruleFormRef) => {
  ruleFormRef.validate((valid) => {
    if (valid) {
      editTaobao(state.form).then((res) => {
        ElMessage.success('淘宝成功')
        emit('refresh')
      })
    }
  })
}
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="淘宝" width="600px" :before-close="onCancel">

      <el-form ref="ruleFormRef" :model="state.form" label-width="120px">
        <el-form-item v-if="data.editHint">
          <span style="color: red">{{ data.editHint }}</span>
        </el-form-item>
        <el-form-item label="小区名称">
          <el-input v-model="state.form.address" disabled />
        </el-form-item>
        <el-form-item label="座栋号" class="tung-wrap" required>
          <el-row>
            <el-col :span="6">
              <el-form-item prop="tungName" :rules="[
                {
                  required: true,
                  message: '请输入',
                  trigger: 'blur',
                },
              ]">
                <el-input v-model="state.form.tungName" placeholder="请输入" :disabled="state.form.villageType === 1">
                  <template #append>座栋</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="unitName" :rules="[
                {
                  required: true,
                  message: '请输入',
                  trigger: 'blur',
                },
              ]">
                <el-input :disabled="state.form.villageType === 1" v-model="state.form.unitName" placeholder="请输入">
                  <template #append>单元</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item prop="houseName" :rules="[
                {
                  required: true,
                  message: '请输入',
                  trigger: 'blur',
                },
              ]">
                <el-input :disabled="state.form.villageType === 1" v-model="state.form.houseName" placeholder="请输入">
                  <template #append>户</template>
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-button style="margin-left:10px" v-if="state.form.villageType === 1" type="primary"
                @click="selectTung">选择座栋</el-button>
            </el-col>

          </el-row>
        </el-form-item>
      </el-form>

      <template #footer>
        <span class="dialog-footer">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit(ruleFormRef)"> 提交 </el-button>
        </span>
      </template>
    </el-dialog>
    <!-- 选择座栋 -->
    <CheckTungDialog v-if="state.checkTungDialog" params-type="villageCode" :village-code="state.form.codeVillage"
      :hasLink="false" @close="closeDialog" @submit="handleSubmitCheckTungDialog" />
  </div>
</template>
<style lang="scss" scoped>
.tung-box {
  display: flex;
}

.tip {
  color: red;
}
</style>
