<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-21 16:24:10
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { saveFeatured, searchEditFeatured } from '@/api/house/newHouse/detail'
import useEnum from '@/hook/useEnum'
import { useInfoStore } from '@/views/house/newHouse/detail/store/useInfoStore'

const infoStore = useInfoStore()
const { enumMap, initEnum } = useEnum()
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

const checkList = ref([])

// 按钮提交loading
const submitLoading = ref(false)

const submit = async () => {
  submitLoading.value = true
  try {
    await saveFeatured({
      id: infoStore.houseId,
      version: infoStore.houseInfo.version,
      checkList: checkList.value,
    })

    ElMessage.success({
      message: '修改成功！',
    })
    emits('after-modal-submit')
  } catch {
  } finally {
    submitLoading.value = false
  }
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      initEnum()
      searchEditFeatured({ id: infoStore.houseId }).then((res) => {
        checkList.value = res.data.map((i) => i.code)
      })
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-checkbox-group v-model="checkList">
      <el-checkbox v-for="item in enumMap['HouseNewFeatureEnum']" :key="item.code" :label="item.code">{{
        item.label
      }}</el-checkbox>
    </el-checkbox-group>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
