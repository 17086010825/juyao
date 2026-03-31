/**
 * 表格高度配置
 */
export default function useTableHeight() {
  const maxHeight = ref(0)

  /**
   * @desc 设置表格高度
   */
  const setMaxHeight = (height: number) => {
    maxHeight.value = height
  }

  return {
    maxHeight,
    setMaxHeight,
  }
}
