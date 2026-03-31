<!--
 * @Author: bowen
 * @Date: 2023-02-08 15:43:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-11 14:15:47
 * @Description: 发起线上签约
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  tel: '',
  b: null,
})

const handleSubmit = () => {
  // modalFormRef.value.validate(async (valid) => {
  //   if (valid) {
  //   }
  // })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="80px">
      <TitleBarVue :margin-bottom="0">
        <template #title>甲方签约人</template>
      </TitleBarVue>
      <div class="jy-align-center">
        <div>
          <el-form-item style="margin-top: 18px">
            <el-col :span="12" :offset="1">身份证号</el-col>
            <el-col :span="8">通知手机</el-col>
          </el-form-item>
          <el-form-item label="李晓霞">
            <el-col :span="12">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
            <el-col :span="8" :offset="1">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
          </el-form-item>
          <el-form-item label="高焕聚">
            <el-col :span="12">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
            <el-col :span="8" :offset="1">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
          </el-form-item>
        </div>
        <div>
          <img
            class="code"
            src="data:image/png;base64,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"
          />
          <span>扫码获取手机号</span>
        </div>
      </div>

      <TitleBarVue :margin-bottom="0">
        <template #title>乙方签约人</template>
      </TitleBarVue>
      <div class="jy-align-center">
        <div>
          <el-form-item style="margin-top: 18px">
            <el-col :span="12" :offset="1">身份证号</el-col>
            <el-col :span="8">通知手机</el-col>
          </el-form-item>
          <el-form-item label="李晓霞">
            <el-col :span="12">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
            <el-col :span="8" :offset="1">
              <el-form-item>
                <el-input />
              </el-form-item>
            </el-col>
          </el-form-item>
        </div>
        <div>
          <img
            class="code"
            src="data:image/png;base64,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"
          />
          <span>扫码获取手机号</span>
        </div>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">发起签约邀请</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.code {
  width: 100px;
  height: 100px;
}
</style>
