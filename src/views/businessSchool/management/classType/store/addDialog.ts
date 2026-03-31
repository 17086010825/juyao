/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-06 13:08:56
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-13 09:00:33
 * @FilePath: \juyao-platform\src\views\businessSchool\management\classType\store\addDialog.ts
 * @Description: 新增课程分类函数
 */
import { onMounted, reactive, ref } from 'vue'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useLoadingStore } from '@/store/modules/loading'
import * as api from '@/api/businessSchool'
import { typeStore } from './index'
import type { FormInstance } from 'element-plus'
export const typeAddStore = defineStore('typeAddStore', () => {
  const { handleLoading } = useLoadingStore()
  const { typeState, getList } = typeStore()
  const typeAddState = reactive({
    visible: true,
    form: {
      moduleName: '',
      moduleDescription: '',
    },
    loading: false,
  })

  const onSubmit = (formEl: FormInstance | undefined) => {
    formEl.validate((valid, fields) => {
      if (valid) {
        const request = typeState.type === 1 ? api.collegeModuleSave : api.collegeModuleEdit
        const data = {
          parentId: typeState.id || 0,
          moduleName: typeAddState.form.moduleName,
          moduleDescription: typeAddState.form.moduleDescription,
        }
        const editData = {
          ...typeState.editData,
          moduleName: typeAddState.form.moduleName,
          moduleDescription: typeAddState.form.moduleDescription,
        }
        handleLoading(
          request(typeState.type === 1 ? data : editData).then((res: any) => {
            if (res.code == 200) {
              ElMessage.success(typeState.type === 1 ? '新增成功' : '保存成功')
            }
            typeState.addEdit = false
            getList()
          }),
          typeState,
          'loading'
        )
      }
    })
  }

  const onCancel = () => {
    typeState.addEdit = false
  }

  return {
    typeAddState,
    onCancel,
    onSubmit,
  }
})
