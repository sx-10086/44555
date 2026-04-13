<template>
  <div class="demo flex-demo">
    <header class="top">
      <div class="brand">
        <h1>② Flex 布局</h1>
        <p class="tagline"><span class="pill">一维</span> 主轴对齐 · 换行 · 间距</p>
      </div>
      <nav class="toolbar" aria-label="工具栏">
        <a href="#tools">工具</a>
        <a href="#cards">卡片</a>
        <a href="#split">分栏</a>
      </nav>
    </header>

    <main>
      <section id="tools" class="panel">
        <h2>工具条 <code>display:flex</code></h2>
        <div class="tool-row">
          <button type="button">新建</button>
          <button type="button">保存</button>
          <span class="grow" />
          <label class="inline"><input type="search" placeholder="搜索…" /></label>
        </div>
      </section>

      <section id="cards" class="panel">
        <h2>卡片行 <code>flex-wrap</code></h2>
        <div class="card-row">
          <article class="card" v-for="n in 4" :key="n">
            <h3>卡片 {{ n }}</h3>
            <p><strong>Flex 子项</strong> 自动伸缩，<em>窄屏会换行</em>。</p>
            <ul class="mini">
              <li><code>justify-content</code></li>
              <li><code>align-items</code></li>
            </ul>
          </article>
        </div>
      </section>

      <section id="split" class="panel">
        <h2>左右分栏 <code>flex:1</code></h2>
        <div class="split">
          <aside class="side">
            <h4>侧栏</h4>
            <dl>
              <dt>侧栏宽</dt>
              <dd><code>flex:0 0 12rem</code></dd>
            </dl>
            <ol>
              <li>项 A</li>
              <li>项 B</li>
            </ol>
          </aside>
          <article class="content">
            <h3>主内容</h3>
            <p>右侧区域 <code>flex:1</code> 吃掉剩余空间。</p>
            <blockquote><p>Flex 适合导航、工具栏、等高列。</p></blockquote>
            <figure class="inline-fig">
              <img src="/favicon.ico" width="24" height="24" alt="" />
              <figcaption><p>nihao1</p></figcaption>
            </figure>

          </article>
        </div>
      </section>

      <section class="panel">
        <h2>底部操作区</h2>
        <div class="footer-actions">
          <span><kbd>Esc</kbd> 取消</span>
          <div class="actions">
            <button type="button">次要</button>
            <button type="button" class="primary">主要</button>
          </div>
        </div>
      </section>
    </main>

    <footer class="bottom">
      <p><small>Flex 演示页</small></p>
    </footer>
  </div>
</template>

<style scoped>
.flex-demo {
  max-width: 56rem;
  margin: 0 auto;
  text-align: left;
  color: var(--color-text);
  background: var(--color-background);
  border-radius: 12px;
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.top {
  display: flex;
  flex-wrap: wrap;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: linear-gradient(135deg, #0f766e, #14b8a6);
  color: #ecfdf5;
}

.top h1 {
  margin: 0;
  font-size: 1.35rem;
}

.tagline {
  margin: 0.25rem 0 0;
  opacity: 0.95;
}

.pill {
  display: inline-block;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.2);
  font-size: 0.8rem;
}

.toolbar {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.toolbar a {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.panel {
  padding: 1rem 1.25rem;
  flex-direction: row;
  border-bottom: 1px solid var(--color-border);
}

.panel h2 {
  margin-top: 0;
  font-size: 1.05rem;
}

.tool-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.grow {
  flex: 1;
  min-width: 0.5rem;
}

.inline input {
  min-width: 10rem;
  padding: 0.35rem 0.5rem;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
}

.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.card {
  flex: 1 1 12rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.card h3 {
  margin: 0 0 0.35rem;
  font-size: 1rem;
}

.mini {
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  font-size: 0.85rem;
}

.split {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: stretch;
}

.side {
  flex: 0 0 12rem;
  padding: 0.75rem;
  border-radius: 10px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
}

.content {
  flex: 1 1 16rem;
  min-width: 0;
}

.inline-fig {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0.5rem 0 0;
}

.footer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.actions {
  display: flex;
  gap: 0.5rem;
}

.primary {
  background: #0d9488;
  color: #fff;
  border: none;
  padding: 0.4rem 0.9rem;
  border-radius: 8px;
  cursor: pointer;
}

.bottom {
  padding: 0.75rem 1.25rem;
  background: var(--color-background-mute);
}
</style>
<script setup lang="ts">
</script>