<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-31 08:22:58
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { setAdvanceRule } from '@/api/house/newHouse/detail/commissionRule'
import { checkNumberWith2Point } from '@/utils/form'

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
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  advance: 0,
  advanceRate: null,
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  advance: [{ required: true, message: '请选择', trigger: 'change' }],
  advanceRate: [
    { required: true, message: '请输入垫佣利率', trigger: 'blur' },
    { validator: checkNumberWith2Point, trigger: 'blur' },
  ],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      try {
        if (!form.advance) {
          form.advanceRate = null
        }
        await setAdvanceRule(form)
        ElMessage.success({
          message: '提交成功！',
        })
        emits('after-modal-submit')
      } catch {}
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
    <el-form ref="modalFormRef" :model="form" :rules="rules" :label-width="120">
      <el-form-item prop="advance" label="是否开启垫佣">
        <el-select v-model="form.advance" placeholder="请选择">
          <el-option
            v-for="item in [
              {
                code: 0,
                label: '否',
              },
              {
                code: 1,
                label: '是',
              },
            ]"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item v-if="form.advance" prop="advanceRate" label="垫佣利率">
        <el-input v-model="form.advanceRate" placeholder="请输入垫佣利率">
          <template #append>%</template>
        </el-input>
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
