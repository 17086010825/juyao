<!--
 * @Author: bowen
 * @Date: 2023-02-08 10:28:55
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 14:45:23
 * @Description: 新增合同数据
-->
<script setup lang="ts">
import {
  dealConfigSignsList,
  dealConfigTemplatesList,
  secondDealContractsSave,
  modifyContract,
  terminateContract,
} from '@/api/trade/Contracts'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'
import { successMessage } from '@/utils/message'
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'update' | 'break'>,
  id: String,
  row: {
    type: Object,
    deafult() {
      return {}
    },
  },
})
const emits = defineEmits(['close'])

const { initEnum, enumMap } = useEnum()
const modalFormRef = ref(null)
const submitLoading = ref(false)
const formData = reactive({
  contractTemplateId: '',
  contractType: '',
  chaperoneId: '',
  draftMethod: null,
  dealId: '',
  changeReason: '',
  rescindReason: '',
  uploadUrl: [],
})
const chaperoneIdList = ref([])
const contractTemplateIdList = ref([])
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      if (props.type === 'add') {
        const res: any = await secondDealContractsSave({
          ...formData,
          dealId: props.id,
        })
        successMessage('新增合同成功')
        useJump().jumpQuery('tradeSecondHandHouseContractNew', {
          contractId: res.data.id,
          pageType: 'edit',
        })
      } else if (props.type === 'update') {
        const res: any = await modifyContract({
          ...formData,
          dealId: props.id,
        })
        emits('close')
        successMessage('变更合同成功')
        useJump().jumpQuery('tradeSecondHandHouseContractNew', {
          contractId: res.data.id,
          pageType: 'update',
        })
      } else {
        const res: any = await terminateContract({
          ...formData,
          dealId: props.id,
        })
        emits('close')
        successMessage('解约合同成功')
        useJump().jumpQuery('tradeSecondHandHouseContractNew', {
          contractId: res.data.id,
          pageType: 'break',
        })
      }
    }
  })
}
~(async () => {
  initEnum()
  dealConfigSignsList().then((res: any) => {
    chaperoneIdList.value =
      res.data.map((e) => ({ code: e.id, label: e.signName })) || []
    if (props.type !== 'add') {
      Object.assign(formData, props.row)
      // formData.draftMethod = props.row.draftMethod
    }
  })
})()
watch(
  () => formData.contractType,
  async () => {
    const res: any = await dealConfigTemplatesList({
      dealType: 2,
      contractType: formData.contractType,
    })
    contractTemplateIdList.value =
      res.data?.map((e) => ({ label: e.templateName, code: e.id })) ?? []
  },
)
</script>

<template>
  <!-- 意向金合同和定金合同没有陪签人字段。 -->
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form
      ref="modalFormRef"
      :model="formData"
      label-width="120px"
      label-suffix=":"
    >
      <el-form-item v-if="type === 'add'" label="合同类型">
        <InputBox
          :formData="formData"
          idKey="contractType"
          :options="enumMap['ContractTypeEnum']"
          type="select"
        />
      </el-form-item>
      <el-form-item v-else label="主体合同" required>
        {{
          enumMap['ContractTypeEnum']?.find(
            (e) => e.code === props.row.contractType,
          )?.label
        }}
        {{ props.row.contractCode }}
      </el-form-item>

      <el-form-item v-if="type === 'update'" label="变更原因">
        <el-input
          v-model="formData.changeReason"
          type="textarea"
          placeholder="请填写变更原因"
        />
      </el-form-item>
      <el-form-item v-else-if="type === 'break'" label="解约原因">
        <el-input
          type="textarea"
          v-model="formData.rescindReason"
          placeholder="请填写解约原因"
        />
      </el-form-item>

      <el-form-item label="起草方式">
        <InputBox
          :disabled="type !== 'add'"
          :formData="formData"
          idKey="draftMethod"
          :options="enumMap['ContractDraftMethodEnum']"
          type="select"
        />
        <div
          v-if="formData.draftMethod === 1"
          style="width: 100%; color: var(--el-color-info); font-size: 12px"
        >
          在系统中选择模板，按模板框架填写信息，然后审核、在线或线下2种方式完成签约
        </div>
        <div
          v-else-if="formData.draftMethod === 2"
          style="width: 100%; color: var(--el-color-info); font-size: 12px"
        >
          线下起草、线下打印、线下签约
        </div>
      </el-form-item>
      <template v-if="formData.draftMethod === 1">
        <el-form-item label="合同模板">
          <InputBox
            :disabled="props.type !== 'add'"
            :formData="formData"
            idKey="contractTemplateId"
            :options="contractTemplateIdList || []"
            type="select"
          />
        </el-form-item>
        <el-form-item
          v-if="![1, 2].includes(formData.contractType)"
          label="陪签人"
        >
          <InputBox
            placeholder="请选择陪签人"
            :formData="formData"
            idKey="chaperoneId"
            :options="chaperoneIdList || []"
            type="select"
          />
        </el-form-item>
      </template>
      <el-form-item v-else-if="formData.draftMethod === 2" label="上传合同">
        <ImageUploadVue
          :img-list="formData.uploadUrl"
          @upload="(data) => (formData.uploadUrl = data)"
          file-type="second_deal"
          suggest-size-label="请上传已完成签字盖章的合同扫描件;支持格式:jpg、jpeg、png、gif"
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
