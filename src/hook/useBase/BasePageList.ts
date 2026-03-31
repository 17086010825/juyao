import { useRouter } from 'vue-router'
import type { Router } from 'vue-router'

export interface BasePageListOptions {
  getApi: (...args: any[]) => Promise<any>
  detApi?: (...args: any[]) => Promise<any>
}

/**
 * @desc 列表基础类
 */
export default class BasePageList {
  // 路由实例
  router: Router
  // 数据列表
  tableData = reactive([] as any[])
  // 数据总数量
  total = ref(0)
  // 查询条件
  listQuery = reactive({} as any)

  /**
   * @desc 获取列表数据
   * @param api 列表接口
   */
  getList = async () => {
    const res = await this.options.getApi(this.listQuery)
    if (res.code === 200) {
      this.tableData.splice(0, this.tableData.length, ...(res.data.records || []))
      this.total.value = res.data.total || 0
    }
  }

  /**
   * @desc 页码变化
   * @param current
   */
  pageChange = (current: number) => {
    this.listQuery.current = current
    this.getList()
  }

  /**
   * @desc 调整每页展示数量
   * @param size
   */
  sizeChange = (size: number) => {
    this.listQuery.size = size
    this.getList()
  }

  /**
   * @desc 查询 (默认会将current当前页码重置为1)
   */
  onSearch = () => {
    this.listQuery.current = 1
    this.getList()
  }

  /**
   * @desc 重置查询条件
   */
  onReset = () => {
    Object.assign(
      this.listQuery,
      Object.keys(this.listQuery).map((e) => ({ [e]: undefined })),
      this.initListQuery
    )
  }

  /**
   * @desc BasePageList构造方法
   * @param listQuery 查询条件
   * @param options {BasePageListOptions} 配置项
   */
  constructor(private readonly initListQuery, private readonly options: BasePageListOptions) {
    this.router = useRouter()
    this.onReset()
  }
}
