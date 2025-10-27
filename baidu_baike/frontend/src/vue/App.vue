<template>
  <div class="vue-app">
    <header class="bg-primary text-white p-3">
      <div class="container">
        <h1 class="text-center">百度百科简易版 - Vue模块</h1>
        <nav class="mt-3">
          <ul class="nav justify-content-center">
            <li class="nav-item">
              <a class="nav-link text-white" href="#entries" @click="$emit('switch-module', 'entries')">词条列表</a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white" href="#categories" @click="$emit('switch-module', 'categories')">分类管理</a>
            </li>
            <li class="nav-item">
              <a class="nav-link text-white" href="#tags" @click="$emit('switch-module', 'tags')">标签管理</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
    
    <main class="container mt-4">
      <div v-if="activeModule === 'entries'">
        <EntryList />
      </div>
      <div v-else-if="activeModule === 'categories'">
        <CategoryList />
      </div>
      <div v-else-if="activeModule === 'tags'">
        <TagList />
      </div>
      <div v-else>
        <EntryList />
      </div>
    </main>
  </div>
</template>

<script>
import EntryList from './components/EntryList.vue'
import CategoryList from './components/CategoryList.vue'
import TagList from './components/TagList.vue'

export default {
  name: 'AppVue',
  components: {
    EntryList,
    CategoryList,
    TagList
  },
  data() {
    return {
      activeModule: 'entries'
    }
  },
  emits: ['switch-module'],
  methods: {
    onSwitchModule(module) {
      this.activeModule = module
      this.$emit('switch-module', module)
    }
  }
}
</script>

<style>
.vue-app {
  min-height: 100vh;
}
</style>