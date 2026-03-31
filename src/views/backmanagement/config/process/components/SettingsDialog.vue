<!--
 * @Description 设置审批流程dialog
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: wudongyu
  * @Date: 2022-10-10 07:53:10
-->
<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import ConditionExamineCard from './common/ConditionExamineCard.vue'
import ExamineCard from './common/ExamineCard.vue'

import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { useExamine } from '@/views/backmanagement/config/process/store/examineStore'
import useEnum from '@/hook/useEnum'

const { getDialogData } = useDialogStore()
const { typeName, visible } = toRefs(getDialogData(0))
const { enumMap, initEnum } = useEnum()
initEnum()
const state = useExamine()

const { nodes, configType, configItemTypeName, configItemChildTypeName, notCheckCycle, flagNoCheck } = storeToRefs(
  useExamine()
)
const { clear, save } = useExamine()
</script>
<template>
  <div>
    <el-dialog v-model="visible" :before-close="clear" :title="typeName">
      <el-form :model="state" class="form">
        <el-form-item label="审批事项：">
          <div>{{ configItemTypeName }} - {{ configItemChildTypeName }}</div>
        </el-form-item>
        <el-form-item label="审批类型：">
          <el-radio-group v-model="configType" class="ml-4">
            <el-radio :label="0">简单审批</el-radio>
            <el-radio :label="1">条件审批</el-radio>
          </el-radio-group>
        </el-form-item>
        <!-- <el-form-item label="允许反审核：">
          <el-select v-model="flagNoCheck" class="ml-4">
            <el-option
              v-for="item in [
                { code: 0, label: '否' },
                { code: 1, label: '是' },
              ]"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="反审核期限：">
          <el-select v-model="notCheckCycle" class="ml-4">
            <el-option
              v-for="item in enumMap['NotCheckCycleEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item> -->
      </el-form>
      <ExamineCard v-if="configType === 0" />
      <ConditionExamineCard v-else />
      <footer class="flex justify-end">
        <el-button @click="clear()">取 消</el-button>
        <el-button type="primary" @click="save()">保 存</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
