<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-04 16:56:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-17 08:28:37
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\OperateBarDialog\Collection.vue
 * @Description: 收藏
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { houseFavorite, houseSecondFavorites } from '@/api/house/second/operate'

const props = defineProps({
  id: String, //房源id
})
const emit = defineEmits(['onCancel', 'refresh'])
const ruleFormRef = ref()
const state = reactive({
  visible: true,
})

const options = ref([])

const onCancel = () => {
  emit('onCancel')
}
// 获取收藏列表
const getList = async () => {
  const res = await houseSecondFavorites(props.id)
  options.value = res.data || []
}
// 收藏
const collectionClick = (index) => {
  options.value[index].collectionFlag = !options.value[index].collectionFlag
  console.log('🚀 ~ file: Collection.vue:35 ~ collectionClick ~  options.value:', options.value)
}
const onSubmit = () => {
  const arr = []
  options.value.forEach((i) => {
    arr.push({ favoriteId: i.id, flag: i.collectionFlag ? 1 : 0 })
  })
  const obj = {
    id: props.id,
    favoriteList: arr,
  }

  houseFavorite(obj).then((res) => {
    ElMessage.success('收藏成功')
    emit('onCancel')
    emit('refresh')
  })
}

getList()
</script>
<template>
  <el-dialog v-model="state.visible" title="收藏" width="600px" :before-close="onCancel">
    <div class="content">
      <div v-for="(item, index) in options" :key="item.id" class="box">
        <div>
          {{ item.favoriteName }}
          <div v-if="item.text" class="upper-limit">收藏已达上限</div>
        </div>
        <div :class="['collection-box', item.collectionFlag ? 'have-collection' : '']" @click="collectionClick(index)">
          收藏
        </div>
      </div>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 提交 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.box {
  display: flex;
  justify-content: space-between;
  border-bottom: 1px dashed rgb(218 218 218);
  padding-bottom: 10px;
  margin-bottom: 10px;

  .upper-limit {
    font-size: 12px;
    color: red;
    margin-top: 5px;
  }

  .collection-box {
    padding: 4px 16px;
    border-radius: 8px;
    border: 1px solid #b7b7b7;
    height: 30px;
    cursor: pointer;
  }

  .have-collection {
    color: #fff;
    background: rgba(51, 112, 255, 1);
    border: 1px solid rgba(51, 112, 255, 1);
  }
}
</style>
