<script setup>
import { reactive, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, Edit, Delete, ArrowDown } from '@element-plus/icons-vue'
import { elementPlusComponents, globalThemeCssVars } from '../data/elementPlusReference.js'

const form = reactive({
  name: '',
  region: '',
  delivery: false,
  type: [],
  resource: '1',
})

const options = [
  { label: '上海', value: 'sh' },
  { label: '北京', value: 'bj' },
  { label: '广州', value: 'gz' },
]

const tableData = [
  { id: 1, title: 'el-table', category: '数据展示', done: true },
  { id: 2, title: 'el-form', category: '数据录入', done: false },
  { id: 3, title: 'el-dialog', category: '反馈', done: false },
]

const dialogVisible = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const total = ref(36)
const activeInnerTab = ref('demo')

function showMessage() {
  ElMessage.success('ElMessage：轻提示（函数调用，不是模板标签）')
}

function confirmBox() {
  ElMessageBox.confirm('确定执行示例操作？', 'ElMessageBox', {
    type: 'warning',
    confirmButtonText: '确定',
    cancelButtonText: '取消',
  }).catch(() => {})
}

function formatProps(p) {
  if (Array.isArray(p)) return p.join('、')
  return String(p)
}

function noopBack() {}
</script>

<template>
  <div class="ep-page">
    <el-page-header title="Element Plus" content="常用组件演示" @back="noopBack" />

    <el-tabs v-model="activeInnerTab" class="ep-tabs">
      <el-tab-pane label="界面演示" name="demo">
        <el-space direction="vertical" :size="16" fill style="width: 100%">
          <el-alert
            title="本页为学习用最小集合"
            type="info"
            show-icon
            description="详细 Props / 事件见官方文档；「标签与 CSS 变量」在下一 Tab，数据来自 src/data/elementPlusReference.js。"
          />

          <el-card shadow="hover">
            <template #header>
              <span>el-container 布局（之前主要用的是 el-row，不是这套）</span>
            </template>
            <p class="container-tip">
              控制大小：<strong>最外层</strong>用 <code>class</code> / <code>style</code> 设总宽高（如固定高度、<code>100vh</code>、<code>max-width</code>）；
              <strong>el-header / el-footer</strong> 用 <code>height</code>；<strong>el-aside</strong> 用 <code>width</code>；
              <strong>el-main</strong> 在中间区域里默认 flex 占满剩余空间，可用 <code>class</code> 设 <code>padding</code>、<code>overflow</code>。
            </p>
            <div class="container-demo-wrap">
              <el-container class="demo-shell">
                <el-header height="44px" class="demo-hf">el-header height="44px"</el-header>
                <el-container>
                  <el-aside width="120px" class="demo-aside">el-aside width="120px"</el-aside>
                  <el-main class="demo-main">el-main（自适应剩余高度与宽度）</el-main>
                </el-container>
                <el-footer height="36px" class="demo-hf">el-footer height="36px"</el-footer>
              </el-container>
            </div>
          </el-card>

          <el-card shadow="hover">
            <template #header>
              <span>el-button · el-icon · ElMessage / ElMessageBox</span>
            </template>
            <el-space wrap>
              <el-button type="primary">primary</el-button>
              <el-button type="success" plain>success plain</el-button>
              <el-button type="warning" round>warning</el-button>
              <el-button type="danger" :icon="Delete" circle />
              <el-button type="info" disabled>disabled</el-button>
              <el-button :icon="Search">带图标</el-button>
              <el-button type="primary" loading>loading</el-button>
              <el-button @click="showMessage">ElMessage</el-button>
              <el-button @click="confirmBox">MessageBox</el-button>
              <el-button type="primary" @click="dialogVisible = true">打开 Dialog</el-button>
            </el-space>
          </el-card>

          <el-row :gutter="16">
            <el-col :xs="24" :md="12">
              <el-card header="el-form · el-input · el-select · switch · radio · checkbox">
                <el-form :model="form" label-width="88px" label-position="right">
                  <el-form-item label="名称" required>
                    <el-input v-model="form.name" placeholder="el-input" clearable maxlength="20" show-word-limit />
                  </el-form-item>
                  <el-form-item label="城市">
                    <el-select v-model="form.region" placeholder="el-select" clearable style="width: 100%">
                      <el-option v-for="o in options" :key="o.value" :label="o.label" :value="o.value" />
                    </el-select>
                  </el-form-item>
                  <el-form-item label="即时">
                    <el-switch v-model="form.delivery" active-text="开" inactive-text="关" />
                  </el-form-item>
                  <el-form-item label="类型">
                    <el-checkbox-group v-model="form.type">
                      <el-checkbox label="online">线上</el-checkbox>
                      <el-checkbox label="store">门店</el-checkbox>
                    </el-checkbox-group>
                  </el-form-item>
                  <el-form-item label="渠道">
                    <el-radio-group v-model="form.resource">
                      <el-radio value="1">官网</el-radio>
                      <el-radio value="2">App</el-radio>
                    </el-radio-group>
                  </el-form-item>
                  <el-form-item>
                    <el-button type="primary">提交（演示）</el-button>
                    <el-button>重置</el-button>
                  </el-form-item>
                </el-form>
              </el-card>
            </el-col>
            <el-col :xs="24" :md="12">
              <el-card header="el-table · el-tag · el-progress · el-badge">
                <el-table :data="tableData" stripe border style="width: 100%" size="small">
                  <el-table-column type="index" width="50" />
                  <el-table-column prop="title" label="组件" min-width="100" />
                  <el-table-column prop="category" label="分类" width="100" />
                  <el-table-column label="状态" width="120">
                    <template #default="{ row }">
                      <el-tag :type="row.done ? 'success' : 'info'" size="small">{{ row.done ? '完成' : '待学' }}</el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column label="操作" width="100" fixed="right">
                    <template #default>
                      <el-button link type="primary" :icon="Edit" size="small">编辑</el-button>
                    </template>
                  </el-table-column>
                </el-table>
                <el-divider />
                <el-space>
                  <el-badge :value="12">
                    <el-button>消息</el-button>
                  </el-badge>
                  <el-badge is-dot>
                    <el-button :icon="Search" circle />
                  </el-badge>
                  <el-progress :percentage="50" style="width: 160px" />
                  <el-progress type="circle" :percentage="80" :width="56" />
                </el-space>
              </el-card>
            </el-col>
          </el-row>

          <el-card header="el-breadcrumb · el-dropdown · el-pagination · el-divider">
            <el-breadcrumb separator="/">
              <el-breadcrumb-item>首页</el-breadcrumb-item>
              <el-breadcrumb-item>组件</el-breadcrumb-item>
              <el-breadcrumb-item>Element Plus</el-breadcrumb-item>
            </el-breadcrumb>
            <el-divider content-position="left">dropdown</el-divider>
            <el-dropdown>
              <el-button type="primary">
                下拉菜单
                <el-icon class="el-icon--right"><ArrowDown /></el-icon>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>项一</el-dropdown-item>
                  <el-dropdown-item divided>项二</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
            <el-divider />
            <el-pagination
              v-model:current-page="currentPage"
              v-model:page-size="pageSize"
              :total="total"
              :page-sizes="[10, 20, 30]"
              layout="total, sizes, prev, pager, next, jumper"
              background
            />
          </el-card>
        </el-space>

        <el-dialog v-model="dialogVisible" title="el-dialog" width="420px" destroy-on-close>
          <p>v-model 控制显示；点遮罩可关闭（默认）。</p>
          <template #footer>
            <el-button @click="dialogVisible = false">取消</el-button>
            <el-button type="primary" @click="dialogVisible = false">确定</el-button>
          </template>
        </el-dialog>
      </el-tab-pane>

      <el-tab-pane label="标签与 CSS 变量（速查）" name="ref">
        <p class="ref-intro">
          下列内容由 <code>src/data/elementPlusReference.js</code> 维护，与演示区解耦；官方完整列表见
          <a href="https://element-plus.org/zh-CN/component/button.html" target="_blank" rel="noopener noreferrer">组件文档</a>
          与
          <a href="https://element-plus.org/zh-CN/guide/theming.html" target="_blank" rel="noopener noreferrer">主题 / CSS 变量</a>。
        </p>

        <h3 class="ref-h3">全局主题变量（节选）</h3>
        <el-table :data="globalThemeCssVars" border size="small" class="ref-table">
          <el-table-column prop="name" label="CSS 变量" min-width="220">
            <template #default="{ row }">
              <code>{{ row.name }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="note" label="含义" />
        </el-table>

        <h3 class="ref-h3">常用组件：标签、根节点提示、Props、相关 CSS 变量</h3>
        <el-table :data="elementPlusComponents" border stripe class="ref-table" size="small">
          <el-table-column prop="tag" label="组件标签" width="200">
            <template #default="{ row }">
              <code>{{ row.tag }}</code>
            </template>
          </el-table-column>
          <el-table-column prop="rootHint" label="渲染/结构提示" min-width="200" />
          <el-table-column label="常见 Props" min-width="260">
            <template #default="{ row }">
              <span class="prop-cell">{{ formatProps(row.props) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="相关 CSS 变量" min-width="220">
            <template #default="{ row }">
              <template v-if="row.cssVars?.length">
                <span class="var-cell">{{ row.cssVars.join('、') }}</span>
              </template>
              <span v-else class="muted">—</span>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
.ep-page {
  max-width: 960px;
  margin: 0 auto;
  text-align: left;
  padding: 0 0.25rem 1rem;
}

.ep-tabs {
  margin-top: 0.75rem;
}

.ref-intro {
  margin: 0 0 1rem;
  font-size: 0.9rem;
  color: #64748b;
  line-height: 1.55;
}

.ref-h3 {
  margin: 1.25rem 0 0.5rem;
  font-size: 1rem;
}

.ref-table {
  width: 100%;
}

.prop-cell,
.var-cell {
  font-size: 0.8rem;
  line-height: 1.45;
  word-break: break-word;
}

.muted {
  color: #94a3b8;
}

.container-tip {
  margin: 0 0 0.75rem;
  font-size: 0.85rem;
  color: #64748b;
  line-height: 1.55;
}

.container-demo-wrap {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--el-border-color);
}

/* 总高度在这里控制；整页布局时可改为 height: 100vh + #app { height: 100% } */
.demo-shell {
  height: 220px;
  max-width: 100%;
}

.demo-hf {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-fill-color-light);
  font-size: 0.8rem;
}

.demo-aside {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-fill-color);
  font-size: 0.8rem;
  text-align: center;
}

.demo-main {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-bg-color);
  font-size: 0.85rem;
  color: var(--el-text-color-secondary);
}
</style>
