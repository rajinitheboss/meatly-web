import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { getBoxPrice, BOX_TYPES } from '@/lib/utils'

const initialState = {
  step: 1,
  selectedBoxType: null,
  selectedFrequency: null,
  customItems: [],
  deliveryAddressId: null,
  newAddress: null,
  deliverySlot: 'morning',
  deliveryDays: [], // 2 days per week chosen by user
  scheduledDate: null,
  referralCode: '',
}

export const useSubscriptionStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, 5) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),

      setBoxType: (boxType) => {
        // If it's a pre-defined box (A or B), prefill items
        const box = typeof boxType === 'string'
          ? BOX_TYPES.find((b) => b.id === boxType)
          : boxType
        if (!box) return
        set({
          selectedBoxType: box,
          customItems: box.prefilledItems ? [...box.prefilledItems] : [],
        })
      },

      setFrequency: (frequency) => set({ selectedFrequency: frequency }),

      addCustomItem: (variantId, productName, variantName, price) =>
        set((s) => {
          const existing = s.customItems.find((i) => i.variantId === variantId)
          if (existing) {
            return {
              customItems: s.customItems.map((i) =>
                i.variantId === variantId ? { ...i, quantity: i.quantity + 1 } : i
              ),
            }
          }
          return {
            customItems: [...s.customItems, { variantId, productName, variantName, price, quantity: 1 }],
          }
        }),

      removeCustomItem: (variantId) =>
        set((s) => ({
          customItems: s.customItems
            .map((i) => (i.variantId === variantId ? { ...i, quantity: i.quantity - 1 } : i))
            .filter((i) => i.quantity > 0),
        })),

      setCustomItemQuantity: (variantId, quantity) =>
        set((s) => ({
          customItems:
            quantity <= 0
              ? s.customItems.filter((i) => i.variantId !== variantId)
              : s.customItems.map((i) => (i.variantId === variantId ? { ...i, quantity } : i)),
        })),

      setDeliveryAddress: (id) => set({ deliveryAddressId: id, newAddress: null }),
      setNewAddress: (address) => set({ newAddress: address, deliveryAddressId: null }),
      setDeliverySlot: (slot) => set({ deliverySlot: slot }),
      setDeliveryDays: (days) => set({ deliveryDays: days }),
      toggleDeliveryDay: (day) =>
        set((s) => {
          const current = s.deliveryDays
          if (current.includes(day)) {
            return { deliveryDays: current.filter((d) => d !== day) }
          }
          if (current.length >= 2) {
            // Replace the first one
            return { deliveryDays: [current[1], day] }
          }
          return { deliveryDays: [...current, day] }
        }),
      setScheduledDate: (date) => set({ scheduledDate: date }),
      setReferralCode: (code) => set({ referralCode: code }),

      getPrice: () => {
        const { selectedBoxType, selectedFrequency, customItems } = get()
        if (!selectedBoxType || !selectedFrequency) return 0
        if (selectedBoxType.isCustom) {
          // Custom box: sum of item prices × quantities
          return customItems.reduce((sum, i) => sum + i.price * i.quantity, 0)
        }
        return getBoxPrice(selectedBoxType.id, selectedFrequency) ?? 0
      },

      reset: () => set(initialState),
    }),
    {
      name: 'meatly-subscription',
      partialize: (state) => ({
        step: state.step,
        selectedBoxType: state.selectedBoxType,
        selectedFrequency: state.selectedFrequency,
        customItems: state.customItems,
        deliveryDays: state.deliveryDays,
      }),
    }
  )
)
