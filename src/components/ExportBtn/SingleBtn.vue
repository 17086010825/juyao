<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-21 16:05:40
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-23 16:29:58
 * @FilePath: \juyao-platform\src\components\ExportBtn\SingleBtn.vue
 * @Description: 导出当前页
-->
<script lang="ts" setup>
import { handleDownLoadExcel } from '@/utils/useDom'
import * as XLSX from 'xlsx'
import { ElMessage } from 'element-plus'
const props = defineProps({
  buttonName: {
    type: String,
    default: '导出当前页',
  },
  buttonType: {
    type: String,
    default: 'primary',
  },
  tableName: {
    type: String,
    default: '',
  },
  len: {
    type: [String, Number],
    default: 1,
  },
  tableID: {
    type: String,
    default: 'xls-table',
  },
})
const emit = defineEmits(['changeFixed'])
const singlePage = () => {
  emit('changeFixed', false)
  // setTimeout(() => {
  //   handleDownLoadExcel(props.tableID, props.tableName, props.tableName, props.len)
  //   emit('changeFixed', true)
  // }, 0)
  const dom = document.querySelector(`#${props.tableID}`)
  // 删除操作栏
  const optionCloumn = dom.querySelectorAll('.el-table-fixed-column--right')
  optionCloumn.forEach((i) => {
    i.remove()
  })
  const workbook = XLSX.utils.table_to_book(dom)
  try {
    XLSX.writeFile(
      workbook,
      `${props.tableName}_${`${new Date().toLocaleString()}测试`}` + `.xls`,
    )
    ElMessage({
      type: 'success',
      message: '导出成功!',
    })
  } catch {
    ElMessage.error('导出失败,失败信息:!')
  }
}
</script>
<template>
  <el-button :type="buttonType" @click="singlePage">{{ buttonName }}</el-button>
</template>
