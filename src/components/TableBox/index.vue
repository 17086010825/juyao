<!--
 * @Description: TableBox
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-07-19 13:47:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:18:41
-->
<script setup lang="ts">
import { getCurrentInstance, onMounted, ref } from 'vue'
import AllBtnVue from '../ExportBtn/AllBtn.vue'
import SingleBtnVue from '../ExportBtn/SingleBtn.vue'
import { useRenderIcon } from '@/components/ReIcon/src/hooks'

const props = defineProps({
  hasFooter: {
    type: Boolean,
    default: true,
  },
  // 是否有分页
  pagination: {
    type: Boolean,
    default: true,
  },
  // 当前页
  current: {
    type: Number,
    default: 1,
  },
  // 当前页展示记录数
  size: {
    type: Number,
    default: 20,
  },
  // 总记录数
  total: {
    type: Number,
    default: 0,
  },
  // 是否展示操作栏
  showToolbar: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  showExport: {
    type: Boolean,
    default: false,
  },
  showExportAll: {
    type: Boolean,
    default: false,
  },
  // 是否展示自定义列
  showSetting: {
    type: Boolean,
    default: true,
  },
  // 列表配置项图标展示位置 right：表格右侧, bottom:展示在表格上
  showSettingPosition: {
    type: String,
    default: 'bottom',
  },
  // 列表配置项枚举
  columnsType: {
    type: String,
    default: null,
  },
  // 列表配置项
  columns: {
    type: Array as PropType<TableColumnsType[]>,
    default: () => [],
  },
  // 当前页导出属性
  singleBtnProp: {
    type: Object,
    default() {
      return {}
    },
  },
  // 导出全部属性
  allBtnProp: {
    type: Object,
    default() {
      return {}
    },
  },
  // content padding样式
  contentPadding: {
    type: String,
    default: '0',
  },
})

const emit = defineEmits([
  'ready',
  'currentChange',
  'sizeChange',
  'handleRefresh',
  'columnsChange',
  'refreshColumn',
])

const currentPage = ref(props.current)
const tableContentHeight = ref(0)

// 列表配置项相关配置
const popoverVisible = ref(false)
const isIndeterminate = ref(true)
const columnsState = reactive({
  columnList: props.columns,
})

// 勾选全部
const handleCheckAll = (val: boolean) => {
  columnsState.columnList = columnsState.columnList.map((v) => ({
    ...v,
    flagShow: val ? 1 : v.flagRequired === 1 ? 1 : 0,
  }))
  isIndeterminate.value = false
}

const handleSaveColumns = () => {
  popoverVisible.value = false
  emit('columnsChange', columnsState.columnList)
}

const handleCloseColumns = () => {
  popoverVisible.value = false
  columnsState.columnList = props.columns
  emit('refreshColumn')
}

const handleColumnsCheckBoxChange = (value: boolean, index: number) => {
  console.log(index, value)
  columnsState.columnList[index].flagShow = value ? 1 : 0
  if (
    columnsState.columnList.filter((v) => v.flagShow === 1).length ===
    columnsState.columnList.length
  ) {
    isIndeterminate.value = true
  }
}

const handleColumnsInputChange = (value: number, index: number) => {
  columnsState.columnList[index].width = +value
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 38 + 48 + 48 + 16 // 38(.vertical-header-right) 48(.scroll-container) 20(padding微调)
  const contentHeight = clientHeight - navBarHeight
  const { proxy } = getCurrentInstance()
  const refs: any = proxy.$refs
  const tableHeaderHeight = refs.tableHeader.clientHeight
  const tableToolbarHeight = refs.tableToolbar?.clientHeight ?? 0
  const tableFooterHeight = refs.tableFooter.clientHeight
  tableContentHeight.value =
    contentHeight - tableHeaderHeight - tableToolbarHeight - tableFooterHeight
  emit('ready', tableContentHeight)
})

watchEffect(() => {
  if (props.current) {
    currentPage.value = props.current
  }
})
</script>

<template>
  <div class="table-box">
    <!-- 筛选条件 -->
    <div ref="tableHeader" class="table-header">
      <slot name="header" />
    </div>

    <!-- 内容-->
    <div
      ref="tableContent"
      class="content"
      :style="{ padding: props.contentPadding }"
    >
      <div ref="tableToolbar" v-if="showToolbar" class="table-toolbar">
        <div class="toolbar-left">
          <slot name="toolbarLeft" />
        </div>
        <div class="toolbar-right">
          <slot name="toolbarRight" />
          <AllBtnVue
            v-if="showExportAll"
            button-type="default"
            :file-name="allBtnProp.fileName"
            :type="allBtnProp.type"
            :search="allBtnProp.search"
            >导出全部</AllBtnVue
          >
          <SingleBtnVue
            v-if="showExport"
            button-type="default"
            :table-name="singleBtnProp.tableName"
            :len="singleBtnProp.len"
          />
        </div>
      </div>
      <!-- 自定义列 -->
      <div
        v-if="showSetting"
        class="toolbar-setting"
        :class="showSettingPosition === 'bottom' ? 'absolute-icon' : ''"
        :style="{ top: props.showToolbar ? '42px' : '0px' }"
      >
        <el-popover
          :visible="popoverVisible"
          placement="bottom"
          :width="300"
          trigger="click"
          content="点我配置列选项"
          style="width: 700px"
          popper-class="column-popover"
        >
          <template #reference>
            <IconifyIconOffline
              icon="setting"
              class="setting icon"
              @click="popoverVisible = !popoverVisible"
            />
          </template>
          <div
            :style="{
              display: 'flex',
              'align-items': 'center',
              'justify-content': 'space-between',
              borderBottom: '1px solid rgba(0,0,0,.06)',
            }"
            class="column-toolbar"
          >
            <el-checkbox
              :indeterminate="isIndeterminate"
              @change="handleCheckAll"
              >列展示</el-checkbox
            >
            <div>
              <el-button type="primary" link @click="handleCloseColumns"
                >取消</el-button
              >
              <el-button type="primary" link @click="handleSaveColumns"
                >保存</el-button
              >
            </div>
          </div>
          <el-scrollbar height="400px" wrap-class="column-scrollbar">
            <div
              v-for="(item, index) in columnsState.columnList"
              :key="item.fieldName"
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <template v-if="item.fieldValue !== '合并单元格'">
                <el-checkbox
                  :model-value="item.flagShow === 1"
                  :label="item.fieldValue"
                  :disabled="item.flagRequired === 1"
                  @change="handleColumnsCheckBoxChange($event, index)"
                  >{{ item?.fieldValue }}</el-checkbox
                >
                <el-input-number
                  v-model="item.width"
                  :step="10"
                  :min="100"
                  :max="500"
                  size="small"
                  @change="handleColumnsInputChange($event, index)"
                />
              </template>
            </div>
          </el-scrollbar>
        </el-popover>
      </div>

      <div id="xls-table" v-loading="loading">
        <slot :max-height="tableContentHeight" />
      </div>
    </div>
    <!-- 分页 -->
    <div v-show="hasFooter" ref="tableFooter" class="table-footer">
      <slot name="footer" />
      <template v-if="pagination">
        <el-pagination
          v-model:currentPage="currentPage"
          class="pagination"
          layout="total, sizes, prev, pager, next, jumper"
          :page-sizes="[10, 20, 50, 100, 200]"
          :background="true"
          :page-size="props.size"
          :total="props.total"
          @size-change="emit('sizeChange', $event)"
          @current-change="emit('currentChange', $event)"
        />
      </template>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table-box {
  padding-top: 0;

  .table-header {
    background: var(--el-bg-color);
  }

  .content {
    position: relative;
    background: var(--el-bg-color);

    .table-toolbar {
      display: flex;
      justify-content: space-between;
      padding: 5px 0;

      .toolbar-left {
        display: flex;
        padding-left: 12px;
      }

      .toolbar-right {
        display: flex;
        padding-right: 12px;
      }
    }

    .toolbar-setting {
      display: flex;
      align-items: center;
      margin-left: 16px;

      .icon {
        width: 20px;
        height: 20px;
        cursor: pointer;
      }

      .refresh {
        width: 20px;
        height: 20px;
        cursor: pointer;
      }

      .setting {
      }
    }

    .absolute-icon {
      position: absolute;
      z-index: 9;
      right: 0px;
      background: #79a0b3;
      height: 40px;
      width: 30px;
      display: flex;
      justify-content: center;
      border-radius: 4px;
    }
  }

  .table-footer {
    padding: 6px 24px;
    background: var(--el-bg-color);
  }

  .pagination {
    display: flex;
    justify-content: flex-end;
    background: var(--el-bg-color);
  }
}

:deep(.el-input-group__append, .el-input-group__prepend) {
  padding: 0 6px;
}
</style>
