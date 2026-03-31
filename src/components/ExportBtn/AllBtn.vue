<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-20 10:14:00
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-04 08:31:53
 * @FilePath: \juyao-platform\src\components\ExportBtn\AllBtn.vue
 * @Description: 导出全部
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import {
  amortizationExport,
  paymentExport,
  portChargeExport,
  portInfoExport,
  receiptExport,
  storeDecorationAmortizationExport,
  storeItemsAmortizationExport,
  storeLeaseExport,
  storeSubLeaseExport,
} from '@/api/export'

const props = defineProps({
  isShowBtn: {
    type: Boolean,
    default: true,
  },
  buttonType: {
    type: String,
    default: 'primary',
  },
  search: {
    type: Object,
    default() {
      return {}
    },
  },
  type: {
    type: String,
    default: '',
  },
  fileName: {
    type: String,
    default: '',
  },
  buttonName: {
    type: String,
    default: '导出全部',
  },
})
const loading = ref(false)
const handleExcel = () => {
  ElMessageBox.confirm('即将导出符合条件的全部数据, 是否继续?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      loading.value = true
      ElMessage.warning('正在导出，请稍后...')
      const map = {
        portChargeExport,
        storeLeaseExport,
        storeSubLeaseExport,
        receiptExport,
        amortizationExport,
        portInfoExport,
        paymentExport,
        storeDecorationAmortization: storeDecorationAmortizationExport,
        storeItemsAmortization: storeItemsAmortizationExport,
      }
      map[props.type](props.search, { responseType: 'arraybuffer' })
        .then((res) => {
          const blob = new Blob([res])
          const url = window.URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${props.fileName}.xls`
          link.href = url
          link.click()
          loading.value = false
        })
        .catch(() => {
          loading.value = false
        })
    })
    .catch()
}
</script>
<template>
  <div v-if="!isShowBtn" v-loading="loading" @click="handleExcel">
    <slot />
  </div>
  <el-button v-else :type="buttonType" :loading="loading" @click="handleExcel">
    {{ buttonName }}
  </el-button>
</template>
