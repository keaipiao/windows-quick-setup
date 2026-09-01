<script lang="ts">
  import Icon from './Icon.svelte';
  import type { ApplyLogEntry, ApplyResult } from '../contracts';

  export let isRunning = true;
  export let progress = 0;
  export let logs: ApplyLogEntry[] = [];
  export let result: ApplyResult | null = null;
  export let restore: () => void;
  export let navigate: (page: 'overview' | 'settings' | 'recovery') => void;

  function stateLabel(state: ApplyLogEntry['state']) {
    return { pending: '等待处理', applying: '正在应用', verifying: '正在验证', completed: '已完成', failed: '失败' }[state];
  }
</script>

<div class="page apply-page">
  <header class="page-header apply-header"><div><p class="eyebrow">ONE FLOW · FULLY REVERSIBLE</p><h1>{isRunning ? '正在应用设置' : result?.status === 'success' ? '设置已应用' : result?.status === 'partial' ? '部分设置已应用' : '应用失败'}</h1><p class="page-subtitle">{isRunning ? '请保持应用打开，系统正在逐项验证目标状态' : '你可以继续调整设置，或随时恢复应用前的状态'}</p></div>{#if isRunning}<span class="running-mark"><span></span> 操作进行中</span>{/if}</header>

  {#if isRunning}
    <section class="progress-card"><div class="progress-top"><div><span class="progress-kicker">当前进度</span><strong>{progress}%</strong></div><span class="progress-stage">{logs.find((log) => log.state === 'applying' || log.state === 'verifying') ? '正在检查系统响应' : '准备中'}</span></div><div class="progress-track"><span style={`width: ${progress}%`}></span></div><p>快照已安全保存 · 不会执行真实系统修改（预览模式）</p></section>
  {:else}
    <section class="result-card"><div class:partial={result?.status === 'partial'} class:failed={result?.status === 'failed'} class="result-icon"><Icon name={result?.status === 'success' ? 'check' : result?.status === 'partial' ? 'warning' : 'close'} size={35} strokeWidth={2.3} /></div><div><span class="progress-kicker">应用结果</span><h2>{result?.status === 'success' ? '所有目标都已验证' : result?.status === 'partial' ? '部分目标需要处理' : '没有目标完成验证'}</h2><p>{result?.completedCount ?? 0} / {result?.totalCount ?? 0} 个设置已完成。应用前快照仍然可用。</p></div><div class="result-actions"><button class="secondary-button" onclick={restore}><Icon name="history" size={17} /> 恢复应用前状态</button><button class="primary-button" onclick={() => navigate('overview')}>返回概览</button></div></section>
  {/if}

  <section class="operation-section"><div class="section-heading"><h2>操作记录</h2><span>{logs.length} 项设置</span></div><div class="operation-list"><div class="operation-row snapshot-log"><span class="operation-icon"><Icon name="archive" size={19} /></span><div><strong>应用前快照</strong><small>已保存，可用于恢复</small></div><span class="row-state complete"><Icon name="check" size={15} /> 已完成</span></div>{#each logs as log}<div class="operation-row"><span class="operation-icon"><Icon name={log.icon} size={19} /></span><div><strong>{log.label}</strong>{#if log.detail}<small>{log.detail}</small>{/if}</div><span class:complete={log.state === 'completed'} class:active-state={log.state === 'applying' || log.state === 'verifying'} class="row-state">{#if log.state === 'completed'}<Icon name="check" size={15} />{:else if log.state === 'applying' || log.state === 'verifying'}<span class="state-spinner"></span>{/if} {stateLabel(log.state)}</span></div>{/each}</div></section>
  {#if !isRunning}<div class="preview-note"><Icon name="info" size={16} /> 这是首轮预览，当前流程使用 mock 数据，不会修改你的 Windows 设置。</div>{/if}
</div>
