export declare namespace Supplier {
  export interface ISearch {
    supplierCode: string
    supplierName: string
  }

  export interface IUseList<T = unknown> {
    search: ISearch
    tableData: T[]
  }

  export type DialogType = 'see' | 'edit' | 'add'

  export interface IUseDialog<T = unknown> {
    dialogData: T
    dialogType: DialogType
    supplierDialog: boolean
  }
}
