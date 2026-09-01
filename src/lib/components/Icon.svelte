<script lang="ts">
  export let name: string;
  export let size = 22;
  export let strokeWidth = 1.8;
</script>

<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={strokeWidth} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if name === 'home'}<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>
  {:else if name === 'settings'}<path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.5-2.5l.1-.1A1.8 1.8 0 0 0 3.3 12H3a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 1.3-3.1l-.1-.1a1.8 1.8 0 1 1 2.5-2.5l.1.1A1.8 1.8 0 0 0 10.1 1.5h.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.5 2.5l-.1.1A1.8 1.8 0 0 0 20.7 8h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.4Z"/>
  {:else if name === 'history'}<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l3 2"/>
  {:else if name === 'menu'}<path d="M4 6h16M4 12h16M4 18h10"/>
  {:else if name === 'tray'}<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>
  {:else if name === 'windows'}<path d="M3 5.2 10 4v7H3zM12 3.7 21 2v9h-9zM3 13h7v7l-7-1.2zM12 13h9v9l-9-1.7z"/>
  {:else if name === 'search'}<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.2 4.2"/>
  {:else if name === 'stack'}<rect x="4" y="4" width="13" height="13" rx="1.5"/><path d="M8 20h11V9"/>
  {:else if name === 'widgets'}<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>
  {:else if name === 'tabs'}<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M8 5V3M16 5V3"/>
  {:else if name === 'refresh'}<path d="M20 11a8 8 0 0 0-14-5L4 8"/><path d="M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2"/><path d="M20 20v-4h-4"/>
  {:else if name === 'shield'}<path d="M12 3 20 6v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6z"/><path d="m9 12 2 2 4-4"/>
  {:else if name === 'bolt'}<path d="m13 2-9 12h7l-1 8 9-12h-7z"/>
  {:else if name === 'display'}<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>
  {:else if name === 'moon'}<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>
  {:else if name === 'power'}<path d="M12 2v10M6.3 5.8a8 8 0 1 0 11.4 0"/>
  {:else if name === 'clock'}<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>
  {:else if name === 'spark'}<path d="m12 2 1.4 6.6L20 10l-6.6 1.4L12 18l-1.4-6.6L4 10l6.6-1.4zM19 17v5M21.5 19.5h-5"/>
  {:else if name === 'check'}<path d="m5 12 4.5 4.5L19 7"/>
  {:else if name === 'arrow'}<path d="m9 18 6-6-6-6"/>
  {:else if name === 'arrow-left'}<path d="m15 18-6-6 6-6"/>
  {:else if name === 'info'}<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>
  {:else if name === 'warning'}<path d="m12 3 9 17H3z"/><path d="M12 9v4M12 16h.01"/>
  {:else if name === 'archive'}<path d="M4 5h16v4H4zM6 9v10h12V9M9 13h6"/>
  {:else if name === 'play'}<path d="m9 6 9 6-9 6z"/>
  {:else if name === 'close'}<path d="m6 6 12 12M18 6 6 18"/>
  {:else if name === 'chevron'}<path d="m9 6 6 6-6 6"/>
  {:else}<circle cx="12" cy="12" r="8"/>{/if}
</svg>
