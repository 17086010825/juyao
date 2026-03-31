/*
 * @Description: 二手房源-新增房源默认字段
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-13 11:13:24
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-17 11:08:31
 */
import type { TabsPaneContext } from 'element-plus'
import type * as SecondHouseType from '@/views/house/second/list/types'
import * as api from '@/api/house/second/list'

const useDefaultFormFields = () => {
  // 公寓(住宅公寓别墅不允许手动添加小区)
  const defaultApartmentForm = () => {
    return {
      id: null,
      // 用途 3:公寓
      purpose: null,
      // 公盘or私盘 1:私盘 2:公盘
      ifPublic: null,
      // 业主姓名
      contactName: null,
      // 性别
      contactSex: 2,
      // 联系方式
      contacts: [] as SecondHouseType.ContactsType[],
      // 区域
      area: [],
      // 小区编码
      codeVillage: null,
      nameVillage: null,
      // 商圈编码
      codeArea: null,
      areaName: null,
      // 行政区编码
      codeRegion: null,
      regionName: null,
      // 版本号
      version: 0,
      // 小区经度
      coordX: null,
      // 小区纬度
      coordY: null,
      // 小区地址
      address: null,
      // 是否临地铁
      flagNearMetroB: null,
      // 录入方式 0:楼盘字典 1：地图输入(手动选择小区)
      inputType: 0,
      // 小区方式 1:楼盘字典且开启座栋;2:楼盘字典未开启座栋;3:手动选择小区
      villageType: 0,
      // 是否开启座栋
      flagOpenTung: 0,
      // 座栋
      tungName: null,
      // 单元号
      unitName: null,
      // 房号
      houseName: null,
      // 户室信息-室
      numBedroom: null,
      // 户室信息-厅
      numLivingRoom: null,
      // 户室信息-厨
      numKitchen: null,
      // 户室信息-卫
      numRestRoom: null,
      // 户室信息-阳台
      numBalcony: null,
      // 几梯
      numElevator: null,
      // 几户
      numFamily: null,
      // 产权年限
      ownershipYears: null,
      // 建筑面积
      buildArea: null,
      // 售价
      priceSell: null,
      // 单价
      priceAverage: null,
      // 底价
      priceSellMin: null,
      // 房源标题
      title: null,
      // 房屋类型
      houseType: null,
      // 朝向
      direction: null,
      // 装修
      fitUp: null,
      // 所在楼层
      floor: null,
      // 总楼层
      maxFloor: null,
      // 有无电梯
      elevator: null,
      // 把山情况
      situation: null,
      // 房源税费
      housingTaxation: null,
      // 是否抵押
      pledgeStatus: null,
      // 建造年代
      buildYear: null,
      // 房屋现状
      houseSituation: null,
      // 房屋配套
      houseMatching: [],
      // 使用面积
      usableArea: null,
      // 套内单价
      priceUsage: null,
      // 付款方式
      payModeSecond: null,
      // 看房方式
      watchMode: null,
      // 房屋来源
      housingSource: null,
      // 从事行业
      workTrade: null,
      // 房源特点
      labelRecommend: [],
      // 核心卖点
      sellPoints: [],
      // 卖点描述
      sellText: null,
      // 备注
      remark: null,
    }
  }

  return {
    defaultApartmentForm,
  }
}

export default useDefaultFormFields
