<template>
  <div class="glossary">
    <header class="intro">
      <h1>本项目中用到的 HTML 标签说明</h1>
      <p>
        下列标签出现在「标准流 / Flex / 浮动 / 定位 / Grid」等演示页中；说明偏<strong>语义与常见用途</strong>，具体属性以
        <a href="https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element" rel="noopener noreferrer" target="_blank"
          >MDN 元素参考</a
        >
        为准。
      </p>
    </header>

    <section v-for="block in blocks" :key="block.title" class="block">
      <h2>{{ block.title }}</h2>
      <dl>
        <template v-for="row in block.rows" :key="row.tag">
          <dt>
            <code>{{ row.tag }}</code>
          </dt>
          <dd>{{ row.desc }}</dd>
        </template>
      </dl>
    </section>
  </div>
</template>

<script setup>
const blocks = [
  {
    title: '页面与分区（结构）',
    rows: [
      { tag: 'header', desc: '页头或区块的引言区域，可含标题、logo、导航等。' },
      { tag: 'footer', desc: '页脚或区块的尾部信息，如版权、相关链接。' },
      { tag: 'main', desc: '页面主体内容，每个页面建议只出现一次。' },
      { tag: 'nav', desc: '导航链接组，帮助用户跳转主要栏目。' },
      { tag: 'article', desc: '自成一体的文章/帖子/卡片，可独立分发或订阅。' },
      { tag: 'section', desc: '按主题划分的一节，通常带标题（h2–h6）。' },
      { tag: 'aside', desc: '与主内容弱相关的侧栏、附注、广告等。' },
    ],
  },
  {
    title: '标题与段落',
    rows: [
      { tag: 'h1 ~ h6', desc: '六级标题，数字越小层级越高；h1 一般一页一个。' },
      { tag: 'p', desc: '段落文本。' },
      { tag: 'hr', desc: '主题分隔线，表示段落级话题转换（不仅是横线样式）。' },
      { tag: 'br', desc: '换行，用于诗歌、地址等需硬换行处，排版慎用。' },
    ],
  },
  {
    title: '行内语义（强调、引用、时间等）',
    rows: [
      { tag: 'strong', desc: '强烈强调，默认粗体；语义比纯样式 b 更重要。' },
      { tag: 'em', desc: '语气强调，默认斜体。' },
      { tag: 'b', desc: '粗体外观，无语义强调时也可用（样式更推荐用 CSS）。' },
      { tag: 'i', desc: '斜体外观，常用于外来词、分类名等无语义倾斜。' },
      { tag: 'small', desc: '附属细则、版权声明等小号文字。' },
      { tag: 'mark', desc: '高亮标记，表示引用或搜索命中等。' },
      { tag: 'del', desc: '已删除内容。' },
      { tag: 'ins', desc: '新增插入内容。' },
      { tag: 'sub', desc: '下标，如下标化学式。' },
      { tag: 'sup', desc: '上标，如脚注标记。' },
      { tag: 'abbr', desc: '缩写，常用 title 给出全称。' },
      { tag: 'cite', desc: '作品名、文献名引用。' },
      { tag: 'q', desc: '行内短引用，浏览器常自动加引号。' },
      { tag: 'blockquote', desc: '块级长引用，可配合 cite 属性标明出处 URL。' },
      { tag: 'time', desc: '时间，datetime 属性给机器可读格式。' },
      { tag: 'address', desc: '联系信息（邮箱、地址等），不一定是「邮政地址」排版。' },
      { tag: 'span', desc: '无语义行内容器，用于样式或脚本钩子。' },
    ],
  },
  {
    title: '代码与键盘',
    rows: [
      { tag: 'code', desc: '一小段代码或标签名。' },
      { tag: 'pre', desc: '保留空格与换行的预格式化文本，常与 code 嵌套。' },
      { tag: 'kbd', desc: '键盘按键或用户输入。' },
      { tag: 'samp', desc: '程序输出样例。' },
      { tag: 'var', desc: '数学或程序中的变量名。' },
    ],
  },
  {
    title: '列表',
    rows: [
      { tag: 'ul', desc: '无序列表，项顺序不重要。' },
      { tag: 'ol', desc: '有序列表，可用 start、type 等控制序号。' },
      { tag: 'li', desc: '列表中的一项。' },
      { tag: 'dl', desc: '描述列表容器。' },
      { tag: 'dt', desc: '术语、名称。' },
      { tag: 'dd', desc: '对 dt 的解释说明。' },
    ],
  },
  {
    title: '表格',
    rows: [
      { tag: 'table', desc: '二维表格容器。' },
      { tag: 'caption', desc: '表格标题，建议提供概要说明。' },
      { tag: 'thead / tbody / tfoot', desc: '表头、表体、表尾分组，利于样式与打印。' },
      { tag: 'tr', desc: '一行。' },
      { tag: 'th', desc: '表头单元格，常用 scope 标明作用于行或列。' },
      { tag: 'td', desc: '数据单元格。' },
    ],
  },
  {
    title: '图片与说明',
    rows: [
      { tag: 'figure', desc: '图表、插图等自成一块，常配合 figcaption。' },
      { tag: 'figcaption', desc: '对 figure 内内容的说明文字。' },
      { tag: 'img', desc: '嵌入图片，alt 描述内容或空装饰图。' },
    ],
  },
  {
    title: '表单与控件',
    rows: [
      { tag: 'form', desc: '表单容器，action/method 指定提交地址与方式。' },
      { tag: 'fieldset', desc: '把一组控件框在一起。' },
      { tag: 'legend', desc: 'fieldset 的标题。' },
      { tag: 'label', desc: '控件说明，for 与控件 id 关联可扩大点击区域。' },
      { tag: 'input', desc: '单行输入，type 决定行为（text、email、number、date、checkbox、radio、search 等）。' },
      { tag: 'textarea', desc: '多行文本输入。' },
      { tag: 'select', desc: '下拉选择。' },
      { tag: 'option', desc: '下拉中的一项。' },
      { tag: 'optgroup', desc: '对 option 分组并加标签。' },
      { tag: 'button', desc: '按钮，type 区分 submit / reset / button。' },
      { tag: 'datalist', desc: '为 input 提供建议列表，可输入也可选。' },
      { tag: 'output', desc: '表示计算或脚本输出结果，for 可关联参与计算的控件。' },
      { tag: 'meter', desc: '标量测量条，有 min/max/low/high/optimum 等区间语义。' },
      { tag: 'progress', desc: '任务完成进度条。' },
    ],
  },
  {
    title: '交互与折叠',
    rows: [
      { tag: 'details', desc: '默认可折叠的容器。' },
      { tag: 'summary', desc: 'details 的可见标题，点击展开/收起。' },
      { tag: 'a', desc: '超链接，href 指向目标；外链建议 rel="noopener noreferrer"。' },
    ],
  },
  {
    title: '其它',
    rows: [
      { tag: 'wbr', desc: '建议换行机会，长单词可在该处断开。' },
      { tag: '.sr-only（类名）', desc: '非标签：屏幕阅读器可读、视觉上隐藏，用于可访问性标签（演示里配合 h2）。' },
    ],
  },
  {
    title: 'Vue 模板里出现的指令/写法（非 HTML 标签）',
    rows: [
      { tag: 'v-for', desc: '列表渲染指令。' },
      { tag: 'v-show', desc: '用 display 切换显示隐藏。' },
      { tag: ':key', desc: 'v-for 的稳定标识，帮助 DOM 复用。' },
      { tag: '@click / @submit.prevent', desc: '事件监听；.prevent 阻止默认提交。' },
      { tag: 'component :is', desc: '动态组件切换。' },
    ],
  },
]
</script>

<style scoped>
.glossary {
  max-width: 44rem;
  margin: 0 auto;
  text-align: left;
  color: var(--color-text);
  padding: 0 0.25rem 1rem;
}

.intro h1 {
  font-size: 1.35rem;
  margin: 0 0 0.5rem;
}

.intro p {
  margin: 0;
  color: #64748b;
  font-size: 0.95rem;
  line-height: 1.55;
}

.block {
  margin-top: 1.5rem;
  padding: 1rem 1.1rem;
  border-radius: 10px;
  border: 1px solid var(--color-border);
  background: var(--color-background-soft);
}

.block h2 {
  margin: 0 0 0.75rem;
  font-size: 1.05rem;
}

dl {
  margin: 0;
}

dt {
  margin-top: 0.65rem;
}

dt:first-child {
  margin-top: 0;
}

dt code {
  font-size: 0.9rem;
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background: var(--color-background-mute);
}

dd {
  margin: 0.2rem 0 0;
  padding-left: 0.25rem;
  color: var(--color-text);
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>
