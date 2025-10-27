import { createApp as createVueApp } from 'vue'
import AppVue from './vue/App.vue'
import { createRoot } from 'react-dom/client'
import AppReact from './react/App.jsx'

// 挂载Vue应用到#vue-app容器
const vueContainer = document.createElement('div')
vueContainer.id = 'vue-app'
document.getElementById('app').appendChild(vueContainer)

// 挂载React应用到#react-app容器
const reactContainer = document.createElement('div')
reactContainer.id = 'react-app'
document.getElementById('app').appendChild(reactContainer)

// 启动Vue应用
const vueApp = createVueApp(AppVue)
vueApp.mount('#vue-app')

// 启动React应用
const reactRoot = createRoot(reactContainer)
reactRoot.render(<AppReact />)

console.log('Vue+React混合应用已启动')