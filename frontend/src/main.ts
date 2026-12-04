import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { vReveal } from './directives/vReveal'
import { vAssemble } from './directives/vAssemble'
import './style.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.directive('assemble', vAssemble)
app.use(router).mount('#app')
