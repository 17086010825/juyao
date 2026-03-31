<!--
 * @Description: 隐号管理
 * @Version: 1.0
 * @Author: bowen
 * @Date: 2023-01-31 10:31:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:46:05
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { shortcuts } from '@/utils/utils'
import TableVue from './components/Table.vue'
import AddModalVue from './components/AddModal/index.vue'
import ImportModalVue from './components/ImportModal/index.vue'
import BindModalVue from './components/BindModal/index.vue'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'
import useMessage from '@/hook/useMessage'
import { cancelBindHiddenNumber, delHiddenNumber } from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'
import { useListStore } from './store/useListStore'
import { getHttpPrefixUrl } from '@/utils/auth'

const store = useListStore()

const modal = reactive({
  title: '',
  visible: false,
})
const importModal = reactive({
  title: '',
  visible: false,
})
const bindModal = reactive({
  title: '',
  visible: false,
  id: '',
})
const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  store.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  store.listParamsReset()
  store.getList()
}

const handleCurrentChange = (current) => {
  store.listParams.current = current
  store.getList()
}

const handleSizeChange = (size) => {
  store.listParams.size = size
  store.getList()
}

/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.title = '新增'
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (row) => {
  ElMessageBox.confirm(`确定删除号码${row.tel}?`, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      //  方法
      delHiddenNumber(row)
        .then((res: any) => {
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: `删除成功!`,
            })
            store.getList()
          }
        })
        .catch(() => {
          ElMessage({
            type: 'warning',
            message: `删除失败!`,
          })
        })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: `取消删除!`,
      })
    })
}
const handleCancelBind = (row) => {
  ElMessageBox.confirm(
    `确定取消号码${row.tel}与${row.userNick}的绑定?`,
    '提示',
    {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    },
  )
    .then(() => {
      //  方法
      cancelBindHiddenNumber(row)
        .then((res: any) => {
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: `取消绑定成功!`,
            })
            store.getList()
          }
        })
        .catch(() => {
          ElMessage({
            type: 'warning',
            message: `取消绑定失败!`,
          })
        })
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: `取消!`,
      })
    })
}

store.getList()
initEnum()
</script>

<template>
  <div>
    <TableBox
      show-toolbar
      :loading="store.listLoadingStatus"
      :current="store.listParams.current"
      :size="store.listParams.size"
      :total="store.listTotal"
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          has-add
          add-perm-name="ykt:source:save"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="隐号号码">
              <el-input v-model="store.listParams.tel" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="绑定员工">
              <PeopleSearchVue
                v-model="store.listParams.user"
                @update:model-value="
                  (values) =>
                    (store.listParams.userId = values[values.length - 1])
                "
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="绑定状态">
              <el-select
                v-model="store.listParams.bindStatus"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['BindStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="绑定时间">
              <el-date-picker
                v-model="store.listParams.queryData"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button
          v-auth="['ykt:source:import:excel']"
          @click="importModal.visible = true"
          >导入</el-button
        >
        <el-button v-auth="['ykt:source:template']">
          <a :href="`${getHttpPrefixUrl()}/yktSources/template`" target="_blank"
            >模板下载</a
          >
        </el-button>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="store.list"
          :max-height="maxHeight"
          @handle-delete="handleDelete"
          @handle-cancel-bind="handleCancelBind"
          @handle-bind="
            (row) => {
              bindModal.id = row.id
              bindModal.visible = true
            }
          "
        />
      </template>
    </TableBox>
    <AddModalVue
      :visible="modal.visible"
      title="新增隐号"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          store.getList()
        }
      "
    />
    <ImportModalVue
      :visible="importModal.visible"
      title="导入隐号"
      @close="importModal.visible = false"
      @after-modal-submit="
        () => {
          importModal.visible = false
          store.getList()
        }
      "
    />
    <BindModalVue
      :id="bindModal.id"
      :visible="bindModal.visible"
      title="绑定员工"
      @close="bindModal.visible = false"
      @after-modal-submit="
        () => {
          bindModal.visible = false
          store.getList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>
