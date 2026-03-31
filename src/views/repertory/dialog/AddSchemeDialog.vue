<!--
 * @Description: 新增盘点（方案）
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-28 09:26:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-18 11:14:12
-->
<template>
  <div>
    <el-dialog :model-value="visible" title="新增方案" width="680px" top="10vh" :before-close="onCancel" append-to-body>
      <el-form ref="schemeForm" :model="form" :rules="rules" label-width="90px">
        <el-form-item label="日期:" prop="dateType">
          <div class="hz-flex-row-start">
            <el-radio-group v-model="dateType">
              <el-radio :label="1">即时库存</el-radio>
              <el-radio :label="2">截止日期</el-radio>
            </el-radio-group>
            <div class="form-item-user">制单人: {{ userMainInfo?.userRealName }}</div>
          </div>
        </el-form-item>
        <el-form-item label="截止日期:" prop="endDate">
          <el-date-picker
            v-model="form.endDate"
            class="form-item"
            :disabled="dateType === 1"
            align="right"
            type="date"
            placeholder="选择日期:"
          />
        </el-form-item>

        <el-form-item label="仓库名称" prop="storehouseId">
          <el-select v-model="form.storehouseId" placeholder="请选择仓库">
            <el-option v-for="item in storeOptions" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>

        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="form.remark"
            type="textarea"
            rows="6"
            resize="none"
            placeholder="请输入内容"
            class="form-item-textarea"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="danger" @click="onCancel">取 消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import moment from 'moment'
import * as api from '@/api/inAndOutManagement'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'

const emit = defineEmits(['determine', 'onCancel'])

const schemeForm = ref()
const userMainInfo = {}
const data = reactive({
  visible: true,
  goodsListDialog: false,
  storeOptions: [],
  goodsOptions: [],
  dateType: 1,
  form: {
    endDate: moment().format('YYYY-MM-DD'),
    remark: '',
    storehouseId: '',
  },
  rules: {
    endDate: [{ required: true, message: '请填写', trigger: 'blur' }],
    storehouseId: [{ required: true, message: '请填写', trigger: 'blur' }],
  },
})
const { visible, goodsListDialog, storeOptions, goodsOptions, dateType, form, rules } = toRefs(data)

function onCreated() {
  getStoreList()
}
onCreated()

async function getStoreList() {
  const response = await api.requesStoreHouseType()
  data.storeOptions = (response.data || []).map((item) => ({
    value: item.id,
    label: item.houseName,
  }))
}

function onSubmit() {
  schemeForm.value.validate((valid) => {
    if (valid) {
      api.saveScheme(data.form).then(() => {
        successMessage('操作成功!')
        emit('determine')
      })
    }
  })
}

function onCancel() {
  emit('onCancel')
}
</script>
<style lang="scss" scoped>
.form-item-user {
  padding-left: 50px;
}
.form-item {
  width: 214px;
}
</style>
