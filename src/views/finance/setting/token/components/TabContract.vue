<!--
 * @Description: 金蝶凭证-合同类
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 21:03:45
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 21:21:32
-->
<script setup lang="ts">
import type * as ConfigType from '@/views/finance/setting/token/types'
import { isLoading as loading } from '@/utils/http'
import { useTokenConfigStore } from '@/views/finance/setting/token/store/tokenConfigStore'

const formRef = ref(null)
const {
  configState,
  formState,
  enumMap,
  handleChange,
  handleCancelUpdate,
  submitForm,
  handleOpenEdit,
} = useTokenConfigStore()
</script>

<template>
  <div class="second-config-container">
    <el-form
      ref="formRef"
      status-icon
      label-width="100px"
      class="jy-form"
      :model="formState"
    >
      <div class="form-header">
        <template v-if="configState.isEditing">
          <el-button class="button" type="default" @click="handleCancelUpdate"
            >取消</el-button
          >
          <el-button class="button" type="danger" @click="submitForm(formRef)"
            >保存</el-button
          >
        </template>
        <template v-else>
          <el-button class="button" type="danger" @click="handleOpenEdit"
            >编辑</el-button
          >
        </template>
      </div>
      <el-row :gutter="20" class="row-header">
        <el-col class="header-title" :span="2">业务类型</el-col>
        <el-col class="header-title" :span="1">方向</el-col>
        <el-col class="header-title" :span="4">摘要</el-col>
        <el-col class="header-title" :span="3">备注</el-col>
        <el-col class="header-title" :span="4">组合后摘要</el-col>
        <el-col class="header-title" :span="3">科目名称</el-col>
        <el-col class="header-title" :span="3">科目维度</el-col>
        <el-col class="header-title" :span="2">科目状态</el-col>
        <el-col class="header-title" :span="2">是否启用</el-col>
      </el-row>

      <div
        class="row-content-list"
        :class="configState.isEditing ? '' : 'space-disabled'"
      >
        <el-row
          v-for="(item, index) in formState.list"
          :key="index"
          class="row-list-item"
          :gutter="20"
        >
          <!-- 业务类型 -->
          <el-col :span="2">
            <el-form-item :key="index" label-width="0">
              {{ formState.list[index].businessType }}
            </el-form-item>
          </el-col>
          <!-- 方向 -->
          <el-col :span="1">
            <el-form-item :key="index" label-width="0">
              {{ formState.list[index].directionName }}
            </el-form-item>
          </el-col>
          <!-- 摘要 -->
          <el-col :span="4">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.abstractDesc'"
              :rules="[
                {
                  required: true,
                  message: '请选择摘要',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.list[index].abstractDesc"
                placeholder="请选择摘要"
                class="jy-el-select"
                :disabled="!configState.isEditing"
              >
                <el-option
                  v-for="item in enumMap['KingdeeAbstractEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 备注 -->
          <el-col :span="3">
            <el-form-item label-width="0" :prop="'list.' + index + '.remark'">
              <el-input
                v-model.trim="formState.list[index].remark"
                placeholder="请输入备注"
                :disabled="!configState.isEditing"
              />
            </el-form-item>
          </el-col>
          <!-- 组合后摘要 -->
          <el-col :span="4">
            <el-form-item label-width="0" :prop="'list.' + index + '.remark'">
              <div v-ellipsis style="max-width: 170px">
                {{ formState.list[index].setAbstractDesc || '-' }}
              </div>
            </el-form-item>
          </el-col>
          <!-- 科目名称 -->
          <el-col :span="3">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.account'"
              :rules="[
                {
                  required: true,
                  message: '请选择科目编码',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.list[index].account"
                placeholder="请选择科目编码"
                filterable
                class="jy-el-select"
                :disabled="!configState.isEditing"
                @change="handleChange($event, 'accountStatus', index)"
              >
                <el-option
                  v-for="item in configState.accountList || []"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 科目维度 -->
          <el-col :span="3">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.setDimension'"
              :rules="[
                {
                  required: true,
                  message: '请选择科目维度',
                  trigger: 'change',
                },
              ]"
            >
              <!-- 可变更 -->
              <template v-if="formState.list[index].isLockDimension === 1">
                {{ formState.list[index].setDimension }}
              </template>
              <template v-else>
                <el-select
                  v-model="formState.list[index].setDimension"
                  placeholder="请选择科目维度"
                  class="jy-el-select"
                  :disabled="!configState.isEditing"
                  filterable
                >
                  <el-option
                    v-for="item in enumMap['KingdeeDimensionEnum']"
                    :key="item.label"
                    :label="item.label"
                    :value="item.label"
                  />
                </el-select>
              </template>
            </el-form-item>
          </el-col>
          <!-- 科目状态 -->
          <el-col :span="2">
            <el-form-item :key="index" label-width="0">
              {{
                formState.list[index].accountStatus === 1 ? '非禁用' : '禁用'
              }}
            </el-form-item>
          </el-col>
          <!-- 是否启用 -->
          <el-col :span="2">
            <el-form-item
              :key="index"
              label-width="0"
              :prop="'list.' + index + '.isEnable'"
              :rules="[
                {
                  required: true,
                  message: '请选择启用状态',
                  trigger: 'change',
                },
              ]"
            >
              <el-switch
                v-model="formState.list[index].isEnable"
                :active-value="1"
                :inactive-value="0"
                :disabled="!configState.isEditing"
                @change="handleChange($event, 'isEnable', index)"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </div>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.second-config-container {
  .form-header {
    display: flex;
    justify-content: flex-end;
  }
}
.row-header {
  padding-bottom: 10px;
  border-bottom: 1px solid #ccc;
  .header-title {
    font-weight: bold;
  }
}
.row-content-list {
}
.space-disabled {
  cursor: not-allowed;
}
.row-list-item {
  margin-top: 6px;
  border-bottom: 1px solid #ccc;
  height: 50px;
}
</style>
