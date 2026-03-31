<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 11:28:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-02 08:43:51
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\dialog\Dialog.vue
 * @Description: 摊销门店管理-新增
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { useAmorDiaStore } from '../store/dialog'
import moment from 'moment'
import * as api from '@/api/shopRent'
const { amorDiaState, getType, handleSelect, querySearchAsync, changeHandle, getTypeDialog, getEditVal, formVal } =
  useAmorDiaStore()
const props = defineProps({
  type: {
    type: Number,
    default: 0, // 0 新增 1 修改 2 子级新增
  },
  width: {
    type: String,
    default: `${700}px`,
  },
  currentRow: {
    type: Object,
    default() {
      return {}
    },
  },
})
const formRul = ref()

watchEffect(() => {
  if (props.type === 0) {
    amorDiaState.dialogType = 0
  }
  if (props.type === 1) {
    amorDiaState.dialogType = 1
    if ((props.currentRow || {})['amortizationLevel'] > 1) {
      amorDiaState.dialogType = 3
    }
  }
  if (props.type === 2) {
    amorDiaState.dialogType = 2
  }
})

watchEffect(() => {
  amorDiaState.faType = props.type
  amorDiaState.faRow = props.currentRow
  // 新增获取门店下拉
  if (props.type === 0 || props.type === 2) {
    changeHandle()
  }
  if (props.type === 1 || props.type === 3) {
    getEditVal()
  } else {
    amorDiaState.form = formVal()
  }

  getTypeDialog()
})

const emit = defineEmits(['closeDialog', 'search'])
// 关闭
const closeDialog = () => {
  emit('closeDialog')
}
// 提交表单
const commit = (formRul) => {
  formRul.validate((flag) => {
    let request
    let obj
    let message

    if (moment(amorDiaState.form.startTime) < moment(amorDiaState.form.startMinTime)) {
      ElMessage.error('开始日期必须大于等于门店开始日期')
      return
    }
    if (amorDiaState.dialogType === 0) {
      request = api.addRootShop(amorDiaState.form)
      message = '添加成功'
    }
    if (amorDiaState.dialogType === 1 || amorDiaState.dialogType === 3) {
      const obj = {
        startTime: amorDiaState.form.startTime,
        amortizationDate: amorDiaState.form.amortizationDate,
      }
      request = api.editById(amorDiaState.faRow.id, obj)
      message = '修改成功'
    }
    if (amorDiaState.dialogType === 2) {
      amorDiaState.form.parentId = amorDiaState.faRow.id
      request = api.addSubordinateShop(amorDiaState.form)
      message = '添加成功'
    }

    if (flag) {
      amorDiaState.form.storeCode = amorDiaState.form.deptNum
      request.then((res) => {
        if (res.code === 200) {
          ElMessage.success(message)
          emit('search')
          closeDialog()
        } else {
          ElMessage.warning(res.message | '未知错误,请联系管理员')
        }
      })
    } else {
      ElMessage.warning('请检查必填项')
    }
  })
}
</script>
<template>
  <el-dialog v-model="amorDiaState.visible" :title="getType(type).title" :before-close="closeDialog" :width="width">
    <el-form ref="formRul" :model="amorDiaState.form" :rules="amorDiaState.rules">
      <div class="form-box">
        <el-form-item prop="storeName" label-width="110px" label="门店名称">
          <div class="form-item">
            <el-autocomplete
              v-model.trim="amorDiaState.form.storeName"
              :disabled="type === 1 ? true : false"
              style="width: 100%"
              :fetch-suggestions="querySearchAsync"
              placeholder="请输入门店名称"
              @select="handleSelect"
            />
          </div>
        </el-form-item>
        <el-form-item
          v-if="amorDiaState.dialogType === 0 || amorDiaState.dialogType === 1"
          :rules="[{ required: true, message: '请选择合同编号', trigger: 'change' }]"
          prop="contractCode"
          label-width="110px"
          label="合同编号:"
        >
          <div class="form-item">
            <el-select
              v-model="amorDiaState.form.contractCode"
              :disabled="amorDiaState.contractEnum.length > 0 ? false : true"
              class="hz-w100p"
            >
              <el-option
                v-for="item in amorDiaState.contractEnum"
                :key="item.contractCode"
                :value="item.contractCode"
                :label="item.contractCode"
              />
            </el-select>
          </div>
        </el-form-item>

        <el-form-item
          v-if="amorDiaState.dialogType === 0 || amorDiaState.dialogType === 1"
          :rules="[{ required: true, message: '请输入门店地址', trigger: 'change' }]"
          prop="houseAddress"
          label-width="110px"
          label="门店地址:"
        >
          <div class="form-item">
            <el-input v-model="amorDiaState.form.houseAddress" :disabled="type === 1 ? true : false" />
          </div>
        </el-form-item>
        <el-form-item v-if="type !== 1" prop="openingTime" label-width="110px" label="开店时间:">
          <div class="form-item">
            <el-date-picker
              v-model="amorDiaState.form.openingTime"
              class="date"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择"
            />
          </div>
        </el-form-item>
        <el-form-item prop="startTime" label-width="110px" label="开始日期:">
          <div class="form-item">
            <el-date-picker
              v-model="amorDiaState.form.startTime"
              class="date"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择"
            />
          </div>
        </el-form-item>
        <el-form-item prop="amortizationDate" label-width="120px" label="承担费用日期:">
          <div class="form-item">
            <el-date-picker
              v-model="amorDiaState.form.amortizationDate"
              class="date"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择"
            />
          </div>
        </el-form-item>
        <el-form-item prop="storeManagerName" label-width="110px" label="店长姓名:">
          <el-input v-model="amorDiaState.form.storeManagerName" disabled />
        </el-form-item>

        <el-form-item prop="storeManagerNo" label-width="110px" label="店长身份证号:">
          <div class="form-item">
            <el-input v-model="amorDiaState.form.storeManagerNo" disabled placeholder="请输入" />
          </div>
        </el-form-item>

        <el-form-item
          v-if="amorDiaState.form.isClose === 1"
          prop="closeTimeString"
          label-width="110px"
          label="门店时间:"
          :rules="{
            required: true,
            message: '请选择闭店时间',
            trigger: 'change',
          }"
        >
          <div class="form-item">
            <el-date-picker
              v-model="amorDiaState.form.closeTimeString"
              class="date"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择门店时间"
            />
          </div>
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <el-button @click="closeDialog">取消</el-button>
      <el-button type="primary" class="footer" :loading="amorDiaState.loading" @click="commit(formRul)"
        >确定
      </el-button>
    </template>
  </el-dialog>
</template>
<style scoped lang="scss">
.form-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-column-gap: 60px;

  .title {
    grid-column-start: 1;
    grid-column-end: 3;
  }

  .date {
    width: 100%;
  }
}
</style>
