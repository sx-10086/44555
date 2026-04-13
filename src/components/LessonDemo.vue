<script setup>
import { ref, computed } from 'vue'

// ref：让普通数据变成「响应式」。在 script 里要用 .value 读写
const count = ref(0)
const userName = ref('')

// computed：由别的数据「算出来」的值，依赖变了会自动更新
const doubleCount = computed(() => count.value * 2)

const tasks = ref([
  { id: 1, text: '读懂 template / script / style 三块' },
  { id: 2, text: '试着改改下面的文字和样式' },
])

function addTask() {
  const nextId = tasks.value.length ? Math.max(...tasks.value.map((t) => t.id)) + 1 : 1
  tasks.value.push({ id: nextId, text: `新任务 ${nextId}` })
}
</script>

<template>
  <section class="lesson">
    <h2>小练习：响应式与事件</h2>

    <!-- {{ }} 里写表达式，会显示在页面上 -->
    <p class="hint">当前计数：<strong>{{ count }}</strong>，双倍：<strong>{{ doubleCount }}</strong></p>
    <!-- @click 是 v-on:click 的简写，点击时执行 script 里的函数或表达式 -->
    <div class="row">
      <button type="button" @click="count++">+1</button>
      <button type="button" @click="count--">-1</button>
      <button type="button" @click="count = 0">归零</button>
    </div>

    <hr class="sep" />

    <!-- v-model：把输入框的值和 userName 双向绑定 -->
    <label class="label">
      你的名字
      <input v-model="userName" type="text" placeholder="输入后下面会跟着变" />
    </label>
    <p v-if="userName.trim()" class="greet">你好，{{ userName }}！</p>
    <p v-else class="muted">（输入名字后会显示问候语）</p>

    <hr class="sep" />

    <h3>列表：v-for</h3>
    <ul class="list">
      <!-- :key 帮助 Vue 识别每一项，列表增删时更高效 -->
      <li v-for="item in tasks" :key="item.id">{{ item.text }}</li>
    </ul>
    <button type="button" class="ghost" @click="addTask">加一条任务</button>
  </section>
</template>

<style scoped>
.lesson {
  max-width: 32rem;
  margin: 0 auto;
  padding: 1.5rem;
  border-radius: 12px;
  background: var(--color-background-soft, #f6f8fa);
  border: 1px solid var(--vt-c-divider-light-2, #e2e8f0);
  text-align: left;
}

.lesson h2 {
  margin-top: 0;
  font-size: 1.25rem;
}

.lesson h3 {
  font-size: 1rem;
  margin: 0 0 0.5rem;
}

.hint {
  margin: 0.5rem 0 1rem;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.row button {
  padding: 0.45rem 0.9rem;
  border-radius: 8px;
  border: none;
  background: #42b883;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}

.row button:hover {
  filter: brightness(1.05);
}

.sep {
  margin: 1.25rem 0;
  border: none;
  border-top: 1px solid var(--vt-c-divider-light-2, #e2e8f0);
}

.label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-weight: 600;
  font-size: 0.9rem;
}

.label input {
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  font-weight: normal;
}

.greet {
  margin-top: 0.75rem;
  color: #0f766e;
}

.muted {
  margin-top: 0.75rem;
  color: #64748b;
  font-size: 0.9rem;
}

.list {
  margin: 0 0 0.75rem;
  padding-left: 1.25rem;
}

.list li {
  margin: 0.25rem 0;
}

.ghost {
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  border: 1px dashed #94a3b8;
  background: transparent;
  cursor: pointer;
  color: #334155;
}

.ghost:hover {
  border-color: #42b883;
  color: #166534;
}
</style>
