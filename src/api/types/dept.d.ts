/*
 * @Description: 部门管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-19 09:57:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:11:56
 */
export declare namespace DeptType {
  /**
   * 新增一级部门
   * @interface addDept
   */
  interface addDept {
    AAAAA?: string
    BBBBB?: string
  }

  /**
   * 新增下级部门
   * @interface addChildDept
   */
  interface addChildDept {
    AAAAA?: string
    BBBBB?: string
  }

  /**
   * 编辑部门信息
   * @interface editDept
   */
  interface editDept {
    id: number
    AAAAA?: string
    BBBBB?: string
  }

  /**
   * 闭店
   * @interface closeStore
   */
  interface closeStore {
    id: number
    AAAAA: string
  }

  /**
   * 复开
   * @interface closeStore
   */
  interface restartStore {
    id: number
    AAAAA: string
  }

  /**
   * 编辑精耕小区
   * @interface deptVillage
   */
  interface deptVillage {
    id: number
    villageList: []
  }
}
