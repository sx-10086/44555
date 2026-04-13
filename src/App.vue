<script setup>
import { shallowRef } from 'vue'
import LessonDemo from './components/LessonDemo.vue'
import LayoutStandardFlow from './views/layout-demos/LayoutStandardFlow.vue'
import LayoutFlexPage from './views/layout-demos/LayoutFlexPage.vue'
import LayoutFloatPage from './views/layout-demos/LayoutFloatPage.vue'
import LayoutPositionPage from './views/layout-demos/LayoutPositionPage.vue'
import LayoutGridPage from './views/layout-demos/LayoutGridPage.vue'
import TagGlossary from './views/TagGlossary.vue'
import ElementPlusDemo from './views/ElementPlusDemo.vue'

const tabs = [
  { id: 'element', label: 'Element Plus', component: ElementPlusDemo },
  { id: 'glossary', label: '标签说明', component: TagGlossary },
  { id: 'lesson', label: 'Vue 入门', component: LessonDemo },
  { id: 'flow', label: '标准流', component: LayoutStandardFlow },
  { id: 'flex', label: 'Flex', component: LayoutFlexPage },
  { id: 'float', label: '浮动', component: LayoutFloatPage },
  { id: 'position', label: '定位', component: LayoutPositionPage },
  { id: 'grid', label: 'Grid', component: LayoutGridPage },
]

const active = shallowRef('lesson')
</script>

<template>
  <div class="app-shell">
    <header class="app-hero">
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="56" height="56" />
      <div>
        <h1>Vue 3 练习台</h1>
        <p class="sub">下方 Tab 切换不同界面；布局页刻意多用 HTML 标签便于对照学习。</p>
      </div>
    </header>

    <nav class="tabs" aria-label="页面切换">
      <button
        v-for="t in tabs"
        :key="t.id"
        type="button"
        class="tab"
        :class="{ active: active === t.id }"
        @click="active = t.id"
      >
        {{ t.label }}
      </button>
    </nav>

    <main class="tab-panel">
      <component :is="tabs.find((x) => x.id === active)?.component" />
    </main>
  </div>
</template>

<style scoped>
.app-shell {
  max-width: 72rem;
  margin: 0 auto;
  padding: 0 0 2rem;
  text-align: center;
}

.app-hero {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  text-align: left;
}

.app-hero h1 {
  margin: 0 0 0.25rem;
  font-size: 1.5rem;
}

.sub {
  margin: 0;
  color: #64748b;
  font-size: 0.9rem;
  max-width: 28rem;
}

.tabs {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  justify-content: center;
  padding: 0.5rem 0.25rem;
  margin-bottom: 1rem;
  background: color-mix(in srgb, var(--color-background) 92%, transparent);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
}

.tab {
  padding: 0.4rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--color-border);
  background: var(--color-background);
  color: var(--color-text);
  font-size: 0.85rem;
  cursor: pointer;
}

.tab:hover {
  border-color: #42b883;
}

.tab.active {
  background: #42b883;
  border-color: #42b883;
  color: #fff;
}

.tab-panel {
  text-align: initial;
}
</style>
