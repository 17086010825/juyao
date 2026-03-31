<!--
 * @Author: bowen
 * @Date: 2023-02-06 10:49:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-21 15:48:41
 * @Description: 新增联系人
-->
<script setup lang="ts">
import { checkTelRequired } from '@/utils/form/index'
import * as api from '@/api/trade/secondHand/detail/index'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'
const infoStore = useInfoStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close', 'refresh'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  tel: '',
  personnelRelation: null,
})
const handleSubmit = () => {
  const fnEnum = {
    A: api.addAPhoneNumber,
    AAgent: api.addAAgentPhoneNumber,
    B: api.addBPhoneNumber,
    BAgent: api.addBAgentPhoneNumber,
  }
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        await fnEnum[props.type]({
          dealId: infoStore.primaryId,
          version: infoStore.primaryInfo.version,
          ...form,
        })
        ElMessage.success('新增成功!')
        infoStore.getInfo()
        emits('close')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })

  // emits('close')
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form ref="modalFormRef" :model="form">
      <el-form-item
        label="电话"
        prop="tel"
        :rules="[
          {
            required: true,
            trigger: 'blur',
          },
          {
            validator: checkTelRequired,
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.tel"
          placeholder="请输入电话"
          style="width: 250px"
        />
      </el-form-item>
      <el-form-item
        label="备注"
        prop="personnelRelation"
        :rules="[
          {
            required: true,
            message: '请选择备注',
            trigger: 'change',
          },
        ]"
      >
        <el-select v-model="form.personnelRelation" placeholder="请选择备注">
          <el-option
            v-for="item in infoStore.enumMap['DealPersonnelRelationEnum']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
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
