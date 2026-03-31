<!--
 * @Author: bowen
 * @Date: 2023-02-10 10:35:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-12 09:59:01
 * @Description: 设置投资
-->
<script setup lang="ts">
import * as api from '@/api/trade/limit/detail/revenueShare'
import { deepClone } from '@/utils/common'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'
import useEnum from '@/hook/useEnum'

const infoStore = useInfoStore()

const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit'>,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'complete'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive<any>({})

/**
 * @description:提交
 * @return {*}
 */
const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true

      form.investId = props.data.id
      form.investPrice = props.data.investPrice

      try {
        if (props.type === 'add') {
          await api.investors(form)
        } else if (props.type === 'edit') {
          await api.investorsEdit(form)
        }
        ElMessage.success('修改成功')

        emits('close')
        emits('complete')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}
watch(
  () => props.visible,
  (visible) => {
    if (visible && props.type === 'edit') {
      api
        .investorsBeforeEditPreview({
          voucherId: props.data.id,
        })
        .then((res) => {
          Object.assign(form, res.data)
        })
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="150px">
      <el-table :data="[data]">
        <el-table-column prop="investRoleName" label="角色"></el-table-column>
        <el-table-column prop="investUserName" label="投资人"></el-table-column>
        <el-table-column prop="investPrice" label="投资金额(元)">
          <template #default="{ row }">
            <el-input v-model="row.investPrice" v-number="2">
              <template #append>元</template>
            </el-input>
          </template>
        </el-table-column>
      </el-table>

      <el-divider content-position="center">银行信息</el-divider>
      <el-form-item
        label="结算方式"
        :rules="[
          {
            required: true,
            message: '请选择结算方式',
            trigger: 'change',
          },
        ]"
      >
        <el-select v-model="form.accountsType">
          <el-option
            v-for="item in infoStore.enumMap[
              'LimitFlashInvestAccountsTypeEnum'
            ]"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
      <template v-if="form.accountsType && [4, 5].includes(form.accountsType)">
        <el-form-item>
          <div class="block">
            <div class="jy-align-center" v-if="true">
              <div style="margin-left: 76px">用户编号:{{}}</div>
              <div style="margin-left: 76px">可用余额:{{}}元</div>
            </div>
            <div
              v-else
              class="el-table__empty-text"
              style="width: 100%; text-align: center"
            >
              无可用定金
            </div>
          </div>
        </el-form-item>
      </template>
      <el-form-item prop="payerName" label="交款人姓名">
        <el-input v-model="form.payerName" placeholder="请填写交款人姓名" />
      </el-form-item>
      <template
        v-if="form.accountsType && [1, 2, 3].includes(form.accountsType)"
      >
        <el-form-item
          label="流水号"
          prop="serialNumber"
          :rules="[
            { required: true, message: '请填写流水号', trigger: 'blur' },
            { min: 0, max: 50, message: '不得多于50字符', trigger: 'blur' },
          ]"
        >
          <el-input v-model="form.serialNumber" placeholder="请填写流水号" />
        </el-form-item>
      </template>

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
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >提 交</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.tag_box {
  margin-top: 12px;
  background: #eee;
  padding: 12px;
  border-radius: 3px;
  &_tag {
    background: #fff;
    display: inline-block;
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
    margin-right: 12px;
  }
}
.block {
  width: 532px;
  background: #f0f1f2;
  border: 1px solid #e4e7ec;
  margin-top: 17px;
  padding: 12px;
}
</style>
