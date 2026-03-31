import { defineStore } from 'pinia'
import { ElMessageBox, ElMessage } from 'element-plus'
import { favoritePage } from "@/api/house/rent/detail"
import { houseFavorite } from "@/api/house/rent/operate"

export const useCollectionStore = defineStore('collectionRent', () => {
  const defaultData = () => {
    return {
      expectAreaCodes: [],
      villageName: '',
      codeDeal: '',
      relatedPeople: {
        id: '',
        type: ''
      },
      houseStateTypes: [],
      regionCodes: [],
      areaCodes: [],
      villageCodes: []
    }
  }
  const collState = reactive({
    listQuery: defaultData(),
    tableData: [],
    total: 0,
    loading: false
  })
  const page = reactive({
    size: 20,
    current: 1
  })

  const getList = async () => {
    const res: any = await favoritePage({ ...page, ...collState.listQuery })
    collState.tableData = res.data
    collState.total = res.total
  }

  // 查询
  const onSearch = () => {
    page.current = 1
    getList()
  }

  // 清除
  const onReset = () => {
    collState.listQuery = defaultData()
    getList()
  }

  // 取消收藏
  const cancelCollection = (row) => {
    ElMessageBox.confirm('是否确认取消收藏?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        houseFavorite(row.id).then(() => {
          ElMessage.success('取消收藏成功')
          getList()
        })
      })
  }

  // 分页
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
    getList()
  }

  // 监听区域选择
  watch(() => collState.listQuery.expectAreaCodes,
    (nVal) => {
      collState.listQuery.regionCodes = []
      collState.listQuery.areaCodes = []
      collState.listQuery.villageCodes = []
      nVal.forEach(i => {
        collState.listQuery.regionCodes.push(i[0])
        collState.listQuery.areaCodes.push(i[1])
        collState.listQuery.villageCodes.push(i[2])
      })


    })
  return {
    collState,
    page,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    getList,
    cancelCollection
  }
})