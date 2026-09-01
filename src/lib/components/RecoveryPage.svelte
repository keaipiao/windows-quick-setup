<script lang="ts">
  import Icon from './Icon.svelte';
  import RestoreConfirmDialog from './RestoreConfirmDialog.svelte';
  import type { Snapshot } from '../contracts';

  export let snapshots: Snapshot[] = [];
  export let restore: (snapshot: Snapshot) => void;
  export let restoreDefault: () => void;

  let selectedSnapshot: Snapshot | null = null;
  let confirmation: 'snapshot' | 'default' | null = null;

  function requestSnapshotRestore() {
    confirmation = 'snapshot';
  }

  function requestDefaultRestore() {
    confirmation = 'default';
  }

  function confirmRestore() {
    if (confirmation === 'snapshot' && selectedSnapshot) restore(selectedSnapshot);
    if (confirmation === 'default') restoreDefault();
    confirmation = null;
  }
</script>

<div class="page recovery-page">
  {#if selectedSnapshot}
    <header class="detail-header">
      <button class="back-button" aria-label="返回恢复快照" onclick={() => (selectedSnapshot = null)}><Icon name="arrow-left" size={20} /></button>
      <div><p class="eyebrow">SNAPSHOT DETAIL</p><h1>快照详情</h1></div>
    </header>
    <section class="snapshot-detail-card">
      <div class="detail-icon"><Icon name="archive" size={27} /></div>
      <div class="detail-copy"><span class="success-label"><Icon name="check" size={14} /> 可恢复</span><h2>{selectedSnapshot.label}</h2><p>{selectedSnapshot.createdAt} · {selectedSnapshot.settingCount} 个设置目标</p></div>
      <button class="primary-button" onclick={requestSnapshotRestore}><Icon name="play" size={17} /> 开始执行</button>
    </section>
    <section class="detail-list-card"><div class="section-heading"><h2>包含的设置</h2><span>本次应用前保存的实际状态</span></div><div class="detail-summary"><Icon name="info" size={18} /><span>{selectedSnapshot.summary}。恢复后会逐项读取并验证，不会创建新的用户可见快照。</span></div></section>
  {:else}
    <header class="page-header"><div><p class="eyebrow">SAFE BY DESIGN</p><h1>恢复快照</h1><p class="page-subtitle">每次应用前保存的系统状态，都可以在这里找回</p></div></header>
    <section class="default-restore-card"><div class="default-icon"><Icon name="shield" size={26} /></div><div><h2>恢复 Windows 默认</h2><p>按当前 Windows 版本的可验证基线恢复默认行为</p></div><button class="outline-danger" onclick={requestDefaultRestore}><Icon name="refresh" size={17} /> 恢复默认</button></section>
    <div class="section-heading recovery-heading"><h2>可用快照</h2><span>{snapshots.length} 个成功应用前的恢复点</span></div>
    <div class="timeline">
      {#each snapshots as snapshot, index}
        <article class="timeline-item"><div class="timeline-rail"><span class="timeline-dot"></span>{#if index < snapshots.length - 1}<span class="timeline-line"></span>{/if}</div><div class="timeline-content"><div class="timeline-meta"><span>{snapshot.createdAt}</span><span class="success-label"><Icon name="check" size={14} /> 可恢复</span></div><div class="snapshot-row"><div class="snapshot-row-icon"><Icon name="archive" size={22} /></div><div><h3>{snapshot.label}</h3><p>{snapshot.settingCount} 个设置目标 · {snapshot.summary}</p></div><button class="restore-button" onclick={() => (selectedSnapshot = snapshot)}>查看快照详情 <Icon name="arrow" size={17} /></button></div></div></article>
      {/each}
    </div>
  {/if}
</div>

{#if confirmation}
  <RestoreConfirmDialog kind={confirmation} snapshot={selectedSnapshot} cancel={() => (confirmation = null)} confirm={confirmRestore} />
{/if}
