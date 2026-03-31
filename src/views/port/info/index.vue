<!--
 * @Author: bowen
 * @Date: 2022-09-13 08:32:46
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 11:18:23
 * @Description: 端口资料
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import { useState, useTable } from './hooks'
import { portDelete, portQueryById, portSave, portUpdate } from '@/api/port'

const props = defineProps({
  // 是否通过modal访问这个页面用来选择端口
  select: {
    type: Boolean,
    default: false,
  },
})
const emits = defineEmits(['handleClickRow'])
const modalFormRef = ref(null)
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  loading: false,
  id: '',
  rules: {
    portName: [{ required: true, message: '请输入端口名称', trigger: 'blur' }],
    portSupplier: [
      { required: true, message: '请选择供应商', trigger: 'change' },
    ],
    portAmount: [
      { required: true, message: '请输入单价(元)', trigger: 'change' },
    ],
  },
  cancel: () => {
    modal.visible = false
  },
  submit: (fn: any) => {
    modalFormRef.value.validate((state) => {
      if (state) {
        modal.loading = true
        const func =
          modal.status === 'add'
            ? portSave(modalForm)
            : portUpdate(modal.id, modalForm)
        func
          .then((res: any) => {
            modal.loading = false
            if (res.code === 200) {
              ElMessage({
                type: 'success',
                message: modal.status === 'add' ? '新增成功！' : '修改成功！',
              })
              modal.visible = false
              fn()
            }
          })
          .catch(() => {
            modal.loading = false
          })
      }
    })
  },
})
const modalForm = reactive({
  portAmount: '',
  portCode: '',
  portName: '',
  portSupplier: '',
  portSupplierName: '',
  remarks: '',
})
const { searchParams, getPortSupplierList, enumMap } = useState()
const {
  tableData,
  tableTotal,
  listParams,
  isLoading,
  getTableList,
  selectType,
} = useTable()

getPortSupplierList()
getTableList()

/**
 * @description: 开关切换
 * @param {*} scope
 * @return {*}
 */
const handleSwitch = async (row) => {
  const obj = row
  obj.flagEnable = !obj.flagEnable ? 1 : 0
  const res: any = await portUpdate(row.id, obj)
  if (res.code === 200) {
    ElMessage({
      type: 'success',
      message: '操作成功!',
    })
    getTableList()
  }
}
/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}
/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.status = 'add'
  modal.title = '新增端口'
  modal.id = ''
  Object.keys(modalForm).forEach((key) => {
    modalForm[key] = ''
  })
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑端口'
  modal.id = row.id
  portQueryById(row.id).then((res) => {
    Object.assign(modalForm, res.data)
  })
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (row) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return portDelete(row.id, row.version)
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '删除失败!',
      })
    })
}
/**
 * @description: 作为modal里显示时 选中行将返回当前行数据
 * @param {*} row
 * @return {*}
 */
const handleCurrentRowChange = (row) => {
  if (props.select) {
    emits('handleClickRow', row)
  }
}
const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size) => {
  listParams.size = size
  getTableList()
}

// 监听供应商获取供应商名称
watch(
  () => modalForm.portSupplier,
  (val) => {
    console.log('enumMap')
    const arr = enumMap.value as EnumType
    arr['post_supplier']?.forEach((e) => {
      if (e.code === Number(val)) {
        modalForm.portSupplierName = e.label
      }
    })
  },
)
watchEffect(() => {
  selectType.value = props.select
})
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="isLoading"
      :total="tableTotal"
      :show-export-all="true"
      :show-tab-bar="!select"
      :current="listParams.current"
      :size="listParams.size"
      @sizeChange="sizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          class="search-form"
          :has-more="false"
          :has-add="true"
          add-perm-name="portInfo:save"
          @add="handleAdd"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="端口名称">
              <el-input
                v-model="searchParams.portName"
                type="text"
                placeholder="请输入"
            /></QueryItem>
            <QueryItem label="端口代码">
              <el-input
                v-model="searchParams.portCode"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="供应商">
              <el-select
                v-model="searchParams.portSupplier"
                placeholder="请选择"
                clearable
              >
                <el-option
                  v-for="item in enumMap['SupplierEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :data="tableData"
          :style="{ height: select ? '300px' : maxHeight + 'px' }"
          @current-change="handleCurrentRowChange"
        >
          <el-table-column
            prop="portName"
            label="端口名称"
            min-width="340"
            show-overflow-tooltip
          />
          <el-table-column prop="portCode" label="端口代码" min-width="100" />
          <el-table-column
            prop="portSupplierName"
            label="供应商名称"
            min-width="100"
          />
          <el-table-column label="单价(元)" align="right" width="100">
            <template #default="{ row }">
              {{ row.portAmount }}
            </template>
          </el-table-column>
          <el-table-column
            prop="remarks"
            label="备注"
            min-width="140"
            show-overflow-tooltip
          >
            <template #default="{ row }">{{ row.remarks || '-' }}</template>
          </el-table-column>
          <el-table-column
            v-if="!select"
            prop="name"
            align="left"
            label="操作"
            min-width="140"
            fixed="right"
          >
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-button
                  v-auth="[row.butPcPerm, PERM.edit]"
                  link
                  type="primary"
                  @click="handleEdit(row)"
                  >修改</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.delete]"
                  link
                  type="primary"
                  @click="handleDelete(row)"
                  >删除</el-button
                >
                <el-switch
                  active-color="#13ce66"
                  inactive-color="#FF3838"
                  :width="55"
                  :model-value="!!row.flagEnable"
                  inline-prompt
                  active-text="启用"
                  inactive-text="禁用"
                  @change="handleSwitch(row)"
                />
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <el-dialog v-model="modal.visible" :title="modal.title" width="500px">
      <el-form
        ref="modalFormRef"
        :model="modalForm"
        :rules="modal.rules"
        label-width="96px"
      >
        <el-form-item label="端口名称" prop="portName">
          <el-input v-model="modalForm.portName" placeholder="请输入端口名称" />
        </el-form-item>
        <el-form-item label="端口代码">
          <template v-if="modal.status === 'add'">提交后自动生成</template>
          <template v-else>{{ modalForm.portCode }}</template>
        </el-form-item>
        <el-form-item label="单价(元)" prop="portAmount">
          <el-input v-model="modalForm.portAmount" placeholder="请输入单价" />
        </el-form-item>

        <el-form-item label="供应商" prop="portSupplier">
          <el-select
            v-model="modalForm.portSupplier"
            class="w150"
            placeholder="请选择供应商"
            clearable
          >
            <el-option
              v-for="item in enumMap['SupplierEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remarks">
          <el-input
            v-model="modalForm.remarks"
            type="textarea"
            rows="4"
            resize="none"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="modal.cancel">取 消</el-button>
          <el-button
            type="primary"
            :loading="modal.loading"
            @click="modal.submit(getTableList)"
            >确 定</el-button
          >
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
.el-form-item {
  .el-select {
    width: 100%;
  }
}

:deep(.el-switch__label.is-active) {
  margin-left: 0;
  position: relative;
  left: -50px;
  color: #fff;
}

:deep(.el-switch__label--right) {
  margin-left: 0;
  position: relative;
  left: -36px;
  color: #fff;
}
</style>
