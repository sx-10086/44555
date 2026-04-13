<template>
  <div class="demo pos-demo">
    <div class="fixed-bar" role="banner">
      <strong>④ 定位</strong>
      <span class="sep">|</span>
      <span><code>fixed</code> 顶条</span>
      <button type="button" class="ghost" @click="toast = !toast">切换提示</button>
    </div>

    <div v-show="toast" class="toast" role="status">
      <p><samp>toast</samp>：<code>position:fixed</code> 右下角</p>
      <button type="button" @click="toast = false">关闭</button>
    </div>

    <header class="page-head">
      <h1>定位演示 <code>relative · absolute · sticky</code></h1>
      <p>页面主体为 <code>relative</code>，内部徽标为 <code>absolute</code>；下方区域可滚动看 <code>sticky</code>。</p>
    </header>

    <div class="stage">
      <div class="badge" aria-hidden="true">NEW</div>
      <article>
        <h2>相对容器里的绝对定位</h2>
        <p>右上角紫色角标由 <code>position:absolute</code> 贴在 <code>.stage</code>（<code>position:relative</code>）上。</p>
        <ul>
          <li><code>z-index</code> 控制叠放顺序</li>
          <li><code>fixed</code> 相对视口，常用于顶栏、弹窗</li>
        </ul>
      </article>
    </div>

    <section class="scroll-area" aria-labelledby="sticky-nav-label">
      <h2 id="sticky-nav-label" class="sr-only">粘性导航演示</h2>
      <nav class="sticky-nav" aria-label="章节">
        <a href="#s1">章一</a>
        <a href="#s2">章二</a>
        <a href="#s3">章三</a>
      </nav>
      <article id="s1" class="chapter">
        <h3>第一章</h3>
        <p>向下滚动时，上方 <code>position:sticky</code> 导航会吸在滚动区顶部。</p>
        <pre><code>nav { position: sticky; top: 0; }</code></pre>
      </article>
      <article id="s2" class="chapter">
        <h3>第二章</h3>
        <p>内容填充… <time datetime="2026-04">2026-04</time></p>
        <dl>
          <dt>sticky</dt>
          <dd>在父滚动容器内「粘」在指定偏移。</dd>
        </dl>
      </article>
      <article id="s3" class="chapter">
        <h3>第三章</h3>
        <p>最后一节，继续滚动到底。</p>
        <blockquote><p>弹层、抽屉、角标常用 <code>absolute/fixed</code>。</p></blockquote>
      </article>
    </section>

    <footer class="page-foot">
      <p><small>提示：顶条占用空间用 <code>padding-top</code> 预留。</small></p>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
const toast = ref(true)
</script>

<style scoped>
.pos-demo {
  position: relative;
  max-width: 48rem;
  margin: 0 auto;
  padding: 3.25rem 1rem 1.5rem;
  text-align: left;
  color: var(--color-text);
  background: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: 12px;
}

.fixed-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(15, 23, 42, 0.92);
  color: #f8fafc;
  font-size: 0.9rem;
}

.sep {
  opacity: 0.5;
}

.ghost {
  margin-left: auto;
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  border: 1px solid #94a3b8;
  background: transparent;
  color: #e2e8f0;
  cursor: pointer;
}

.toast {
  position: fixed;
  right: 1rem;
  bottom: 1rem;
  z-index: 60;
  max-width: 16rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: #1e293b;
  color: #f1f5f9;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.toast button {
  margin-top: 0.5rem;
  cursor: pointer;
}

.page-head h1 {
  margin: 0 0 0.35rem;
  font-size: 1.35rem;
}

.stage {
  position: relative;
  margin-top: 1rem;
  padding: 1.25rem;
  border-radius: 12px;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  overflow: hidden;
}

.badge {
  position: absolute;
  top: 0;
  right: 0;
  padding: 0.2rem 2.5rem;
  background: #7c3aed;
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  transform: rotate(45deg) translate(28%, -50%);
  transform-origin: center;
  box-shadow: 0 2px 8px rgba(124, 58, 237, 0.35);
}

.scroll-area {
  margin-top: 1rem;
  max-height: 14rem;
  overflow: auto;
  border: 1px solid var(--color-border);
  border-radius: 10px;
  background: #fff;
}

.sticky-nav {
  position: sticky;
  top: 0;
  z-index: 5;
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: linear-gradient(180deg, #f8fafc, #f1f5f9);
  border-bottom: 1px solid var(--color-border);
}

.sticky-nav a {
  padding: 0.25rem 0.6rem;
  border-radius: 6px;
  background: #e2e8f0;
  color: #0f172a;
  text-decoration: none;
  font-size: 0.85rem;
}

.chapter {
  padding: 1rem 1.25rem;
  border-bottom: 1px dashed var(--color-border);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.page-foot {
  margin-top: 1rem;
  color: #64748b;
}
</style>
