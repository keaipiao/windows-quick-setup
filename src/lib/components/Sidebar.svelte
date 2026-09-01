<script lang="ts">
  import Icon from './Icon.svelte';
  import type { Page } from '../contracts';

  export let active: Page = 'overview';
  export let navigate: (page: Page) => void;

  const links: { page: Page; label: string; icon: string }[] = [
    { page: 'overview', label: '概览', icon: 'home' },
    { page: 'settings', label: '系统设置', icon: 'settings' },
    { page: 'recovery', label: '恢复快照', icon: 'history' }
  ];
</script>

<aside class="sidebar" aria-label="主导航">
  <div class="brand">
    <div class="brand-mark" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
    <span>Windows Quick Setup</span>
  </div>

  <nav class="nav-list">
    {#each links as link}
      <button class:active={active === link.page} class="nav-item" aria-current={active === link.page ? 'page' : undefined} onclick={() => navigate(link.page)}>
        <Icon name={link.icon} size={24} />
        <span>{link.label}</span>
      </button>
    {/each}
  </nav>

  <div class="sidebar-art" aria-hidden="true"></div>
  <div class="sidebar-bottom">
    <button class="soft-link"><Icon name="spark" size={20} /> 帮助与反馈</button>
    <button class="soft-link"><Icon name="info" size={20} /> 关于</button>
    <div class="build-note">PREVIEW BUILD <span>0.1.0</span></div>
  </div>
</aside>
