import type { App } from 'vue'
import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import { Card, InputText, Password, Step, StepList, StepPanel, StepPanels, Stepper } from 'primevue'
import Aura from '@primeuix/themes/aura'
export function setPrimeVue(app: App): void {
  app.use(PrimeVue, {
    theme: {
      preset: Aura,
    },
  })
  app.component('Button', Button)
  app.component('Card', Card)
  app.component('InputText', InputText)
  app.component('Password', Password)
  app.component('Stepper', Stepper)
  app.component('StepList', StepList)
  app.component('StepPanels', StepPanels)
  app.component('StepPanel', StepPanel)
  app.component('Step', Step)
}

// <Stepper value="1" class="basis-200">
// <StepList>
//   <Step value="1">Header I</Step>
//   <Step value="2">Header II</Step>
// </StepList>
// <StepPanels>
//   <StepPanel v-slot="{ activateCallback }" value="1"> </StepPanel>
//   <StepPanel v-slot="{ activateCallback }" value="2"> </StepPanel>
// </StepPanels>
// </Stepper>
