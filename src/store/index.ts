/*
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-08 09:27:43
 * @Description: file content
 */
import type { App } from 'vue'
import { createPinia } from 'pinia'
import cloneDeep from 'lodash.clonedeep'

const store = createPinia()

export function setupStore(app: App<Element>) {
  store.use(({ store }) => {
    const initialState = cloneDeep(store.$state)

    store.$reset = () => store.$patch(cloneDeep(initialState))
  })
  app.use(store)
}

export { store }
