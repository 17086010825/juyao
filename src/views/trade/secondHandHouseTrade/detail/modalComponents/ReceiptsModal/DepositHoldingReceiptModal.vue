<!--
 * @Author: bowen
 * @Date: 2023-02-07 18:17:00
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 18:32:49
 * @Description: 定金保管单
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/secondHand/detail/deposit'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

import { useDepositStore } from '@/views/trade/secondHandHouseTrade/detail/store/useDepositStore'

const infoStore = useInfoStore()
const depositStore = useDepositStore()

const props = defineProps({
  visible: Boolean,
  type: String,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close'])

const typeEnum = {
  add: {
    title: '新增定金保管单',
  },
  edit: {
    title: '编辑定金保管单',
  },
}

const modalFormRef = ref(null)
const submitLoading = ref(false)
const rules = {
  amount: [{ required: true, message: '请填写定金收款金额', trigger: 'blur' }],
}
const form = reactive({
  amount: '', // 定金收款(元)
  collectPayMethod: null, // 结算方式 枚举 CollectPayMethodEnum
  name: '', // 交款人姓名
  voucherWater: '', // 流水号
  fileUrls: [], // 证明材料集合 array 当前文件没用上但是接口文档里有这个字段
  remark: '', // 备注
})
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.type === 'edit') {
          await api.updateDepositHolding({
            ...form,
            dealId: infoStore.primaryId,
            id: props.data.id,
            version: props.data.version,
          })
          ElMessage.success('修改成功!')
          emits('close')
          return
        }
        await api.createDepositHolding({ ...form, dealId: infoStore.primaryId })
        ElMessage.success('新增成功!')
        emits('close')
      } catch (error) {
        submitLoading.value = false
      }
    }
  })
}

/**
 * @description:dialog展示时
 * @return {*}
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      if (props.type === 'edit' && props.data.id) {
        // TODO: 需要验证
        const { data } = await api.previewDepositHolding(props.data)
        Object.assign(form, data)
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="typeEnum[type].title"
    @close="emits('close')"
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item prop="amount" label="定金收款">
        <el-input
          v-model="form.amount"
          v-number="2"
          placeholder="请填写定金收款金额"
        >
          <template #append>元</template>
        </el-input>
      </el-form-item>
      <el-form-item
        prop="collectPayMethod"
        label="结算方式"
        :rules="[
          { required: true, message: '请选择结算方式', trigger: 'change' },
        ]"
      >
        <el-select v-model="form.collectPayMethod" placeholder="请选择结算方式">
          <el-option
            v-for="item in depositStore.enumMap['CollectPayMethodEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        prop="name"
        label="交款人姓名"
        :rules="[
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="form.name"
          placeholder="请填写交款人姓名"
          max-length="50"
        />
      </el-form-item>
      <el-form-item
        prop="voucherWater"
        label="流水号"
        :rules="[
          { required: true, message: '请填写流水号', trigger: 'blur' },
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.voucherWater" placeholder="请填写流水号"
      /></el-form-item>
      <el-form-item
        prop="remark"
        label="备注"
        :rules="[
          { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
        ]"
      >
        <el-input
          v-model="form.remark"
          type="textarea"
          placeholder="请填写备注"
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
