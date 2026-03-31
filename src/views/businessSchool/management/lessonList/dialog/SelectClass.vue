<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-09 09:14:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 14:15:02
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\dialog\SelectClass.vue
 * @Description: 选择课程
-->
<script lang="ts" setup>
import { selectStore } from '../store/selectClass'
import * as api from '@/api/businessSchool'
import { classAddStore } from '../store/classAdd'
import { useLoadingStore } from '@/store/modules/loading'
const {
  selectState,
  cancel1,
  handleSelectionChange,
  previewVideo,
  onCancel,
  chapterSubmit,
  handleSelectAll
} = selectStore()

const { handleLoading } = useLoadingStore()
const tableRef = ref(null)
const store = classAddStore()


const setSelected = (arr, arr1) => {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr1.length; j++) {
      if (arr1[j].id === arr[i].id) {
        selectState.selectClassList.push(arr[i])
        nextTick(() => {
          tableRef.value.toggleRowSelection(arr[i], true)
        })
      }
    }
  }
}

// 搜索
const onSearch = () => {
  const dataScoure = []
  if (selectState.form.videoName) {
    selectState.oldData.forEach((item) => {
      if (item.videoName.includes(selectState.form.videoName)) {
        dataScoure.push(item)
      }
    })
    selectState.tableData = dataScoure
    setSelected(selectState.tableData, store.classAddState.form.detailVOList)
  } else {
    selectState.tableData = selectState.oldData
    setSelected(selectState.tableData, store.classAddState.form.detailVOList)
  }
}

// 初始化
const getList = () => {
  handleLoading(api.courseManagementVideos(), selectState, 'tableLoading').then((res) => {
    if (res.code === 200) {
      selectState.tableData = res.data
      selectState.oldData = res.data
      selectState.chilidList = store.classAddState.form.detailVOList
      setSelected(selectState.tableData, store.classAddState.form.detailVOList)

    }
  })
}

onMounted(() => {
  getList()
})
</script>
<template>
  <el-dialog :model-value="true" title="章节选课" height="800px" destroy-on-close :before-close="cancel1"
    :modal-append-to-body="true">
    <div class="select-class-dialog">
      <div class="select-class">
        <el-input v-model="selectState.form.videoName" clearable placeholder="视频名称" />
        <el-button type="primary" @click="onSearch">搜索</el-button>
      </div>
      <!-- 表格区域 -->
      <TableBox :pagination="false" :show-setting="false">
        <template #default>
          <el-table ref="tableRef" v-loading="selectState.tableLoading" :data="selectState.tableData" width="100%"
            max-height="400" @select="handleSelectionChange" @select-all="handleSelectAll">
            <el-table-column type="selection" width="36" />
            <el-table-column label="视频名称" min-width="120" prop="videoName" />
            <el-table-column label="视频时长" min-width="120" prop="videoDurationName" />
            <el-table-column label="上传时间 " min-width="120" prop="updateTime" />
            <el-table-column label="操作" width="150" align="right" fixed="right">
              <template #default="{ row }">
                <div class="btn-text-box">
                  <el-link type="primary" @click="previewVideo(row)">预览</el-link>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </template>
      </TableBox>

      <!-- 预览视频 -->
      <el-dialog v-model="selectState.lookVideo" append-to-body title="视频预览" :before-close="onCancel">
        <video controls autoplay width="400" height="340" style="margin-top: 20px" :src="selectState.localUrl" />
        <template #footer>
          <el-button @click="onCancel">关闭</el-button>
        </template>
      </el-dialog>
    </div>
    <template #footer>
      <el-button @click="cancel1">取 消</el-button>
      <el-button type="primary" @click="chapterSubmit">确 定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.select-class-dialog {
  height: 100%;
}

:deep(.select-class) {
  display: flex;
  margin-bottom: 20px;
}

:deep(.select-class .el-input) {
  width: 30%;
  margin-right: 15px;
}

:deep(.select-class-box .table-box .footer) {
  display: none;
}

:deep(.el-dialog__footer) {
  padding-right: 20px !important;
}
</style>
