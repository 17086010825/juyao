<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 08:33:23
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { unSaveList } from '@/api/dataDocking'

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
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
  returnTypeList: {
    type: Object,
    default() {
      return []
    },
  },
  returnModeList: {
    type: Object,
    default() {
      return []
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  returnMode: '',
  returnType: '',
  returnAmount: '',
  remark: '',
  returnUserId: [],
  returnUserName: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({})
const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const returnUserId = form.returnUserId
      if (returnUserId.length) {
        form.returnUserId = returnUserId[returnUserId.length - 1]
      }
      unSaveList(form)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '修改成功!',
            })
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      if (props.data.size) {
        for (const iterator of props.data) {
          form[iterator[0]] = iterator[1]
        }
      }
    } else {
      Object.assign(form, defaultParams())
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" label-width="110px">
      <el-row>
        <!-- 返还金额  -->
        <el-col :span="12">
          <el-form-item label="返还金额(元):" prop="returnAmount">
            <el-input
              v-model="form.returnAmount"
              class="w200"
              placeholder="请输入"
              disabled
            />
          </el-form-item>
        </el-col>
        <!-- 返还类型 -->
        <el-col :span="12">
          <el-form-item label="返还类型:" prop="returnType">
            <el-select
              v-model="form.returnType"
              placeholder="请选择"
              class="w200"
              disabled
            >
              <el-option
                v-for="item in returnTypeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>

        <!-- 收款方式 -->
        <el-col :span="12">
          <el-form-item label="返还方式:">
            <el-select
              v-model="form.returnMode"
              placeholder="请选择"
              class="w200"
            >
              <el-option
                v-for="item in returnModeList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <!-- 用户id -->
        <el-col :span="12">
          <el-form-item label="选择用户:" prop="returnUserId">
            (替换成PeopleSearch组件)
            <!-- <div v-else>{{ form.returnUserName || '-' }}</div> -->
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="备注">
        <el-input v-model="form.remark" rows="4" type="textarea" resize />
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
