<!--
 * @Description: 级联搜索面板
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-27 12:57:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-14 15:23:13
-->
<template>
  <!-- trigger="click" -->
  <el-popover ref="popover" placement="bottom-start" trigger="click" width="400" :offset="70">
    <!-- 级联信息框 -->
    <div class="content">
      <el-input v-model="searchVal" placeholder="模糊搜索物料信息" />
      <el-cascader-panel
        v-model="cascaderModel"
        :options="cascaderOptions"
        :props="{ multiple: true }"
        clearable
        filterable
      />
      <div class="confirm-btn-box">
        <el-button size="default" @click="onCancel">取 消</el-button>
        <el-button type="primary" size="default" @click="onConfirm">确 定</el-button>
      </div>
    </div>

    <!-- 搜索信息框 -->
    <template #reference>
      <div class="popover-box">
        <div class="search-bar">
          <label>{{ label }}：</label>
          <el-input class="input-search" placeholder="点击选择物料" style="width: 400px" />
        </div>
      </div>
    </template>
  </el-popover>
</template>

<script setup lang="ts">
const props = defineProps({
  label: {
    type: String,
    default: '物料名称',
  },
  selectWidth: {
    type: [String, Number],
    default: 100,
  },
  cascaderList: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['checked'])

const popover = ref()

const data = reactive({
  visible: false,
  searchVal: '',
  cascaderModel: [],
})
const { visible, searchVal, cascaderModel } = toRefs(data)

const cascaderOptions = computed(() => {
  const search = data.searchVal || ''
  return search ? props.cascaderList.filter((v) => v.label.includes(search)) : props.cascaderList
})

function onConfirm() {
  popover.value.hide()
  emit('checked', data.cascaderModel)
}

function onCancel() {
  console.log(toRaw(popover))
  data.searchVal = ''
  data.cascaderModel = []
  popover.value.hide()
}
</script>

<style lang="scss" scoped>
.content {
  .confirm-btn-box {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    margin-top: 10px;
  }
}
.popover-box {
  .search-bar {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-top: 10px;
    .label {
      min-width: 66px;
    }
    .input-search {
      width: 297px;
    }
  }
}
</style>
