/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 20:14:00
 */
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { useLoadingStore } from '@/store/modules/loading'
import { getTreeNodePath } from '@/utils/utils'
import * as commonApi from '@/api/common'

interface ApiList {
  newApi?: (...args: any[]) => Promise<any>
  updateApi?: (...args: any[]) => Promise<any>
}

/**
 * 新增/修改表单
 * @param formRef
 * @param apiList
 * @param formData
 * @param editType
 */
export function useEditForm(formRef, apiList: ApiList, formData, editType: 'new' | 'edit' = 'new') {
  const deptTree = ref([])

  const state = reactive({
    editLoading: false,
  })

  const { handleLoading } = useLoadingStore()

  /**
   * @decc 提交
   * @param args 提交的参数 不传默认取formData
   */
  async function onSubmit(...args: any) {
    return new Promise((resolve, reject) => {
      formRef.value.validate((valid) => {
        if (valid) {
          ElMessageBox.confirm('确认提交表单吗？', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning',
          })
            .then(async () => {
              if (args.length) {
                if (editType === 'new') {
                  await handleLoading(apiList.newApi(...args), state, 'editLoading')
                } else {
                  await handleLoading(apiList.updateApi(...args), state, 'editLoading')
                }
              } else {
                if (editType === 'new') {
                  await handleLoading(apiList.newApi(formData), state, 'editLoading')
                } else {
                  await handleLoading(apiList.updateApi(formData), state, 'editLoading')
                }
              }
              successMessage('保存成功')
              resolve('')
              // 点击确定按钮，提交表单
            })
            .catch(() => {
              reject('')
              // 点击取消按钮或者蒙层，不进行任何操作
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    })
  }

  /**
   * @desc 回显部门根据部门id
   */
  async function getDeptById(id) {
    if (!deptTree.value.length) {
      const res = await commonApi.commonDeptTree()
      deptTree.value = res.data
    }
    const data = getTreeNodePath(unref(deptTree), id, 'id')
    return data
  }

  return {
    ...toRefs(state),

    onSubmit,
    getDeptById,
  }
}
