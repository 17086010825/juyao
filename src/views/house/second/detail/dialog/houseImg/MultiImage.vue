<!--
 * @Description: Do not edit
 * @Date: 2023-02-09 11:20:55
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 15:32:40
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\houseImg\MultiImage.vue
-->
<script lang="ts" setup>
import { queryVillageFloor } from '@/api/house/second/detail'
import moreFloor from '@/assets/moreFloor.png'
import Tax from '@/components/calculator/tax.vue'
const props = defineProps({
  imgList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  loansDialog: false,
  taxDialog: false,
  activeName: 'first',
})

watchEffect(() => {
  console.log('---------', props.imgList)
})

const onCancel = () => {
  state.visible = false
  emit('onCancel')
}
</script>
<template>
  <el-dialog v-model="state.visible" title="多层户型图" width="1200px" :before-close="onCancel">
    <div class="img-box">
      <ImageViewer :img-list="imgList" width="210" height="160">
        <template #rightTop="{ row }">
          <div class="feng">{{ row.floorNum }}层</div>
        </template>
        <template #footer="{ row }">
          <div class="img-footer">
            <div>{{ row.room }}室{{ row.hall }}厅{{ row.kitchen }}卫{{ row.bathroom }}厨{{ row.balcony }}阳台</div>
            <div>建面：{{ row.area }}㎡</div>
          </div>
        </template>
      </ImageViewer>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.room-box {
  display: flex;
}

.btn-box {
  text-align: right;
}

.img-footer {
  position: absolute;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  padding: 15px 10px;
  font-size: 10px;
  width: 100%;
  z-index: 99;
  display: flex;
  justify-content: space-between;
}

.feng {
  position: absolute;
  left: 0;
  top: 0;
  padding: 5px 20px;
  background: #eee;
  color: red;
}

.hiden {
  position: absolute;
  right: 0;
  top: 0;
  width: 70px;
  height: 50px;
}
</style>
