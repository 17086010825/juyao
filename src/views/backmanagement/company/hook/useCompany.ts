/*
 * @Description: 企业信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-13 18:49:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 17:59:15
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'

const useCompany = (formState, isEditing) => {
  const handleCancelUpdate = () => {
    isEditing.value = false
    getCompanyInfo()
  }

  const handleEdit = () => {
    isEditing.value = !isEditing.value
  }

  const getCompanyInfo = async () => {
    const res: any = await api.getCompanyInfo()
    const data = res.data || {}
    Object.assign(formState, data)

    // const a = {
    //   id: null,
    //   companyName: '合众房产',
    //   companyCreditCode: 123154545454555,
    //   companyLicense: [
    //     { url: 'http://192.168.0.3/654321/user/2023/04/13/150_150.jpg' },
    //   ],
    //   companyCity: '长春',
    //   companySuffix: '@3911',
    //   companyExpireDate: '2023-12-12',
    //   companyCount: 3000,
    //   companyContact: '几乎就和实打实大',
    //   companyPhone: '15711255225',
    //   rectangleLogo: ['http://192.168.0.7:8848/src/assets/logo.png'],
    //   squareLogo: ['http://192.168.0.7:8848/src/assets/logo-mini.png'],
    // }
    // Object.assign(formState, a)
  }

  /**
   * 更新企业信息
   * @param {(FormInstance | undefined)} formEl
   */
  const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        isEditing.value = false
        await api.updateComponyInfo(formState)
        ElMessage.success('操作成功!')
        getCompanyInfo()
      }
    })
  }

  const init = () => {
    getCompanyInfo()
  }

  return {
    init,
    submitForm,
    handleEdit,
    handleCancelUpdate,
  }
}

export default useCompany
