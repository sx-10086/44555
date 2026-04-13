<template>
  <div class="demo float-demo">
    <header>
      <h1>③ 浮动 <code>float</code></h1>
      <p class="intro">
        经典「两栏 + 图片环绕文字」；<strong>新页面更推荐 Flex/Grid</strong>，此处仅作对照学习。
      </p>
    </header>

    <main class="clearfix">
      <article class="main-col">
        <h2>主栏</h2>
        <figure class="float-img">
          <img src="/favicon.ico" width="40" height="40" alt="图标" />
          <figcaption>左浮动图片</figcaption>
        </figure>
        <p>
          这段文字会<strong>环绕</strong>左侧浮动的 <code>figure</code>，体现 <code>float:left</code> 与行盒的关系。
          可继续写多行观察换行效果。<mark>float</mark> 曾用于整站多列，现在多用于图文绕排或兼容老代码。
        </p>
        <p>
          第二段：<q>短引用仍可出现</q>；化学式 CO<sub>2</sub>；脚注上标<sup>[1]</sup>。
        </p>
        <hr />
        <section>
          <h3>表格式数据</h3>
          <table class="data">
            <caption>浮动容器内的表格</caption>
            <thead>
              <tr>
                <th>项</th>
                <th>说明</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>clear</code></td>
                <td>清除左右浮动影响</td>
              </tr>
            </tbody>
          </table>
        </section>
      </article>

      <aside class="side-col">
        <h2>侧栏</h2>
        <nav>
          <h4>导航</h4>
          <ul>
            <li><a href="#top">回到顶部</a></li>
            <li><a href="#">占位链接</a></li>
          </ul>
        </nav>
        <details>
          <summary>侧栏折叠</summary>
          <p><small><code>aside</code> 右浮动占位。</small></p>
        </details>
      </aside>

      <div class="floated-boxes">
        <h3 class="full">一行多盒 <code>float:left</code> + 清除</h3>
        <div class="box">盒 A</div>
        <div class="box">盒 B</div>
        <div class="box">盒 C</div>
        <p class="clear">此行在 <code>.clear</code> 后另起块，不被浮动覆盖。</p>
      </div>
    </main>

    <footer>
      <address>布局演示 · <code>address</code></address>
    </footer>
  </div>
</template>

<style scoped>
.float-demo {
  max-width: 52rem;
  margin: 0 auto;
  text-align: left;
  color: var(--color-text);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 1rem 1.25rem 1.25rem;
}

.intro {
  color: #64748b;
  margin-top: 0.25rem;
}

/* BFC 清除浮动包含块 */
.clearfix {
  overflow: auto;
}

.main-col {
  float: left;
  width: calc(100% - 14rem);
  min-width: 16rem;
  padding-right: 1rem;
  box-sizing: border-box;
}

.side-col {
  float: right;
  width: 12rem;
  padding: 0.75rem;
  background: #e0f2fe;
  border-radius: 10px;
  border: 1px solid #bae6fd;
  box-sizing: border-box;
}

.float-img {
  float: left;
  margin: 0 0.75rem 0.5rem 0;
  text-align: center;
  font-size: 0.75rem;
  color: #64748b;
}

.float-img figcaption {
  margin-top: 0.25rem;
}

.data {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
.data th,
.data td {
  border: 1px solid var(--color-border);
  padding: 0.35rem;
}

.floated-boxes {
  clear: both;
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 1px dashed var(--color-border);
}

.floated-boxes .full {
  clear: both;
  margin-bottom: 0.5rem;
}

.box {
  float: left;
  width: 30%;
  margin-right: 3%;
  padding: 1rem;
  box-sizing: border-box;
  background: #fef3c7;
  border: 1px solid #fcd34d;
  border-radius: 8px;
  text-align: center;
}

.clear {
  clear: both;
  margin-top: 0.75rem;
}

footer {
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
  font-size: 0.9rem;
  color: #64748b;
}
</style>
