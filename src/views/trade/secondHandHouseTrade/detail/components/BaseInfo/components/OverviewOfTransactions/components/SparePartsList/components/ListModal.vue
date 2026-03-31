<!--
 * @Author: bowen
 * @Date: 2023-02-06 18:56:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-21 16:58:36
 * @Description: 设置和查看买卖双方备件清单
-->

<script setup lang="ts">
import useEnum from '@/hook/useEnum'
import * as api from '@/api/trade/secondHand/detail/index'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'
const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  buyList: [],
  sellList: [],
})

const handleSubmit = async () => {
  const { buyList, sellList } = form
  const params = {
    dealId: infoStore.primaryId,
    list: [
      ...buyList.map((i) => ({
        dealId: infoStore.primaryId,
        listType: 1,
        inventoryCode: i,
        inventoryName: enumMap.value['second_spare_part_buy']?.find(
          (v) => v.code === i,
        )?.label,
      })),
      ...sellList.map((i) => ({
        dealId: infoStore.primaryId,
        listType: 2,
        inventoryCode: i,
        inventoryName: enumMap.value['second_spare_part_sell']?.find(
          (v) => v.code === i,
        )?.label,
      })),
    ],
  }
  submitLoading.value = true
  try {
    await api.saveSparePartsList(params)
    ElMessage.success('设置成功!')
    infoStore.getInfo()
    emits('close')
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      const { data: list } = await api.previewSparePartsList({
        dealId: infoStore.primaryId,
      })

      if (props.type === 'edit') {
        initEnum()
        list.forEach((element) => {
          element.listType === 1
            ? form.buyList.push(Number(element.inventoryCode))
            : form.sellList.push(Number(element.inventoryCode))
        })
        console.log(form)
        return
      }
      list.forEach((element) => {
        element.listType === 1
          ? form.buyList.push(element)
          : form.sellList.push(element)
      })
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form v-if="type === 'edit'" ref="modalFormRef" :model="form">
      <el-form-item>
        <el-col :span="12">
          <div>买方</div>
          <el-checkbox-group v-model="form.buyList">
            <el-checkbox
              v-for="item in enumMap['second_spare_part_buy']"
              :label="item.code"
            >
              {{ item.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-col>
        <el-col :span="12">
          <div>卖方</div>
          <el-checkbox-group v-model="form.sellList">
            <el-checkbox
              v-for="item in enumMap['second_spare_part_sell']"
              :label="item.code"
            >
              {{ item.label }}
            </el-checkbox>
          </el-checkbox-group>
        </el-col>
      </el-form-item>
    </el-form>
    <div v-else class="jy-flex-row">
      <div style="width: 50%">
        <div>买方</div>
        <div v-for="i in form.buyList" :key="i.id">{{ i.inventoryName }}</div>
      </div>
      <div style="width: 50%">
        <div>卖方</div>
        <div v-for="i in form.sellList" :key="i.id">{{ i.inventoryName }}</div>
      </div>
    </div>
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
