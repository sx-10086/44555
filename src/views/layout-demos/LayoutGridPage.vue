<template>
  <div class="demo grid-demo">
    <header class="gh">
      <h1>⑤ CSS Grid 二维布局</h1>
      <p>用 <code>grid-template-areas</code> 描述整页骨架，再嵌套子网格。</p>
    </header>

    <div class="layout">
      <nav class="g-nav" aria-label="栅格侧栏">
        <h2 class="nav-title">侧栏</h2>
        <ul>
          <li><a href="#area">区域</a></li>
          <li><a href="#nest">嵌套</a></li>
        </ul>
        <section>
          <h3 class="nav-sub">进度</h3>
          <p><label for="p1">完成度</label></p>
          <progress id="p1" max="100" value="72">72%</progress>
        </section>
      </nav>

      <main class="g-main">
        <article id="area">
          <header>
            <h2>主内容区</h2>
            <p><time datetime="2026-04-11">今日</time> · <mark>Grid</mark> 适合复杂对齐。</p>
          </header>

          <div class="subgrid" id="nest">
            <section class="cell a">
              <h3>子区 A</h3>
              <p>子网格 <code>display:grid</code> 三列。</p>
            </section>
            <section class="cell b">
              <h3>子区 B</h3>
              <table>
                <thead>
                  <tr>
                    <th>列 1</th>
                    <th>列 2</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>fr</code></td>
                    <td>分数单位</td>
                  </tr>
                </tbody>
              </table>
            </section>
            <aside class="cell c">
              <h3>子区 C</h3>
              <figure>
                <img src="/favicon.ico" width="28" height="28" alt="" />
                <figcaption><small>图注</small></figcaption>
              </figure>
            </aside>
          </div>

          <footer class="article-foot">
            <p><cite>CSS Grid Layout</cite> — <abbr title="World Wide Web Consortium">W3C</abbr> 模块</p>
          </footer>
        </article>
      </main>

      <aside class="g-aside">
        <h2>附加栏</h2>
        <details>
          <summary>媒体与表单</summary>
          <p class="audio-note">
            媒体标签示例（无真实文件，仅展示写法）：
          </p>
          <pre class="tag-sample"><code>&lt;audio controls&gt;
  &lt;source src="file.mp3" type="audio/mpeg" /&gt;
&lt;/audio&gt;</code></pre>
          <form @submit.prevent>
            <fieldset>
              <legend>快速反馈</legend>
              <p>
                <label><input type="radio" name="r" value="1" checked /> 有用</label>
                <label><input type="radio" name="r" value="0" /> 一般</label>
              </p>
              <p><button type="submit">仅演示</button></p>
            </fieldset>
          </form>
        </details>
      </aside>

      <footer class="g-foot">
        <p><small>页脚跨列 · <code>grid-column</code></small></p>
      </footer>
    </div>
  </div>
</template>

<style scoped>
.grid-demo {
  max-width: 60rem;
  margin: 0 auto;
  text-align: left;
  color: var(--color-text);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 1rem 1.25rem 1.25rem;
}

.gh h1 {
  margin: 0 0 0.35rem;
  font-size: 1.35rem;
}

.layout {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
  grid-template-columns: 11rem 1fr 12rem;
  grid-template-rows: auto auto;
  grid-template-areas:
    'nav main aside'
    'foot foot foot';
}

@media (max-width: 52rem) {
  .layout {
    grid-template-columns: 1fr;
    grid-template-areas:
      'nav'
      'main'
      'aside'
      'foot';
  }
}

.g-nav {
  grid-area: nav;
  padding: 0.75rem;
  border-radius: 10px;
  background: #ecfdf5;
  border: 1px solid #a7f3d0;
}

.nav-title {
  margin: 0 0 0.5rem;
  font-size: 1rem;
}

.nav-sub {
  margin: 1rem 0 0.35rem;
  font-size: 0.9rem;
}

.g-main {
  grid-area: main;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  background: var(--color-background);
  border: 1px solid var(--color-border);
}

.g-aside {
  grid-area: aside;
  padding: 0.75rem;
  border-radius: 10px;
  background: #eff6ff;
  border: 1px solid #bfdbfe;
}

.g-foot {
  grid-area: foot;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  background: var(--color-background-mute);
  text-align: center;
}

.subgrid {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.75rem;
  grid-template-columns: 1fr 1.2fr 0.9fr;
}

@media (max-width: 40rem) {
  .subgrid {
    grid-template-columns: 1fr;
  }
}

.cell {
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.cell h3 {
  margin: 0 0 0.35rem;
  font-size: 0.95rem;
}

.cell table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.85rem;
}
.cell th,
.cell td {
  border: 1px solid var(--color-border);
  padding: 0.25rem 0.35rem;
}

.article-foot {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #64748b;
}

.audio-note {
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 0.25rem;
}

.tag-sample {
  margin: 0;
  padding: 0.5rem 0.65rem;
  border-radius: 8px;
  background: #0f172a;
  color: #e2e8f0;
  font-size: 0.78rem;
  overflow: auto;
}
</style>
