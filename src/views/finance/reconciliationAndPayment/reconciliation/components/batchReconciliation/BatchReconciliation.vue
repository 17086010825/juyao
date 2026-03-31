<!--
 * @Description: 批量对账
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { vouchersAccountsTemplate } from '@/api/finance/reconciliationAndPayment'
import { errorMessage } from '@/utils/message'
import * as XLSX from 'xlsx' // Vue3 版本
defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  fileList: [],
})
const status = ref(false)
const message = ref('')
const list = ref([])
function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
    status.value = true
  })
}
async function successHandle(res) {
  status.value = true
  message.value = res.data?.message
  list.value = res.data?.records ?? []
}
async function downTpl() {
  await vouchersAccountsTemplate().then(function (response: any) {
    const url = window.URL.createObjectURL(new Blob([response]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', '聚垚系统批量对账模版.xlsx')
    document.body.appendChild(link)
    link.click()
    setTimeout(() => {
      window.URL.revokeObjectURL(url)
      document.body.removeChild(link)
    }, 0)
  })
}
function exportXlsx() {
  exportExcel(list.value, '下载记录', 'data')
}
/*
    * @description:
    * @param {Object} json 服务端发过来的数据
    * @param {String} name 导出Excel文件名字

    * @param {String} titleArr 导出Excel表头

    * @param {String} sheetName 导出sheetName名字
    * @return:
    */
function exportExcel(json, name, sheetName) {
  /* convert state to workbook */
  const data = []
  const keyArray = []
  const getLength = function (obj: any) {
    let count = 0
    for (const i in obj) {
      if (obj.hasOwnProperty(i)) {
        count++
      }
    }
    return count
  }
  for (const key1 in json) {
    if (json.hasOwnProperty(key1)) {
      const element = json[key1]
      const rowDataArray = []
      for (const key2 in element) {
        if (element.hasOwnProperty(key2)) {
          const element2 = element[key2]
          rowDataArray.push(element2)
          if (keyArray.length < getLength(element)) {
            keyArray.push(key2)
          }
        }
      }
      data.push(rowDataArray)
    }
  }
  // keyArray为英文字段表头
  const titleArr = keyArray.map((e) => {
    if (e === 'accountStatusName') {
      return '对账状态'
    } else if (e === 'failReason') {
      return '失败原因'
    } else if (e === 'voucherWater') {
      return '流水号'
    } else if (e === 'bankInfo') {
      return '银行'
    } else if (e === 'licenseName') {
      return '执照全称'
    } else if (e === 'amount') {
      return '金额'
    }
    return e
  })
  data.splice(0, 0, keyArray, titleArr)
  console.log('data', data)
  const ws = XLSX.utils.aoa_to_sheet(data)
  const wb = XLSX.utils.book_new()
  // 此处隐藏英文字段表头
  const wsrows = [{ hidden: true }]
  ws['!rows'] = wsrows // ws - worksheet
  XLSX.utils.book_append_sheet(wb, ws, sheetName)
  /* generate file and send to client */
  XLSX.writeFile(wb, name + '.xlsx')
}
</script>
<template>
  <div>
    <el-dialog width="500" title="批量对账" center :model-value="true" :before-close="onClose">
      <template v-if="!status">
        <el-form ref="formRef" label-width="100px" :model="formData">
          <div class="title">
            <div>请先下载模板，然后将银行的流水账复制到模板中，最后导入系统进行自动对账。</div>
            <el-button link type="primary" class="mt-20px mb-20px" @click="downTpl">下载模板</el-button>
          </div>
          <el-form-item label="选择文件:" prop="reason">
            <FileUpload
              uploadName="file"
              file-type=""
              diySrc="vouchers/accounts/batchAccount"
              :fileList="formData.fileList"
              accept="application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12"
              :multiple="false"
              :limit="1"
              tip=""
              class="h-32px"
              @success="successHandle"
            />
          </el-form-item>
        </el-form>
        <footer class="footer flex justify-end">
          <el-button type="" @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onComplete">确 定</el-button>
        </footer>
      </template>
      <div v-else>
        <div class="title">
          <div>{{ message }}</div>
          <el-button link type="primary" class="mt-20px mb-20px" @click="exportXlsx">下载记录</el-button>
        </div>
        <footer class="footer flex justify-center">
          <el-button type="" @click="emits('complete'), emits('close')">关闭</el-button>
        </footer>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.title {
  padding: 0 20px;
  color: rgba(16, 16, 16, 1);
  font-size: 14px;
  text-align: left;
  font-family: SourceHanSansSC-regular;
}
</style>
