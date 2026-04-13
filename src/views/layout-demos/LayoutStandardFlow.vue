<template>
  <div class="demo flow-demo">
    <header class="banner">
      <h1>① 标准文档流</h1>
      <p class="lead">
        块级元 ，行内元素如 <code>span&gt;</code>、<code>&lt;a&gt;</code> 在同一行里流动。
      </p>
    </header>

    <main>
      <article>
        <h2>文章区 <small>（<code>article</code>）</small></h2>
        <p>


          化学式示例：H<sub>2</sub>O；面积：m<sup>2</sup>。<abbr title="HyperText Markup Language">HTML</abbr> 用
          <mark>标记</mark> 强调重点。
        </p>
        <strong>上下堆叠</strong>
        <p>
          <del>旧价格 ¥99</del> <ins>新价格 ¥59</ins>，
          <time datetime="2026-04-11">2026 年 4 月 11 日</time> 更新。
        </p>

        <blockquote cite="https://developer.mozilla.org">
          <p>文档流是浏览器默认排版方式。</p>
          <footer>— <cite>MDN</cite></footer>
        </blockquote>

        <p>短引用：<q>行内引用用 <code>q</code>。</q></p>

        <hr />

        <section aria-labelledby="lists-heading">
          <h3 id="lists-heading">列表示例</h3>
          <ul>
            <li>无序 <em>强调</em></li>
            <li>第二项 <b>粗体</b>（样式用 CSS 更佳）</li>
          </ul>
          <ol type="1" start="3">
            <li>有序列表可从 3 开始</li>
            <li value="10">或强行指定序号</li>
          </ol>
          <dl>
            <dt>标准流</dt>
            <dd>元素按文档顺序占位。</dd>
            <dt>浮动</dt>
            <dd>脱离部分文档流（本页在别的 Tab 演示）。</dd>
          </dl>
        </section>

        <section>
          <h3>表格 <code>table</code></h3>
          <table>
            <caption>简易课程表</caption>
            <thead>
              <tr>
                <th scope="col">节次</th>
                <th scope="col">内容</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>语义标签</td>
              </tr>
              <tr>
                <td>2</td>
                <td>表单与媒体</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2">表尾 <code>tfoot</code></td>
              </tr>
            </tfoot>
          </table>
        </section>

        <section>
          <h3>图片与代码</h3>
          <figure>
            <img src="/favicon.ico" width="32" height="32" alt="站点图标" />
            <figcaption><code>figure</code> + <code>figcaption</code></figcaption>
          </figure>
          <pre><code>&lt;section&gt;
  &lt;h2&gt;标题&lt;/h2&gt;
&lt;/section&gt;</code></pre>
          <p>键盘：<kbd>Ctrl</kbd> + <kbd>S</kbd>；样例输出：<samp>OK</samp>；变量名：<var>x</var>。</p>
        </section>

        <aside class="note">
          <h4><code>aside</code> 附注</h4>
          <p>在标准流里，<code>aside</code> 会像普通块一样排在后面。</p>
        </aside>

        <details>
          <summary>点我展开 <code>details</code></summary>
          <p>折叠区域里的补充说明。</p>
        </details>

        <section>
          <h3>表单标签（未提交）</h3>
          <form action="#" method="get" @submit.prevent>
            <fieldset>
              <legend>用户信息</legend>
              <p>
                <label for="nm">姓名</label>
                <input id="nm" name="name" type="text" autocomplete="name" placeholder="张三" />
              </p>
              <p>
                <label for="em">邮箱</label>
                <input id="em" name="email" type="email" inputmode="email" />
              </p>
              <p>
                <label for="age">年龄</label>
                <input id="age" name="age" type="number" min="0" max="120" step="1" />
              </p>
              <p>
                <label for="bd">日期</label>
                <input id="bd" name="birth" type="date" />
              </p>
              <p>
                <label><input type="checkbox" name="ok" /> 同意条款</label>
              </p>
              <p>
                <span>主题：</span>
                <label><input type="radio" name="theme" value="light" checked /> 浅色</label>
                <label><input type="radio" name="theme" value="dark" /> 深色</label>
              </p>
              <p>
                <label for="city">城市</label>
                <select id="city" name="city">
                  <optgroup label="华东">
                    <option>上海</option>
                    <option>杭州</option>
                  </optgroup>
                  <optgroup label="华北">
                    <option>北京</option>
                  </optgroup>
                </select>
              </p>
              <p>
                <label for="bio">简介</label><br />
                <textarea id="bio" name="bio" rows="3" cols="40" placeholder="多行文本"></textarea>
              </p>
              <p>
                <label for="browser">浏览器（datalist）</label>
                <input id="browser" name="browser" list="browsers" />
                <datalist id="browsers">
                  <option value="Chrome" />
                  <option value="Firefox" />
                  <option value="Edge" />
                </datalist>
              </p>
              <p>
                <label for="disk">磁盘使用 <code>meter</code></label><br />
                <meter id="disk" min="0" max="100" low="20" high="80" optimum="90" value="63">63%</meter>
              </p>
              <p>
                <label for="prog">加载 <code>progress</code></label><br />
                <progress id="prog" max="100" value="40">40%</progress>
              </p>
              <p>
                <output name="result" for="age">输出区 output</output>
              </p>
                <button type="submit">提交（已阻止）</button>
                <button type="reset">重置</button>
                <button type="button">普通按钮</button>

            </fieldset>
          </form>
        </section>

        <address class="addr">
          联系：<a href="mailto:demo@example.com">demo@example.com</a><br />
          长单词换行：<span class="long">super<wbr/>califragilisticexpialidocious</span>
        </address>
      </article>
    </main>

    <footer class="foot">
      <p><small>© 演示页 — <code>footer</code> + <code>small</code></small></p>
    </footer>
  </div>
</template>

<style scoped>
.flow-demo {
  max-width: 52rem;
  margin: 0 auto;
  text-align: left;
  color: var(--color-text);
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 1rem 1.25rem 1.5rem;
}

.banner .lead {
  margin: 0.25rem 0 0;
  color: #64748b;
}

main article > * + * {
  margin-top: 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
}
th,
td {
  border: 1px solid var(--color-border);
  padding: 0.35rem 0.5rem;
}

.note {
  padding: 0.75rem 1rem;
  background: #fef9c3;
  border-radius: 8px;
  border: 1px solid #fde047;
}

.addr {
  font-style: normal;
  font-size: 0.9rem;
  color: #64748b;
}

.long {
  word-break: break-word;
}

.foot {
  margin-top: 1.5rem;
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
}
</style>
<script setup lang="ts">
</script>