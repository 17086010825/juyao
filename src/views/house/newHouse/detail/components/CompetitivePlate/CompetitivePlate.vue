<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:15:28
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-18 09:11:10
 * @Description: 楼盘竞品盘
-->
<script setup lang="ts">
import { useInfoStore } from '../../store/useInfoStore'
import ChosePlateModalVue from './components/ChosePlateModal/index.vue'
import TableVue from './components/Table.vue'
import useTable from './hooks/useTable'
import { deleteCompetitivePlate } from '@/api/house/newHouse/detail/competitivePlate'
import { IconifyIconOffline } from '@/components/ReIcon'
import useMessage from '@/views/house/newHouse/hooks/useMessage'
import SetBrokerShowList from './components/SetBrokerShowList/index.vue'

const infoStore = useInfoStore()

const props = defineProps({
  id: { type: String, required: true },
  hideEditBtn: Boolean,
})

const data = reactive([
  {
    name: '123',
  },
  {
    name: 'qwe',
  },
])
const modal = reactive({
  visible: false,
  data: [],
})
const setModal = reactive({
  visible: false,
  data: {},
})
const { tableData, showType, get } = useTable(props.id)
const { messageBox } = useMessage()

const handleDelete = (row) => {
  messageBox('删除', () => deleteCompetitivePlate({ id: row.id, version: 0 }), 'warning').then(() => {
    get()
  })
}

/**
 * @description: 设置
 * @return {*}
 */
const handleSet = () => {
  setModal.visible = true
  setModal.data = {
    id: props.id,
    version: infoStore.houseInfo.version,
  }
}

get()
</script>

<template>
  <div style="position: relative">
    <el-tabs v-model="showType" type="card" style="margin-bottom: 12px" @tab-change="get">
      <el-tab-pane label="住房宝竞品盘" :name="0" />
      <el-tab-pane label="公司竞品盘" :name="1" />
    </el-tabs>
    <div v-if="!hideEditBtn" class="tools">
      <el-button v-if="showType === 1" type="primary" @click="modal.visible = true">添加楼盘</el-button>
      <el-button type="primary" @click="handleSet">
        <el-icon class="el-icon--left"><IconifyIconOffline icon="setting" /></el-icon>使用设置</el-button
      >
    </div>
    <TableVue :data="tableData" :hide-edit-btn="hideEditBtn" @handle-delete="handleDelete" />
    <ChosePlateModalVue
      :id="id"
      :visible="modal.visible"
      :data="data"
      :selected-data="tableData"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          get()
        }
      "
    />
    <SetBrokerShowList
      :visible="setModal.visible"
      title="您希望经纪人看到的是？"
      :data="setModal.data"
      @close="
        () => {
          setModal.visible = false
          infoStore.getHouseInfo()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped>
.tools {
  position: absolute;
  top: 0;
  right: 0;
}
</style>
