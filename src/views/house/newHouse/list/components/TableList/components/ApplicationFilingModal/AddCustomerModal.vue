<!--
 * @Author: bowen
 * @Date: 2023-01-17 13:20:55
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-12 13:15:20
 * @Description: 添加客源modal
-->
<script setup lang="ts">
import { newHouseApplicationCustomerList } from '@/api/customer'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])
const list = ref([])
const selected = ref()
const searchParams = reactive({
  guestName: '',
  guestTel: '',
  needType: 1 // NeedTypeEnum 1=买新房
})

const handleSearch = () => search()

const submit = async () => {
  list.value.forEach((item) => {
    if (item.id === selected.value.split('-')[0]) {
      item.detailList.forEach((element) => {
        if (element.id === selected.value.split('-')[1]) {
          emits('after-modal-submit', { name: element.guestName, info: element.guestInfoDetail, id: element.id })
        }
      })
    }
  })
}
const search = async () => {
  const res = await newHouseApplicationCustomerList(searchParams)
  list.value = res.data
}
watch(
  () => props.visible,
  (visible) => {
    if (visible) search()
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close append-to-body width="1000px" @close="emits('close')">
    <div>
      <el-form inline>
        <el-form-item prop="guestName" label="客源姓名">
          <el-input v-model="searchParams.guestName" placeholder="请输入客源姓名" clearable />
        </el-form-item>
        <el-form-item prop="guestTel" label="客源电话">
          <el-input v-model="searchParams.guestTel" placeholder="请输入客源电话" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div>
      <div v-for="item in list" :key="item.id">
        <div>{{ item.guestName }}</div>
        <el-radio-group v-model="selected">
          <el-radio v-for="detail in item.detailList" :key="detail.id" :label="`${item.id}-${detail.id}`"
            size="large">详细需求:{{ detail.guestInfoDetail }}</el-radio>
        </el-radio-group>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
