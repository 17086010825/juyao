import useDialogCopy from '@/hook/useDialog'
export function useDialog() {
  const { dialog, openDialog, closeDialog } = useDialogCopy()

  const chooseHouseVisible = computed(() => dialog['chooseHouse'])
  const passengerVisible = computed(() => dialog['passenger'])
  const row = computed(() => dialog['row'])

  function openHouseDialog() {
    openDialog('chooseHouse')
  }
  function openPassengerDialog() {
    openDialog('passenger')
  }
  function closeHouse(row) {
    closeDialog('chooseHouse')
    return row
  }
  function closePassenger(row) {
    closeDialog('passenger')
    return row
  }

  return {
    row,
    openHouseDialog,
    chooseHouseVisible,
    closeHouse,
    openPassengerDialog,
    passengerVisible,
    closePassenger,
    openDialog,
    dialog,
  }
}
