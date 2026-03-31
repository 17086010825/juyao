<!--
 * @Author: bowen
 * @Date: 2023-02-03 15:35:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 16:43:24
 * @Description: 新增跟进modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { useFollowStore as useNewHouseStore } from '@/views/trade/newHouseTrade/detail/store/useFollowStore'
import { useFollowStore as useSecondHandHouseStore } from '@/views/trade/secondHandHouseTrade/detail/store/useFollowStore'
import { useFollowStore as useRentStore } from '@/views/trade/rent/detail/store/useFollowStore'

import { useFollowStore as useFinanceStore } from '@/views/trade/financeTrade/detail/store/useFollowStore'
import { useFollowStore as useOtherStore } from '@/views/trade/otherTrade/detail/store/useFollowStore'
import { useFollowStore as useLimitStore } from '@/views/trade/limitTime/detail/store/useFollowStore'

import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
const newHouseStore = useNewHouseStore()
const secondHandHouseStore = useSecondHandHouseStore()
const rentStore = useRentStore()
const financeStore = useFinanceStore()
const otherStore = useOtherStore()
const limitStore = useLimitStore()

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  storeType: {
    type: Number,
    default() {
      return null
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit', 'submit'])

/**
 * @description:取的dealType
 * @return {*}
 */
const storeEnum = {
  1: newHouseStore,
  2: secondHandHouseStore,
  3: rentStore,
  4: financeStore,
  5: limitStore,
  7: otherStore,
}

const modalFormRef = ref(null)
// 按钮提交loading
const submitLoading = ref(false)
const form = reactive({
  followType: null,
  followTypeName: '',
  followContent: '',
})

const rules = {
  followType: [
    { required: true, message: '请选择跟进方式', trigger: 'change' },
  ],
  followContent: [
    { required: true, message: '请输入跟进内容', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
  ],
}

/**
 * @description:筛选项改变
 * @param {*} val
 * @return {*}
 */
const handleChange = (val) => {
  form.followTypeName = enumMap.value['follow_type_deal'].find(
    (i) => i.code === val,
  )?.label
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await storeEnum[props.storeType].saveFollowInfo(form)
        submitLoading.value = false
        ElMessage.success({
          message: '提交成功!',
        })
        emits('close')
      } catch (error) {
        submitLoading.value = false
      }
    }
  })
}
initEnum()
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="新增跟进"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item prop="followType" label="跟进类型">
        <el-select
          v-model="form.followType"
          placeholder="请选择跟进类型"
          @change="handleChange"
        >
          <el-option
            v-for="item in enumMap['follow_type_deal']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
      <el-form-item prop="followContent" label="跟进内容">
        <el-input
          v-model="form.followContent"
          type="textarea"
          placeholder="请详细描绘本次跟进的内容"
        />
      </el-form-item>
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
