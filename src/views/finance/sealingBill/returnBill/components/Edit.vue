<!--
 * @Description: 返还单编辑/新增
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import { unGetIdUpdeta, unSaveList } from '@/api/dataDocking'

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
const enumMap = inject('enumMap')
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  returnAmount: '',
  returnType: '',
  returnMode: '',
  remark: '',
  returnUserId: [],
})
const rules = {}

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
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
  emits('complete')
}

async function onEdit() {
  await unSaveList(formData)
  successMessage('更新成功')
  emits('complete')
}

async function init() {
  if (props.dialogType === 'edit') {
    const res = await unGetIdUpdeta(props.row)
    Object.assign(formData, res.data)
  }
}

init()
</script>
<template>
  <div>
    <el-dialog
      width="800px"
      :title="props.dialogType === 'edit' ? '编辑' : '新增'"
      :model-value="true"
      :before-close="onClose"
    >
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <el-row>
          <!-- 返还金额  -->
          <el-col :span="12">
            <el-form-item label="返还金额(元):" prop="returnAmount">
              <el-input v-model="formData.returnAmount" class="w-full" placeholder="请输入" disabled />
            </el-form-item>
          </el-col>
          <!-- 返还类型 -->
          <el-col :span="12">
            <el-form-item label="返还类型:" prop="returnType">
              <el-select v-model="formData.returnType" class="w-full" placeholder="请选择" disabled>
                <el-option
                  v-for="item in enumMap['CollectionReturnTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>

          <!-- 收款方式 -->
          <el-col :span="12">
            <el-form-item label="返还方式:">
              <el-select v-model="formData.returnMode" placeholder="请选择" class="w-full">
                <el-option
                  v-for="item in enumMap['CollectionReturnModeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 用户id -->
          <el-col :span="12">
            <el-form-item label="选择用户:" prop="returnUserId">
              <people-search
                v-if="editLeaveStatus !== 'edit'"
                :form="formData"
                class="w200"
                key-name="returnUserId"
                placeholder-default="请选择"
                :placeholder="formData.returnUserName"
              />
              <div v-else>{{ formData.returnUserName || '-' }}</div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" rows="4" type="textarea" resize />
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
