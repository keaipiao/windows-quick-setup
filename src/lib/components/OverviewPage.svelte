<script lang="ts">
  import Icon from './Icon.svelte';
  import type { SettingDefinition, Snapshot } from '../contracts';

  export let settings: SettingDefinition[] = [];
  export let snapshots: Snapshot[] = [];
  export let navigate: (page: 'settings' | 'recovery') => void;
  export let applyAll: () => void;

  const visibleSettings = () => settings
    .filter((setting) => !['search', 'task-view', 'widgets', 'screen-timeout', 'sleep-timeout', 'hibernate'].includes(setting.id))
    .map((setting) => {
      if (setting.id === 'taskbar-position') {
        return { ...setting, title: '任务栏布局', value: '开始按钮左对齐，隐藏搜索/任务视图/小组件' };
      }
      if (setting.id === 'power-mode') {
        return { ...setting, title: '电源与睡眠', value: '最佳性能、永不关闭、不睡眠/休眠' };
      }
      return setting;
    });
</script>

<div class="page overview-page">
  <header class="page-header">
    <div><p class="eyebrow">WINDOWS QUICK SETUP <span>·</span> 首轮预览</p><h1>概览</h1><p class="page-subtitle">快速查看系统设置目标、当前状态和最近恢复点</p></div>
    <button class="secondary-button" onclick={() => window.location.reload()}><Icon name="refresh" size={18} /> 重新读取状态</button>
  </header>

  <section class="hero-card">
    <div class="hero-check"><Icon name="check" size={36} strokeWidth={2.4} /></div>
    <div class="hero-copy"><p>准备应用你的设置</p><strong>9 个设置目标</strong><span>8 个设置组 · 所有修改都会先生成快照</span></div>
    <div class="hero-illustration"><div class="glass-window"><div></div><div></div><div></div><div></div><Icon name="shield" size={42} /></div><div class="orb orb-one"></div><div class="orb orb-two"></div><div class="leaf leaf-one">◒</div><div class="leaf leaf-two">◓</div></div>
  </section>

  <div class="overview-grid">
    <section>
      <div class="section-heading"><h2>设置状态</h2><span>具体目标和风险说明在“系统设置”中确认</span></div>
      <div class="status-list">
        {#each visibleSettings() as setting}
          <button class="status-row" onclick={() => navigate('settings')}>
            <span class="row-icon"><Icon name={setting.icon} size={23} /></span><span class="row-copy"><strong>{setting.title}</strong><small>目标：{setting.value}</small></span><span class:configured={setting.id === 'tray-icons' || setting.id === 'windows-update'} class="status-pill">{setting.id === 'tray-icons' || setting.id === 'windows-update' ? '已配置' : '未应用'}</span><Icon name="chevron" size={18} />
          </button>
        {/each}
      </div>
    </section>

    <aside class="overview-side">
      <div class="section-heading"><h2>最近快照</h2></div>
      <button class="snapshot-card" onclick={() => navigate('recovery')}>
        <div class="snapshot-art"><div class="snapshot-glass"><Icon name="history" size={31} /></div><span class="tiny-orb"></span></div>
        <div class="snapshot-body"><div class="snapshot-title"><span class="snapshot-icon"><Icon name="archive" size={20} /></span><strong>{snapshots[0]?.label ?? '应用前快照'}</strong></div><p>{snapshots[0]?.createdAt ?? '今天 10:24'} · {snapshots[0]?.settingCount ?? 9} 个目标</p><span class="text-link">查看快照详情 <Icon name="chevron" size={15} /></span></div>
      </button>
      <div class="quick-card"><div class="quick-icon"><Icon name="spark" size={24} /></div><h3>让系统更符合你的习惯</h3><p>应用目标前会自动生成新的恢复快照</p><button class="primary-button" onclick={applyAll}><Icon name="spark" size={17} /> 应用全部目标</button></div>
    </aside>
  </div>
</div>
