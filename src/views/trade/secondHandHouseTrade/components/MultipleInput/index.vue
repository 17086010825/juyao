<!--
 * @Description: 
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-20 19:28:01
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-24 20:49:14
-->
<script setup lang="ts">
import { errorMessage } from '@/utils/message'
import { userInfoEnum } from '../../new/hook/useEnum.ts'
const props = defineProps({
  row: {
    type: Object as PropType<{
      modelValue: string
      title: string
      bindValue: string
    }>,
    required: true,
  },
})
const emits = defineEmits(['close', 'complete'])
const initValue = props.row.modelValue ?? [
  {
    name: '',
    idcard: '',
    idcardAddress: '',
    address: '',
    phone: '',
    workplace: '',
    workplaceAddress: '',
  },
]
const value = ref(initValue)
function onClose() {
  emits('close')
}
function onComplete() {
  const ruleEnum = Object.entries(
    userInfoEnum.find((v) => v.code === props.row.bindValue.code).rule,
  )
    .map((e) => (e[1] ? e[0] : null))
    .filter((e) => e)

  const flag = value.value.every((e) => {
    return ruleEnum.every((v) => e[v])
  })
  if (!flag) {
    errorMessage('请检查必填项')
    return
  }
  emits('complete', value.value)
}

function onAdd() {
  value.value.push({
    name: '',
    idcard: '',
    idcardAddress: '',
    address: '',
    phone: '',
    workplace: '',
    workplaceAddress: '',
  })
}
function getShow(data) {
  console.log(
    data,
    props.row.bindValue.code,
    userInfoEnum.find((e) => e.code === props.row.bindValue.code).rule[data],
  )
  return userInfoEnum.find((e) => e.code === props.row.bindValue.code).rule[
    data
  ]
}
</script>

<template>
  <el-dialog
    width="900px"
    :title="props.row.title"
    :before-close="onClose"
    :model-value="true"
  >
    <el-form>
      <el-button type="success" @click="onAdd">添加</el-button>

      <template v-for="(item, i) in value" :key="i">
        <el-form-item class="mt-20px">
          <div class="flex gap-10px">
            <el-input
              class="w-200px"
              v-model="item.name"
              placeholder="请输入姓名"
              v-if="getShow('name')"
            />
            <el-input
              class="w-200px"
              v-model="item.idcard"
              placeholder="请输入身份证"
              v-if="getShow('idcard')"
            />
            <el-input
              v-if="getShow('phone')"
              class="w-200px"
              v-model="item.phone"
              placeholder="请输入电话"
            />
            <el-input
              v-if="getShow('idcardAddress')"
              class="w-200px"
              v-model="item.idcardAddress"
              placeholder="请输入身份证地址"
            />
            <el-input
              v-if="getShow('workplace')"
              class="w-200px"
              v-model="item.workplace"
              placeholder="请输入工作单位"
            />
            <el-input
              v-if="getShow('workplaceAddress')"
              class="w-200px"
              v-model="item.workplaceAddress"
              placeholder="请输入工作单位地址"
            />
            <el-input
              v-if="getShow('address')"
              class="w-200px"
              v-model="item.address"
              placeholder="请输入现住址"
            />
            <el-button type="danger" @click="value.splice(i, 1)"
              >移除</el-button
            >
          </div>
        </el-form-item>
      </template>
    </el-form>
    <footer class="flex justify-end gap-10px mt-20px mr-20px">
      <el-button type="" @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onComplete">确 定</el-button>
    </footer>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
