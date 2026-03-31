import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
type InputType =
  | 'input'
  | 'select'
  | 'peopleSearch'
  | 'deptSearch'
  | 'radio'
  | 'date'
  | 'datetime'
  | 'datetimerange'
  | 'daterange'

interface InputConfig {
  type?: InputType // 组件类型
  placeholder?: string // 默认提示 优先级高于attrs只支持最外层的元素
  formData?: any // 表单对象
  idKey?: string // 绑定的数据key
  options?: { code: number; label: string }[] // 枚举
  attrs?: any // 组件属性
  isCompose?: boolean // 是否是组合组件
  keyOptions?: any[] // 组合组件中键的枚举
  chooseKey?: string // 组合组件中键的值
  // chooseFormData?: any 组合组件中键所在的表单 已废弃 合并到formData中
  [srcProps: string]: any // 其他属性（原生props属性）
}
// 文本输入
function inputHandle(props: InputConfig, { slots }) {
  if (props.isCompose) {
    return inputComposeHandle(props, { slots })
  }
  const { formData, idKey, attrs } = props
  const { [idKey]: id } = toRefs(formData)
  return (
    <el-input
      v-slots={slots}
      {...attrs}
      model-value={unref(id)}
      onUpdate:modelValue={(data) => id && (id.value = data)}
    ></el-input>
  )
}
function inputComposeHandle(props: InputConfig, { slots }) {
  const { chooseKey, keyOptions, formData } = props
  const $select = selectHandle({
    formData,
    idKey: chooseKey,
    options: keyOptions,
  })
  const $input = inputHandle(
    { ...props, idKey: formData[chooseKey], isCompose: false },
    { slots },
  )
  watch(
    () => formData[chooseKey],
    () => {
      keyOptions.forEach((e) => {
        formData[e.code] = ''
      })
    },
  )
  return (
    <div class="flex w-full">
      <div class="flex-grow-0">{$select}</div>
      <div class="w-full">{$input}</div>
    </div>
  )
}
// 单选
function radioHandle(props: InputConfig) {
  const { formData, idKey, options } = props
  const { [idKey]: id } = toRefs(formData)
  return (
    <el-radio-group
      model-value={unref(id)}
      onUpdate:modelValue={(data) => (id.value = data)}
    >
      {options.map((item) => (
        <el-radio label={item.code}>{item.label}</el-radio>
      ))}
    </el-radio-group>
  )
}
// 下拉选择
function selectHandle(props: InputConfig) {
  const { formData, idKey, options } = props
  const { [idKey]: id } = toRefs(formData)
  return (
    <el-select
      {...props}
      class="w-full"
      model-value={id?.value}
      onUpdate:modelValue={(data) => (id ? (id.value = data) : '')}
    >
      {options.map((item) => (
        <el-option label={item.label} value={item.code}></el-option>
      ))}
    </el-select>
  )
}
// 选人
function peopleSearchHandle(props: InputConfig) {
  if (props.isCompose) {
    return peopleSearchComposeHandle(props)
  }
  const { formData, idKey, attrs } = props
  const { [idKey]: id, [idKey + 'List']: idList } = toRefs(formData)
  watch(
    idList,
    () => {
      id.value = unref(idList)[unref(idList).length - 1]
    },
    {
      deep: true,
    },
  )

  return (
    <PeopleSearch
      class="w-full"
      {...attrs}
      model-value={unref(idList)}
      onUpdate:modelValue={(data) => idList && (idList.value = data)}
    />
  )
}
// 下拉+选人
function peopleSearchComposeHandle(props: InputConfig) {
  const { chooseKey, keyOptions, formData } = props
  const $select = selectHandle({
    formData,
    idKey: chooseKey,
    options: keyOptions,
  })
  const $peopleSearch = peopleSearchHandle({
    ...props,
    idKey: formData[chooseKey],
    type: 'peopleSearch',
    isCompose: false,
  })
  watch(
    () => formData[chooseKey],
    () => {
      keyOptions.forEach((e) => {
        formData[e.code] = ''
        formData[e.code + 'List'] = []
      })
    },
  )
  return (
    <div class="flex w-full">
      <div class="flex-grow-0">{$select}</div>
      <div class="w-full">{$peopleSearch}</div>
    </div>
  )
}
// 选部门
function deptSearchHandle(props: InputConfig) {
  if (props.isCompose) {
    return deptSearchComposeHandle(props)
  }
  const { formData, idKey, attrs } = props
  const { [idKey]: id, [idKey + 'List']: idList } = toRefs(formData)
  watch(
    idList,
    () => {
      id.value = unref(idList)[unref(idList).length - 1]
    },
    {
      deep: true,
    },
  )

  return (
    <DeptSearch
      class="w-full"
      {...attrs}
      model-value={unref(idList)}
      onUpdate:modelValue={(data) => idList && (idList.value = data)}
    />
  )
}
// 下拉+选部门
function deptSearchComposeHandle(props: InputConfig) {
  const { chooseKey, keyOptions, formData } = props
  const $select = selectHandle({
    formData,
    idKey: chooseKey,
    options: keyOptions,
  })
  const $deptSearch = deptSearchHandle({
    ...props,
    idKey: formData[chooseKey],
    type: 'deptSearch',
    isCompose: false,
  })
  watch(
    () => formData[chooseKey],
    () => {
      keyOptions.forEach((e) => {
        formData[e.code] = ''
        formData[e.code + 'List'] = []
      })
    },
  )
  return (
    <div class="flex w-full">
      <div class="flex-grow-0">{$select}</div>
      <div class="w-full">{$deptSearch}</div>
    </div>
  )
}
// 日期
function dateHandle(props: InputConfig) {
  if (props.isCompose) {
    return dateComposeHandle(props)
  }
  const { type, formData, idKey, attrs } = props
  const { [idKey]: id } = toRefs(formData)
  return (
    <el-date-picker
      {...attrs}
      type={type}
      model-value={unref(id)}
      onUpdate:modelValue={(data) => (id.value = data)}
    ></el-date-picker>
  )
}
// 下拉日期选择
function dateComposeHandle(props: InputConfig) {
  const { chooseKey, keyOptions, formData } = props
  const $select = selectHandle({
    formData,
    idKey: chooseKey,
    options: keyOptions,
  })
  const $date = dateHandle({
    ...props,
    idKey: formData[chooseKey],
    isCompose: false,
  })
  watch(
    () => formData[chooseKey],
    () => {
      keyOptions.forEach((e) => {
        formData[e.code] = ''
      })
    },
  )
  return (
    <div class="flex w-full">
      <div class="flex-grow-0">{$select}</div>
      <div class="w-full">{$date}</div>
    </div>
  )
}
/**
 * @description formData里的属性必须声明 否则有可能报错
 * eg: formData = reactive({
 *    userIdList: [], // 这个必须声明
 *    userId:"",  // 这个必须声明
 * })
 * @param props
 * @param context
 * @returns
 */
export default function (props: InputConfig, context) {
  // 初始化参数
  props.options = props.options ?? [
    { code: 0, label: '否' },
    { code: 1, label: '是' },
  ]
  props.attrs = props.attrs ?? {}
  props.attrs.placeholder = props.placeholder ?? props.attrs.placeholder
  if (!props.type || props.type === 'input') {
    props.attrs.placeholder = props.attrs.placeholder ?? '请输入'
    return inputHandle(props, context)
  } else if (props.type === 'peopleSearch') {
    return peopleSearchHandle(props)
  } else if (props.type === 'radio') {
    return radioHandle(props)
  } else if (props.type === 'deptSearch') {
    return deptSearchHandle(props)
  } else if (props.type === 'select') {
    return selectHandle(props)
  } else if (props.type.startsWith('date')) {
    // 默认值
    if (props.type === 'date') {
      props.attrs.placeholder = props.attrs.placeholder ?? '请选择'
      props.attrs['format'] = 'YYYY-MM-DD'
      props.attrs['value-format'] = 'YYYY-MM-DD'
    }
    if (props.type === 'daterange') {
      props.attrs['start-placeholder'] =
        props.attrs['start-placeholder'] ?? '请选择开始日期'
      props.attrs['end-placeholder'] =
        props.attrs['end-placeholder'] ?? '请选择结束日期'
      props.attrs['format'] = 'YYYY-MM-DD'
      props.attrs['value-format'] = 'YYYY-MM-DD'
    }
    if (props.type === 'datetime') {
      props.attrs.placeholder = props.attrs.placeholder ?? '请选择'
      props.attrs['format'] = 'YYYY-MM-DD HH:mm:ss'
      props.attrs['value-format'] = 'YYYY-MM-DD HH:mm:ss'
    }
    if (props.type === 'datetimerange') {
      props.attrs['start-placeholder'] =
        props.attrs['start-placeholder'] ?? '请选择开始日期'
      props.attrs['end-placeholder'] =
        props.attrs['end-placeholder'] ?? '请选择结束日期'
      props.attrs['format'] = 'YYYY-MM-DD HH:mm:ss'
      props.attrs['value-format'] = 'YYYY-MM-DD HH:mm:ss'
    }
    return dateHandle(props)
  }
  return ''
}
