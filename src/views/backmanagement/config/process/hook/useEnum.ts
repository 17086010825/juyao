import * as commonApi from '@/api/common'
import useEnum1 from '@/hook/useEnum'

export const useEnum = () => {
  // 获取角色枚举
  const roleEnum = ref([])
  const getRoleEnums = async () => {
    const res: any = await commonApi.commonRoleEnums()
    roleEnum.value = (res.data || []).map((v) => ({ label: v.roleName, code: v.id }))
  }
  getRoleEnums()
  /**
   * 枚举
   */
  const { initEnum, enumMap } = useEnum1()
  initEnum()

  return {
    enumMap,
    roleEnum,
  }
}
