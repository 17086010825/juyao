<!--
 * @Description: Do not edit
 * @Date: 2023-03-02 08:18:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-07 09:31:13
 * @FilePath: \juyao-business\src\views\house\second\collection\dialog\Manage.vue
-->
<!--
 * @Description:管理收藏夹
 * @Date: 2023-02-14 15:14:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-14 17:15:06
 * @FilePath: \juyao-platform\src\views\house\second\collection\dialog\manage.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import AddEditDialog from '@/views/house/second/collection/dialog/AddEdit.vue'
import { favoriteTab, houseSecondFavorites } from '@/api/house/otherApi'
const emit = defineEmits(['onCancel', 'refresh'])
const state = reactive({
  visible: true,
  dialog: false,
  dialogInfo: {},
})
const list = ref([
  { name: '喜欢', id: 1 },
  { name: '特别', id: 2 },
])
// 获取收藏列表
const getList = async () => {
  const res = await favoriteTab()
  list.value = res.data || []
}
// 删除
const deleteClick = (row) => {
  ElMessageBox.confirm('删除收藏夹，其中收藏的房源将自动取消收藏', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    houseSecondFavorites(row.id, row.version).then(() => {
      ElMessage.success('删除成功')
      getList()
    })
  })
}
// 新增修改
const addEditCick = (type, row) => {
  state.dialog = true
  state.dialogInfo = row
}

const onCancel = () => {
  emit('onCancel')
  emit('refresh')
}

getList()
</script>
<template>
  <div>
    <el-dialog
      v-model="state.visible"
      title="收藏"
      width="400px"
      :before-close="onCancel"
    >
      <div class="list">
        <div v-for="item in list" :key="item.id" class="list-box">
          <span>{{ item.favoriteName }}</span>
          <div v-if="item.favoriteName !== '默认收藏'">
            <el-button link type="primary" @click="addEditCick('edit', item)"
              >编辑</el-button
            >
            <el-button link type="danger" @click="deleteClick(item)"
              >删除</el-button
            >
          </div>
        </div>
      </div>
      <template #footer>
        <div
          v-if="list.length < 4"
          class="bottom-btn"
          @click="addEditCick('add', {})"
        >
          创建文件夹
        </div>
      </template>
    </el-dialog>
    <AddEditDialog
      v-if="state.dialog"
      :info="state.dialogInfo"
      @on-cancel="state.dialog = false"
      @refresh="getList"
    />
  </div>
</template>
<style lang="scss" scoped>
.bottom-btn {
  width: 261px;
  padding: 10px 0;
  text-align: center;
  color: #fff;
  background: rgba(51, 112, 255, 1);
  margin-left: 60px;
  cursor: pointer;
}

.list-box {
  padding: 10px 0;
  border-bottom: 1px solid rgba(228, 231, 236, 1);
  display: flex;
  justify-content: space-between;
}
</style>
