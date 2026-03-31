<!--
 * @Author: bowen
 * @Date: 2022-12-12 09:13:03
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 16:29:14
 * @Description: 区域
-->
<script setup lang="ts">
import { getRegionList } from '@/api/common'
import { useMapStore } from '@/views/house/newHouse/list/store/useMapStore'
const mapStore = useMapStore()

defineProps({
  enums: {
    type: Object as PropType<any>,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close'])
const regionList = ref([])
const state = reactive({
  codes: [],
})

const options = [
  {
    value: 'guide',
    label: 'Guide',
    children: [
      {
        value: 'disciplines',
        label: 'Disciplines',
        children: [
          {
            value: 'consistency',
            label: 'Consistency',
          },
          {
            value: 'feedback',
            label: 'Feedback',
          },
          {
            value: 'efficiency',
            label: 'Efficiency',
          },
          {
            value: 'controllability',
            label: 'Controllability',
          },
        ],
      },
      {
        value: 'navigation',
        label: 'Navigation',
        children: [
          {
            value: 'side nav',
            label: 'Side Navigation',
          },
          {
            value: 'top nav',
            label: 'Top Navigation',
          },
        ],
      },
    ],
  },
  {
    value: 'component',
    label: 'Component',
    children: [
      {
        value: 'basic',
        label: 'Basic',
        children: [
          {
            value: 'layout',
            label: 'Layout',
          },
          {
            value: 'color',
            label: 'Color',
          },
          {
            value: 'typography',
            label: 'Typography',
          },
          {
            value: 'icon',
            label: 'Icon',
          },
          {
            value: 'button',
            label: 'Button',
          },
        ],
      },
      {
        value: 'form',
        label: 'Form',
        children: [
          {
            value: 'radio',
            label: 'Radio',
          },
          {
            value: 'checkbox',
            label: 'Checkbox',
          },
          {
            value: 'input',
            label: 'Input',
          },
          {
            value: 'input-number',
            label: 'InputNumber',
          },
          {
            value: 'select',
            label: 'Select',
          },
          {
            value: 'cascader',
            label: 'Cascader',
          },
          {
            value: 'switch',
            label: 'Switch',
          },
          {
            value: 'slider',
            label: 'Slider',
          },
          {
            value: 'time-picker',
            label: 'TimePicker',
          },
          {
            value: 'date-picker',
            label: 'DatePicker',
          },
          {
            value: 'datetime-picker',
            label: 'DateTimePicker',
          },
          {
            value: 'upload',
            label: 'Upload',
          },
          {
            value: 'rate',
            label: 'Rate',
          },
          {
            value: 'form',
            label: 'Form',
          },
        ],
      },
      {
        value: 'data',
        label: 'Data',
        children: [
          {
            value: 'table',
            label: 'Table',
          },
          {
            value: 'tag',
            label: 'Tag',
          },
          {
            value: 'progress',
            label: 'Progress',
          },
          {
            value: 'tree',
            label: 'Tree',
          },
          {
            value: 'pagination',
            label: 'Pagination',
          },
          {
            value: 'badge',
            label: 'Badge',
          },
        ],
      },
      {
        value: 'notice',
        label: 'Notice',
        children: [
          {
            value: 'alert',
            label: 'Alert',
          },
          {
            value: 'loading',
            label: 'Loading',
          },
          {
            value: 'message',
            label: 'Message',
          },
          {
            value: 'message-box',
            label: 'MessageBox',
          },
          {
            value: 'notification',
            label: 'Notification',
          },
        ],
      },
      {
        value: 'navigation',
        label: 'Navigation',
        children: [
          {
            value: 'menu',
            label: 'Menu',
          },
          {
            value: 'tabs',
            label: 'Tabs',
          },
          {
            value: 'breadcrumb',
            label: 'Breadcrumb',
          },
          {
            value: 'dropdown',
            label: 'Dropdown',
          },
          {
            value: 'steps',
            label: 'Steps',
          },
        ],
      },
      {
        value: 'others',
        label: 'Others',
        children: [
          {
            value: 'dialog',
            label: 'Dialog',
          },
          {
            value: 'tooltip',
            label: 'Tooltip',
          },
          {
            value: 'popover',
            label: 'Popover',
          },
          {
            value: 'card',
            label: 'Card',
          },
          {
            value: 'carousel',
            label: 'Carousel',
          },
          {
            value: 'collapse',
            label: 'Collapse',
          },
        ],
      },
    ],
  },
  {
    value: 'resource',
    label: 'Resource',
    children: [
      {
        value: 'axure',
        label: 'Axure Components',
      },
      {
        value: 'sketch',
        label: 'Sketch Templates',
      },
      {
        value: 'docs',
        label: 'Design Documentation',
      },
    ],
  },
]

// const handleClick = (code) => {
//   console.log('🚀 ~ file: RegionOption.vue:297 ~ handleClick ~ code', code)
// }

const handleClose = () => {
  emits('close')
}

const handleSubmit = () => {
  console.log(state.codes)
  if (state.codes.length === 2) {
    mapStore.params.regionCodes = [state.codes[0]]
    mapStore.params.areaCodes = [state.codes[1]]
  } else if (state.codes.length === 1) {
    mapStore.params.regionCodes = [state.codes[0]]
  }
  mapStore.search()
  emits('close')
}

getRegionList().then((res) => {
  console.log(res)
  regionList.value = res.data
})
</script>
<template>
  <div class="filter">
    <el-cascader-panel v-model="state.codes" :options="regionList" :props="{ value: 'code', label: 'name' }" />
    <div class="interval-footer">
      <el-button type="primary" @click="handleClose">取消</el-button>
      <el-button type="default" @click="handleSubmit">确定</el-button>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.filter {
  position: absolute;
  left: 0;
  top: 70px;
  background: #fff;
  min-width: 360px;
  padding: 10px;
  box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);

  .interval-footer {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    margin-top: 12px;
  }
}
</style>
