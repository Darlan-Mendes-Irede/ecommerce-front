import type { ICartItem } from '@/model/cart.model'
import { User } from '@/model/user.model'
import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => {
    return {
      items: [] as ICartItem[],
    }
  },
  // getters: {
  //   // total(state) {
  //   //   return state.items.pr.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
  //   // },
  //   existItems(state) {
  //     return state.items.length > 0
  //   },
  // },
  // actions: {
  //   addItem(item: ICartItem) {
  //     const existingItem = this.items.find((i) => i.product.id === item.product.id)
  //     if (existingItem) {
  //       existingItem.quantity += item.quantity
  //     } else {
  //       this.items.push(item)
  //     }
  //   },
  //   decrementItem(productId: string) {
  //     if (!productId) return
  //     const existingItem = this.items.find((i) => i.product.id === productId)
  //     if (existingItem) {
  //       this.items = this.items
  //         .map((i) => {
  //           if (i.product.id === productId) {
  //             if (i.quantity === 1) {
  //               return null
  //             } else {
  //               return { ...i, quantity: i.quantity - 1 }
  //             }
  //           }
  //         })
  //         .filter((i) => i !== null) as ICartItem[]
  //     }
  //   },
  //   removeItem(productId: string) {
  //     if (!productId) return
  //     this.items = this.items.filter((i) => i.product.id !== productId)
  //   },
  //   cleanCart() {
  //     this.items = []
  //   },
  // },
  actions: {
    addItem(item: ICartItem) {
      if (!item || item.quantity <= 0) return
      const existingItem = this.items.find((i) => i.product.id === item.product.id)
      if (existingItem) {
        existingItem.quantity += item.quantity
      } else {
        this.items.push(item)
      }
    },
    decrementItem(productId: string) {
      if (!productId) return
      const existingItem = this.items.find((i) => i.product.id === productId)
      if (existingItem) {
        if (existingItem.quantity === 1) {
          this.removeItem(productId)
        } else {
          existingItem.quantity -= 1
        }
      }
    },
    removeItem(productId: string) {
      if (!productId) return
      this.items = this.items.filter((i) => i.product.id !== productId)
    },
    cleanCart() {
      this.items = []
    },
  },
  getters: {
    total(state) {
      return state.items.reduce((acc, item) => acc + item.product.price * item.quantity, 0)
    },
    existItems(state) {
      return state.items.length > 0
    },
    totalItems(state) {
      return state.items.reduce((acc, item) => acc + item.quantity, 0)
    },
  },
})
