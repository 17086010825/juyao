<!--
 * @Description: 陪签人
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 13:54:50
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { useList } from '@/hook/useTable/useList'
import useDialog from '@/hook/useDialog'
import { successMessage } from '@/utils/message'
import Edit from '@/views/trade/correlationConfig/cosigner/components/Edit/Edit.vue'
import { PERM } from '@/directives/permission/Perm'
import {
  dealConfigSignsDisable,
  dealConfigSignsEnable,
  dealConfigSignsGetDealSignConfig,
  dealConfigSignsPage,
  dealConfigSignsSetDealSignConfig,
} from '@/api/trade'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
const listQuery = reactive({
  phone: '',
  accompanySignType: '',
  signName: '',
  brokerCard: '',
})
const isOpen = ref(false)
const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(dealConfigSignsPage, listQuery)
const { openDialog, closeDialog, dialog } = useDialog()

function openAdd() {
  openDialog('new')
}
function openEdit(row) {
  openDialog('edit', row)
}
function closeAdd() {
  closeDialog('new')
}
function closeEdit() {
  closeDialog('edit')
  onSearch()
}
function addComplete() {
  onSearch()
  closeAdd()
}
function editComplete() {
  onSearch()
  closeEdit()
}
async function onEnable(row) {
  await dealConfigSignsEnable(row)
  successMessage('启用成功')
  onSearch()
}
async function onDisable(row) {
  await dealConfigSignsDisable(row)
  successMessage('禁用成功')
  onSearch()
}

function openChange() {
  dealConfigSignsSetDealSignConfig({ isOpen: unref(isOpen) }).then(() => {
    successMessage(isOpen.value ? '启用成功' : '禁用成功')
  })
}
function init() {
  onSearch()
  initEnum()
  dealConfigSignsGetDealSignConfig().then((res) => {
    isOpen.value = res.data?.isOpen
  })
}
init()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :show-toolbar="true"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #toolbarLeft>
        <div class="gap-10px ml-10px flex items-center">
          <div>是否开启此功能</div>
          <el-switch
            v-model="isOpen"
            inline-prompt
            :active-value="true"
            :inactive-value="false"
            active-color="#13ce66"
            inactive-color="#a6a6a6"
            @change="openChange"
          />
        </div>
      </template>
      <template #header>
        <QueryBox
          :has-more="false"
          add-perm-name="inventoryIn:save"
          :has-add="true"
          @search="onSearch"
          @reset="onReset"
          @add="openAdd"
        >
          <template #show>
            <QueryItem label="员工类型">
              <el-select
                v-model="listQuery.accompanySignType"
                style="width: 100%"
                placeholder="不限"
              >
                <el-option
                  v-for="item in enumMap['DealSignTypeEnum']"
                  :key="item.code"
                  :value="item.code"
                  :label="item.label"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="陪签人">
              <el-input
                v-model="listQuery.signName"
                placeholder="请输入陪签人姓名"
              />
            </QueryItem>
            <QueryItem label="证书编号">
              <el-input
                v-model="listQuery.brokerCard"
                placeholder="请输入陪签人证书编号"
              />
            </QueryItem>
            <QueryItem label="电话号码">
              <el-input
                v-model="listQuery.phone"
                placeholder="请输入陪签人电话"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list">
          <el-table-column
            min-width="100px"
            label="陪签人姓名"
            prop="signName"
          />
          <el-table-column
            min-width="100px"
            label="员工类型"
            prop="accompanySignTypeName"
          />
          <el-table-column min-width="200px" label="证书照片" prop="urls">
            <template #default="scope">
              <div class="flex gap-10px">
                <el-image
                  v-for="(url, index) in scope.row.urls || []"
                  :key="index"
                  :z-index="9999"
                  :preview-src-list="scope.row.urls"
                  :initial-index="index"
                  :src="url"
                  style="width: 50px; height: 50px; margin-right: 10px"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column min-width="140px" label="证书编号" prop="brokerCard">
            <template #default="{ row }">
              {{
                row.brokerCard.slice(0, 3) +
                '******' +
                row.brokerCard.slice(row.brokerCard.length - 4)
              }}
            </template>
          </el-table-column>
          <el-table-column min-width="200px" label="身份证号" prop="idCard">
            <template #default="{ row }">
              {{
                row.idCard.slice(0, 3) +
                '******' +
                row.idCard.slice(row.idCard.length - 4)
              }}
            </template>
          </el-table-column>
          <el-table-column min-width="100px" label="电话号" prop="phone">
            <template #default="{ row }">
              {{
                row.phone.slice(0, 3) +
                '******' +
                row.phone.slice(row.phone.length - 4)
              }}
            </template>
          </el-table-column>
          <el-table-column
            min-width="100px"
            label="操作人"
            prop="updateByName"
          />
          <el-table-column
            min-width="140px"
            label="操作时间"
            prop="updateTime"
          />
          <el-table-column min-width="100px" label="状态" prop="status">
            <template #default="{ row }">
              <DotStatus
                :options="{ '1': 'complete', '0': 'fail' }"
                :status="row.status"
              >
                <span v-if="row.status === '1'">启用</span>
                <span v-else>禁用</span>
              </DotStatus>
            </template>
          </el-table-column>
          <el-table-column
            min-width="100px"
            label="操作"
            fixed="right"
            width="200px"
          >
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="openEdit(row)"
                v-auth="[row.butPcPerm, PERM.edit]"
                >编辑</el-button
              >
              <el-button
                link
                type="success"
                @click="onEnable(row)"
                v-auth="[row.butPcPerm, PERM.enable]"
                >启用</el-button
              >
              <el-button
                link
                type="danger"
                @click="onDisable(row)"
                v-auth="[row.butPcPerm, PERM.disable]"
                >禁用</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
    <Edit
      v-if="dialog['edit']"
      dialog-type="edit"
      :row="dialog['row']"
      @close="closeEdit"
      @complete="editComplete"
    />
  </div>
</template>

<style lang="scss" scoped></style>
