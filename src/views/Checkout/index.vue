<template>
  <div class="card flex justify-center">
    <Stepper value="1" class="basis-200">
      <StepList>
        <Step value="1">Endereço</Step>
        <Step value="2">Itens do Pedido</Step>
      </StepList>
      <StepPanels>
        <StepPanel v-slot="{ activateCallback }" value="1">
          <Address :next="activateCallback" @onNext="setAddress"
        /></StepPanel>
        <StepPanel v-slot="{ activateCallback }" value="2">
          <Items :previous="activateCallback" @onFinish="sendOrder" />
        </StepPanel>
      </StepPanels>
    </Stepper>
  </div>
</template>

<script lang="ts">
import { Order } from '@/model/order.model'
import { defineComponent } from 'vue'
import Items from './Items.vue'
import Address from './Andress.vue'
import { CheckoutService } from './checkout.service'
import { useCartStore } from '@/stores/cart'
import { ShippingAddress } from '@/model/shippingAddress.model'
export default defineComponent({
  data() {
    return {
      form: {
        order: new Order(),
      },
      view: 1,
      address: new ShippingAddress(),
      service: new CheckoutService(),
    }
  },
  setup() {
    return {
      cartStore: useCartStore(),
    }
  },
  components: { Items, Address },
  methods: {
    goTo(view: number) {
      this.view = view
    },
    sendOrder() {
      this.service.creteOrder(this.cartStore.items, this.address).then((res) => {
        window.location.href = res.checkoutUrl
      })
    },
    setAddress(address: ShippingAddress) {
      this.address = address
    },
  },
})
</script>
