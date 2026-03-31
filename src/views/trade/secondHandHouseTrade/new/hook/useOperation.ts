/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-03 13:58:08
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 13:27:49
 */
import { successMessage } from '@/utils/message'
import {
  secondDealContractsRecall,
  printWithoutStamp,
  signWithStamp,
  initiateOnlineSigning,
  offlineSigning,
  printWithStamp,
  viewAuditStatus,
  reInitiateOnlineSigning,
  terminateSigning,
  uploadScannedContract,
  modifyContract,
  terminateContract,
  secondDealContractsSbcdeimnostu,
  secondDealContractsDel,
} from '@/api/trade/Contracts'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import { usePdf } from './usePdf'
export function useOperation(init, fields?) {
  let generatePdf = null
  if (fields) {
    generatePdf = usePdf(fields).generatePdf
  }
  // 撤回
  async function withdrawHandle(contractId, version) {
    await secondDealContractsRecall({
      id: contractId,
      version,
    })
    init()
    successMessage('撤回成功')
  }

  // 无章打印
  async function printWithoutStampHandle(textareaRef: string)
  async function printWithoutStampHandle(textareaRef: object)
  async function printWithoutStampHandle(textareaRef: string | object) {
    if (typeof textareaRef !== 'string') {
      const res: any = await generatePdf(textareaRef)
      textareaRef = res.data[0] as string
    }
    window.open(textareaRef)
  }

  // 签章
  async function signWithStampHandle(contractId, version) {
    await signWithStamp({ id: contractId, version })
    init()
    successMessage('签章成功')
  }

  // 发起线上签约
  async function initiateOnlineSigningHandle(contractId, version) {
    await initiateOnlineSigning({ id: contractId, version })
    init()
    successMessage('发起线上签约成功')
  }

  // 线下签约
  async function offlineSigningHandle(contractId, version) {
    await offlineSigning({ id: contractId, version })
    init()
    successMessage('线下签约成功')
  }

  // 有章打印
  async function printWithStampHandle(contractId) {
    const res = await printWithStamp({ contractId })
    globalThis.open(res.data)
    init()
    successMessage('有章打印成功')
  }

  // 查看签约情况
  async function viewSigningStatusHandle(contractId, version) {
    const response = await viewAuditStatus({ id: contractId, version })
    // 在此处处理返回的签约情况数据
  }

  // 查看审核情况
  async function viewAuditStatusHandle(contractId, version) {
    const response = await viewAuditStatus({ id: contractId, version })
    // 在此处处理返回的审核情况数据
  }

  // 重新发起线上签约
  async function reInitiateOnlineSigningHandle(contractId, version) {
    await reInitiateOnlineSigning({ id: contractId, version })
    init()
    successMessage('重新发起线上签约成功')
  }

  // 中止签约
  async function terminateSigningHandle(contractId, version) {
    ElMessageBox.confirm(
      '中止后签约任务将撤回，如果已有签约人签约完成也会变为无效，确定要中止签约吗',
      {
        type: 'error',
      },
    ).then(async () => {
      await terminateSigning({ id: contractId, version })
      init()
      successMessage('中止签约成功')
    })
  }

  // 查看合同原件
  async function viewOriginalContractHandle(data) {
    if (data.draftMethod === 2) {
      //
    } else {
      if (data.contractUrl) {
        window.open(data.contractUrl)
      }
    }
    // const response = await viewOriginalContract({ id: contractId, version })
    // 在此处处理返回的合同原件数据
  }

  // 上传合同扫描件
  async function uploadScannedContractHandle(contractId, version, file) {
    await uploadScannedContract({ id: contractId, version, file })
    init()
    successMessage('上传合同扫描件成功')
  }

  // 变更
  async function modifyContractHandle(contractId, version) {
    await modifyContract({ id: contractId, version })
    init()
    successMessage('变更成功')
  }

  // 解约
  async function terminateContractHandle(contractId, version) {
    await terminateContract({ id: contractId, version })
    init()
    successMessage('解约成功')
  }
  // 删除
  async function deleteContract(data) {
    ElMessageBox.confirm('确定删除吗', {
      type: 'error',
    }).then(async () => {
      await secondDealContractsDel(data)
      init()
      successMessage('删除成功')
    })
  }
  // 提交审核/提交
  async function submitContract({
    contractTemplateJson,
    contractTemplateText,
    id,
    version,
    fields,
    pdfUrl,
  }) {
    await secondDealContractsSbcdeimnostu({
      contractTemplateJson,
      contractTemplateText,
      id,
      version,
      fields,
      pdfUrl,
    })
    successMessage('提交成功')
  }

  return {
    printWithoutStampHandle,
    withdrawHandle,
    signWithStampHandle,
    initiateOnlineSigningHandle,
    offlineSigningHandle,
    printWithStampHandle,
    viewSigningStatusHandle,
    viewAuditStatusHandle,
    reInitiateOnlineSigningHandle,
    terminateSigningHandle,
    viewOriginalContractHandle,
    uploadScannedContractHandle,
    modifyContractHandle,
    terminateContractHandle,
    submitContract,
    deleteContract,
  }
}
