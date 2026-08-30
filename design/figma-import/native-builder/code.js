const SCREEN_NAME = 'P01 · 概览 · v6 · Native UI';
const SCREEN_P02_NAME = 'P02 · 系统设置 · v15 · Native UI';
const SCREEN_P03_NAME = 'P03 · 恢复快照 · v5 · Native UI';
const SCREEN_P03_DETAIL_NAME = 'P03 · 快照详情 · v3 · Native UI';
const SCREEN_P03_CONFIRM_NAME = 'P03 · 恢复快照确认 · v1 · Native UI';
const SCREEN_P03_DEFAULT_CONFIRM_NAME = 'P03 · 恢复 Windows 默认确认 · v1 · Native UI';
const SCREEN_P04_NAME = 'P04 · 应用进度 · v8 · Native UI';
const SCREEN_P04_SUCCESS_NAME = 'P04 · 应用结果 · 成功 · v1 · Native UI';
const SCREEN_P04_PARTIAL_NAME = 'P04 · 应用结果 · 部分成功 · v1 · Native UI';
const SCREEN_P04_FAILURE_NAME = 'P04 · 应用结果 · 失败 · v2 · Native UI';
const SCREEN_P04_VERIFY_FAILURE_NAME = 'P04 · 应用结果 · 验证失败 · v1 · Native UI';
const SCREEN_P04_RESTART_NAME = 'P04 · 应用结果 · 需要重启 · v2 · Native UI';
const SCREEN_P04_RESTORE_CONFIRM_NAME = 'P04 · 恢复应用前状态确认 · v3 · Native UI';
const SCREEN_P05_RISK_NAME = 'P05 · 高风险设置确认 · v5 · Native UI';
const GENERATED_PREFIX = 'WQS Native ·';
const REFERENCE_FRAME_NAMES = Object.freeze({
  p01: 'P01 · Overview · v6 · Pixel Reference',
  p02: 'P02 · System Settings · v15 · Pixel Reference',
  p03List: 'P03 · Recovery List · v5 · Pixel Reference',
  p03Detail: 'P03 · Snapshot Detail · v3 · Pixel Reference',
  p03Confirm: 'P03 · Recovery Snapshot Confirm · v1 · Pixel Reference',
  p03DefaultConfirm: 'P03 · Windows Default Confirm · v1 · Pixel Reference',
  p04Apply: 'P04 · Applying · v8 · Pixel Reference',
  p04Success: 'P04 · Success · v1 · Pixel Reference',
  p04Partial: 'P04 · Partial Applied · v1 · Pixel Reference',
  p04Failure: 'P04 · Application Failure · v2 · Pixel Reference',
  p04VerifyFailure: 'P04 · Verification Failure · v1 · Pixel Reference',
  p04Restart: 'P04 · Restart Windows Required · v2 · Pixel Reference',
  p04Restore: 'P04 · Restore Before State · v3 · Pixel Reference',
  p05: 'P05 · High-risk Confirmation · v5 · Pixel Reference'
});
const REFERENCE_SOURCE_NAMES = Object.freeze({
  [REFERENCE_FRAME_NAMES.p01]: 'overview-v6-soft-material.png',
  [REFERENCE_FRAME_NAMES.p02]: 'settings-v15-soft-material.png',
  [REFERENCE_FRAME_NAMES.p03List]: 'recovery-v5-soft-material.png',
  [REFERENCE_FRAME_NAMES.p03Detail]: 'recovery-detail-v3-soft-material.png',
  [REFERENCE_FRAME_NAMES.p03Confirm]: 'recovery-confirm-v1-soft-material.png',
  [REFERENCE_FRAME_NAMES.p03DefaultConfirm]: 'recovery-default-confirm-v1-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Apply]: 'apply-v8-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Success]: 'apply-success-v1-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Partial]: 'apply-partial-v1-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Failure]: 'apply-failure-v2-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04VerifyFailure]: 'apply-verify-failure-v1-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Restart]: 'apply-restart-v2-soft-material.png',
  [REFERENCE_FRAME_NAMES.p04Restore]: 'apply-restore-confirm-v3-soft-material.png',
  [REFERENCE_FRAME_NAMES.p05]: 'risk-dialog-v5-soft-material.png'
});
// P04 records use the rhythm from the approved high-fidelity result references.
// Keep the viewport shorter than the complete record set so the list visibly owns
// the scrollbar and the last visible row never touches the window edge.
const APPLY_ROW_HEIGHT = 58;
const APPLY_STATUS_Y = Math.floor((APPLY_ROW_HEIGHT - 32) / 2);
const APPLY_PROGRESS_RECORDS_HEIGHT = 546;
const APPLY_RESULT_RECORDS_HEIGHT = 536;
const APPLY_STATUS_X = 870;
const APPLY_EXPAND_X = 1068;

const C = {
  canvas: '#F7F9FF',
  sidebar: '#F4F7FF',
  content: '#FBFCFF',
  white: '#FFFFFF',
  navy: '#10245A',
  text: '#111C3D',
  secondary: '#5D6B91',
  tertiary: '#8792AD',
  border: '#DCE4F2',
  borderSoft: '#E8EDF6',
  blue: '#1758FF',
  blueDeep: '#164BDD',
  blueSoft: '#EAF1FF',
  green: '#258A3D',
  greenSoft: '#E7F6E8',
  orange: '#E66A29',
  orangeSoft: '#FFF0E8',
  neutralSoft: '#F0F2F7',
  neutralText: '#5D6B91',
  illustration: '#DDE6FF'
};

let fontFamily = 'Noto Sans SC';
let regularStyle = 'Regular';
let mediumStyle = 'Medium';
let boldStyle = 'Bold';

function rgb(hex) {
  const value = hex.replace('#', '');
  const n = value.length === 3
    ? value.split('').map((x) => x + x).join('')
    : value;
  return {
    r: parseInt(n.slice(0, 2), 16) / 255,
    g: parseInt(n.slice(2, 4), 16) / 255,
    b: parseInt(n.slice(4, 6), 16) / 255
  };
}

function rgba(hex, a = 1) {
  return { ...rgb(hex), a };
}

function solid(hex, opacity = 1) {
  return { type: 'SOLID', color: rgb(hex), opacity };
}

function gradient(start, end, startOpacity = 1, endOpacity = 1, angle = 'diagonal') {
  const handles = angle === 'vertical'
    ? [{ x: 0.5, y: 0 }, { x: 0.5, y: 1 }]
    : [{ x: 0, y: 0 }, { x: 1, y: 1 }];
  return {
    type: 'GRADIENT_LINEAR',
    gradientHandlePositions: handles,
    gradientStops: [
      { position: 0, color: rgba(start, startOpacity) },
      { position: 1, color: rgba(end, endOpacity) }
    ]
  };
}

function shadow(color = '#7284B6', opacity = 0.16, y = 7, blur = 18, spread = 0) {
  return [{
    type: 'DROP_SHADOW',
    color: rgba(color, opacity),
    offset: { x: 0, y },
    radius: blur,
    spread,
    visible: true,
    blendMode: 'NORMAL'
  }];
}

function frame(parent, name, x, y, w, h, fill = null, options = {}) {
  const node = figma.createFrame();
  node.name = name;
  node.resize(w, h);
  parent.appendChild(node);
  node.x = x;
  node.y = y;
  node.fills = fill
    ? (Array.isArray(fill) ? fill : (typeof fill === 'string' ? [solid(fill)] : [fill]))
    : [];
  if (options.stroke) {
    node.strokes = [solid(options.stroke, options.strokeOpacity ?? 1)];
    node.strokeWeight = options.strokeWeight ?? 1;
    node.strokeAlign = 'INSIDE';
  } else {
    node.strokes = [];
  }
  node.cornerRadius = options.radius ?? 0;
  node.clipsContent = options.clipsContent ?? false;
  if (options.opacity !== undefined) node.opacity = options.opacity;
  if (options.effects) node.effects = options.effects;
  if (options.rotation !== undefined) node.rotation = options.rotation;
  return node;
}

function text(parent, name, value, x, y, w, h, size, color = C.text, style = regularStyle, options = {}) {
  const node = figma.createText();
  node.name = name;
  parent.appendChild(node);
  node.fontName = { family: fontFamily, style };
  node.characters = value;
  node.fontSize = size;
  node.fills = [solid(color, options.opacity ?? 1)];
  node.textAutoResize = 'NONE';
  node.resize(w, h);
  node.x = x;
  node.y = y;
  node.textAlignHorizontal = options.align ?? 'LEFT';
  node.textAlignVertical = options.valign ?? 'CENTER';
  if (options.lineHeight) node.lineHeight = { unit: 'PIXELS', value: options.lineHeight };
  if (options.letterSpacing) node.letterSpacing = { unit: 'PIXELS', value: options.letterSpacing };
  if (options.rotation !== undefined) node.rotation = options.rotation;
  return node;
}

const ICON = {
  home: '<path d="M7 20V10.5L16 4l9 6.5V20H7Z"/><path d="M13 20v-6h6v6"/>',
  menu: '<path d="M6 8h20M6 14h20M6 20h14"/>',
  history: '<path d="M6 12a10 10 0 1 0 3-7"/><path d="M6 5v6h6"/><path d="M16 9v6l4 2"/>',
  reload: '<path d="M24 10a9 9 0 0 0-15-2L6 11"/><path d="M6 5v6h6"/><path d="M8 18a9 9 0 0 0 15-2l3-3"/><path d="M26 19v-6h-6"/>',
  menuBox: '<rect x="6" y="5" width="20" height="20" rx="2"/><path d="M11 11h10M11 16h10M11 21h6"/>',
  tray: '<circle cx="16" cy="15" r="6"/><circle cx="16" cy="15" r="2"/><path d="M16 5v3M16 22v3M6 15H3M29 15h-3"/>',
  taskbar: '<rect x="6" y="9" width="20" height="13" rx="1"/><path d="M10 5h12M11 26h10"/>',
  altTab: '<rect x="5" y="7" width="22" height="18" rx="2"/><path d="M9 11h14M9 15h10M9 19h7"/>',
  update: '<path d="M25 11a9 9 0 0 0-16-2L6 12"/><path d="M6 6v6h6"/><path d="M7 20a9 9 0 0 0 16-2l3-3"/><path d="M26 25v-6h-6"/>',
  power: '<rect x="7" y="11" width="18" height="12" rx="2"/><path d="M11 7v4M21 7v4M12 27h8"/>',
  shield: '<path d="M16 4 26 8v7c0 7-4.7 11.4-10 14-5.3-2.6-10-7-10-14V8l10-4Z"/><path d="M16 12v6M16 21v.2"/>',
  clock: '<circle cx="16" cy="16" r="11"/><path d="M16 10v7l5 3"/>',
  snapshot: '<rect x="8" y="6" width="16" height="22" rx="2"/><path d="M12 3h8M12 12h8M12 17h8M12 22h5"/>',
  sparkle: '<path d="M16 4l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z"/><path d="m25 5 .8 2.2L28 8l-2.2.8L25 11l-.8-2.2L22 8l2.2-.8L25 5Z"/>',
  arrow: '<path d="m12 7 8 9-8 9"/>',
  info: '<circle cx="16" cy="16" r="11"/><path d="M16 14v7M16 10v.2"/>',
  check: '<path d="m7 17 6 6 12-14"/>',
  window: '<rect x="5" y="6" width="22" height="19" rx="2"/><path d="M5 11h22M10 8.5h.2M14 8.5h.2"/>',
  tile: '<rect x="5" y="5" width="10" height="10" rx="1"/><rect x="17" y="5" width="10" height="10" rx="1"/><rect x="5" y="17" width="10" height="10" rx="1"/><rect x="17" y="17" width="10" height="10" rx="1"/>'
  ,chevronDown: '<path d="m8 12 8 8 8-8"/>'
  ,warning: '<path d="M16 4 28 26H4L16 4Z"/><path d="M16 11v7M16 22v.2"/>'
  ,arrowLeft: '<path d="M24 16H8M14 8l-8 8 8 8"/>'
  ,search: '<circle cx="14" cy="14" r="8"/><path d="m20 20 7 7"/>'
};

function icon(parent, name, type, x, y, size = 28, color = C.navy, options = {}) {
  const svg = `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICON[type] || ICON.info}</g></svg>`;
  const node = figma.createNodeFromSvg(svg);
  node.name = name;
  node.resize(size, size);
  parent.appendChild(node);
  node.x = x;
  node.y = y;
  if (options.opacity !== undefined) node.opacity = options.opacity;
  if (options.rotation !== undefined) node.rotation = options.rotation;
  return node;
}

function vectorSvg(parent, name, x, y, w, h, svgBody, options = {}) {
  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${svgBody}</svg>`;
  const node = figma.createNodeFromSvg(svg);
  node.name = name;
  node.resize(w, h);
  parent.appendChild(node);
  node.x = x;
  node.y = y;
  if (options.opacity !== undefined) node.opacity = options.opacity;
  return node;
}

function findReferenceImageNode(referenceFrameName) {
  const referencePages = figma.root.children.filter((item) => item.type === 'PAGE');
  const inspectedPages = [];
  const inspectedNames = [];
  const sourceName = REFERENCE_SOURCE_NAMES[referenceFrameName];
  const matches = [];
  for (const page of referencePages) {
    inspectedPages.push(`${page.name} [${page.children.length} 个顶层图层]`);
    const roots = page.children.filter((item) => item.name === referenceFrameName);
    const descendants = page.findAll((node) => node.name === referenceFrameName);
    const sourceRoots = sourceName
      ? page.findAll((node) => node.name === sourceName)
      : [];
    for (const root of [...roots, ...descendants, ...sourceRoots]) {
      const candidates = [root];
      if ('findAll' in root) candidates.push(...root.findAll(() => true));
      const imageNode = candidates.find((node) => {
        let fills = [];
        try { fills = node.fills; } catch { return false; }
        return Array.isArray(fills) && fills.some((paint) => paint.type === 'IMAGE' && paint.imageHash);
      });
      if (imageNode) return imageNode;
    }
    if (sourceRoots.length) matches.push(`${page.name} / ${sourceName}`);
    inspectedNames.push(...page.children.slice(0, 24).map((node) => `${page.name} / ${node.name}`));
  }
  throw new Error(
    '找不到最终高保真原图资源：「' + referenceFrameName + '」；参考页图层：' +
      (inspectedNames.length ? inspectedNames.join(' | ') : '无顶层图层') +
      '；页面：' + (inspectedPages.length ? inspectedPages.join(' | ') : '无页面') +
      '；文件名匹配：' + (matches.length ? matches.join(' | ') : sourceName || '无')
  );
}

function addReferenceCrop(parent, name, referenceFrameName, x, y, w, h, sourceX, sourceY) {
  const viewport = frame(parent, GENERATED_PREFIX + ' ' + name + ' · exact raster crop', x, y, w, h, null, {
    clipsContent: true
  });
  const source = findReferenceImageNode(referenceFrameName);
  const raster = source.clone();
  raster.name = GENERATED_PREFIX + ' ' + name + ' · source raster';
  viewport.appendChild(raster);
  raster.x = -sourceX;
  raster.y = -sourceY;
  raster.locked = true;
  return viewport;
}

function addExactSidebarArt(parent, referenceFrameName) {
  return addReferenceCrop(parent, 'Sidebar illustration', referenceFrameName, 0, 344, 279, 680, 0, 344);
}

function addExactHeroArt(parent, x, y, w, h, referenceFrameName, sourceX, sourceY) {
  return addReferenceCrop(parent, 'Hero illustration', referenceFrameName, x, y, w, h, sourceX, sourceY);
}

function addExactSnapshotArt(parent, x, y, w, h, referenceFrameName, sourceX, sourceY) {
  return addReferenceCrop(parent, 'Snapshot illustration', referenceFrameName, x, y, w, h, sourceX, sourceY);
}

function sidebarReferenceForVariant() {
  // Every native screen uses the approved P01 v6 sidebar crop. This keeps the
  // illustration, glass object and embedded 3D plaques visually identical
  // across navigation, result and confirmation states.
  return REFERENCE_FRAME_NAMES.p01;
}

function addNavRow(parent, name, y, label, iconType, selected = false) {
  if (selected) {
    frame(parent, `${GENERATED_PREFIX} Nav · ${name} · selected background`, 16, y, 253, 60, C.blueSoft, { radius: 13 });
    frame(parent, `${GENERATED_PREFIX} Nav · ${name} · selected stripe`, 16, y, 5, 60, C.blue, { radius: 3 });
  }
  icon(parent, `${GENERATED_PREFIX} Nav · ${name} · icon`, iconType, 38, y + 16, 28, selected ? C.blue : C.navy);
  text(parent, `${GENERATED_PREFIX} Nav · ${name} · label`, label, 80, y + 1, 165, 58, 16, selected ? C.blue : C.text, selected ? boldStyle : mediumStyle);
}

function addStatusPill(parent, x, y, label, configured) {
  return frame(parent, `${GENERATED_PREFIX} Status · ${label}`, x, y, 86, 32, configured ? C.greenSoft : C.neutralSoft, { radius: 16 });
}

function addSettingRow(parent, index, y, title, description, iconType, status, warning = false) {
  // This helper is used inside the P01 settings card; keep every child relative to that card.
  // The card row is 76px high. Stack the title/description around the row
  // center and align the status controls to the same vertical center line.
  icon(parent, `${GENERATED_PREFIX} Setting ${index} · icon`, iconType, 27, y + 23, 30, C.navy);
  text(parent, `${GENERATED_PREFIX} Setting ${index} · title`, title, 80, y + 12, 420, 28, 17, C.text, mediumStyle);
  if (warning) icon(parent, `${GENERATED_PREFIX} Setting ${index} · warning`, 'info', 80 + Math.min(360, title.length * 17 + 10), y + 17, 18, C.orange);
  text(parent, `${GENERATED_PREFIX} Setting ${index} · description`, description, 80, y + 38, 470, 24, 14, C.secondary, regularStyle);
  const configured = status === '已配置';
  const pill = addStatusPill(parent, 584, y + 22, status, configured);
  text(parent, `${GENERATED_PREFIX} Setting ${index} · status label`, status, 584, y + 22, 86, 32, 14, configured ? C.green : C.neutralText, mediumStyle, { align: 'CENTER' });
  icon(parent, `${GENERATED_PREFIX} Setting ${index} · disclosure`, 'arrow', 682, y + 25, 26, C.navy);
  if (index < 8) frame(parent, `${GENERATED_PREFIX} Setting ${index} · divider`, 19, y + 75, 685, 1, C.borderSoft);
  return { pill };
}

function addSelectControl(parent, name, x, y, w, label) {
  const box = frame(parent, `${GENERATED_PREFIX} P02 · ${name} · select`, x, y, w, 40, C.white, {
    radius: 10,
    stroke: C.border,
    strokeWeight: 1
  });
  text(box, `${GENERATED_PREFIX} P02 · ${name} · value`, label, 16, 0, w - 52, 40, 15, C.navy, regularStyle);
  icon(box, `${GENERATED_PREFIX} P02 · ${name} · chevron`, 'chevronDown', w - 35, 8, 24, C.navy);
  return box;
}

function addSegmentedControl(parent, name, x, y, w, labels, selectedIndex) {
  const box = frame(parent, `${GENERATED_PREFIX} P02 · ${name} · segmented`, x, y, w, 40, C.white, {
    radius: 10,
    stroke: C.border,
    strokeWeight: 1
  });
  const itemWidth = w / labels.length;
  labels.forEach((label, index) => {
    const selected = index === selectedIndex;
    frame(box, `${GENERATED_PREFIX} P02 · ${name} · option ${index + 1} surface`, index * itemWidth, 0, itemWidth, 40, selected ? C.blueSoft : null, {
      radius: selected ? 9 : 0,
      stroke: selected ? '#C8D8FF' : null,
      strokeWeight: 1
    });
    text(box, `${GENERATED_PREFIX} P02 · ${name} · option ${index + 1}`, label, index * itemWidth, 0, itemWidth, 40, 15, selected ? C.blue : C.navy, mediumStyle, { align: 'CENTER' });
  });
  return box;
}

function approximateTextWidth(value, fontSize = 17) {
  return [...value].reduce((total, character) => total + (character.charCodeAt(0) > 255 ? fontSize : fontSize * 0.56), 0);
}

function addSettingsScreenRow(parent, index, y, title, description, iconType, control, options = {}) {
  const rowX = options.x ?? 0;
  const rowWidth = options.width ?? 1093;
  const rowHeight = options.rowHeight ?? 72;
  const titleY = options.titleY ?? 8;
  const row = frame(parent, `${GENERATED_PREFIX} P02 · Setting ${index} · row`, rowX, y, rowWidth, rowHeight, C.white, {
    radius: 13,
    stroke: C.borderSoft,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.055, 3, 9)
  });
  icon(row, `${GENERATED_PREFIX} P02 · Setting ${index} · icon`, iconType, 24, Math.floor((rowHeight - 40) / 2), 40, C.navy);
  text(row, `${GENERATED_PREFIX} P02 · Setting ${index} · title`, title, 88, titleY, 690, 26, 17, C.text, mediumStyle);
  text(row, `${GENERATED_PREFIX} P02 · Setting ${index} · description`, description, 88, titleY + 26, 690, 22, 14, C.secondary, regularStyle);
  if (options.warning) {
    const warningX = Math.min(690 - 22, 88 + Math.ceil(approximateTextWidth(title)) + 12);
    icon(row, `${GENERATED_PREFIX} P02 · Setting ${index} · warning`, 'warning', warningX, titleY + 2, 22, C.orange);
  }
  if (typeof control === 'function') control(row);
  else if (control) row.appendChild(control);
  return row;
}

function addBlueStatusPill(parent, name, x, y, label) {
  const pill = frame(parent, `${GENERATED_PREFIX} P03 · ${name} · status`, x, y, 92, 38, C.blueSoft, {
    radius: 19,
    stroke: '#D5E1FF',
    strokeWeight: 1
  });
  text(pill, `${GENERATED_PREFIX} P03 · ${name} · status label`, label, 0, 0, 92, 38, 15, C.blue, mediumStyle, { align: 'CENTER' });
  return pill;
}

function addSnapshotIcon(parent, name, x, y) {
  const surface = frame(parent, `${GENERATED_PREFIX} P03 · ${name} · icon surface`, x, y, 54, 58, C.blueSoft, {
    radius: 10,
    stroke: '#D0DCF7',
    strokeWeight: 1
  });
  icon(surface, `${GENERATED_PREFIX} P03 · ${name} · document icon`, 'snapshot', 12, 9, 31, C.navy);
  const checkSurface = frame(surface, `${GENERATED_PREFIX} P03 · ${name} · check surface`, 34, 35, 19, 19, C.blue, {
    radius: 10,
    stroke: C.white,
    strokeWeight: 1
  });
  icon(checkSurface, `${GENERATED_PREFIX} P03 · ${name} · check icon`, 'check', 4, 4, 11, C.white);
  return surface;
}

function addSnapshotListRow(parent, index, y, timeLabel, detailLabel) {
  const row = frame(parent, `${GENERATED_PREFIX} P03 · Snapshot ${index} · row`, 344, y, 1093, 100, C.white, {
    radius: 13,
    stroke: C.borderSoft,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.055, 3, 9)
  });
  addSnapshotIcon(row, `Snapshot ${index}`, 28, 21);
  text(row, `${GENERATED_PREFIX} P03 · Snapshot ${index} · time`, timeLabel, 117, 15, 430, 30, 17, C.text, mediumStyle);
  text(row, `${GENERATED_PREFIX} P03 · Snapshot ${index} · detail`, detailLabel, 117, 48, 520, 28, 14, C.secondary, regularStyle);
  addBlueStatusPill(row, `Snapshot ${index}`, 690, 31, '已完成');
  const action = frame(row, `${GENERATED_PREFIX} P03 · Snapshot ${index} · restore button`, 860, 28, 200, 44, C.blue, {
    radius: 11,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(action, `${GENERATED_PREFIX} P03 · Snapshot ${index} · restore label`, '恢复此快照', 0, 0, 200, 44, 15, C.white, mediumStyle, { align: 'CENTER' });
  return row;
}

function addStaticValueBox(parent, name, x, y, w, label) {
  const box = frame(parent, `${GENERATED_PREFIX} P03 detail · ${name} · value`, x, y, w, 38, '#F7F8FC', {
    radius: 10,
    stroke: C.border,
    strokeWeight: 1
  });
  text(box, `${GENERATED_PREFIX} P03 detail · ${name} · value label`, label, 0, 0, w, 38, 15, C.secondary, regularStyle, { align: 'CENTER' });
  return box;
}

function addSnapshotDetailRow(parent, index, y, title, iconType, value) {
  const row = frame(parent, `${GENERATED_PREFIX} P03 detail · Setting ${index} · row`, 22, y, 1049, 65, C.white, {});
  icon(row, `${GENERATED_PREFIX} P03 detail · Setting ${index} · icon`, iconType, 28, 17, 32, C.navy);
  text(row, `${GENERATED_PREFIX} P03 detail · Setting ${index} · title`, title, 90, 0, 490, 65, 16, C.text, regularStyle);
  addStaticValueBox(row, `Setting ${index}`, 839, 13, 210, value);
  if (index < 9) frame(row, `${GENERATED_PREFIX} P03 detail · Setting ${index} · divider`, 0, 64, 1049, 1, C.borderSoft);
  return row;
}

function addApplyStatus(parent, name, x, y, status) {
  const complete = status === '已完成';
  const active = status === '正在应用' || status === '正在验证';
  const failed = status === '应用失败' || status === '验证失败' || status === '失败';
  const color = complete ? C.green : (failed ? C.orange : (active ? C.blue : '#9FB0D5'));
  const iconY = complete ? y + 5 : y + 4;
  if (complete) {
    const surface = frame(parent, `${GENERATED_PREFIX} P04 · ${name} · status icon`, x, iconY, 22, 22, C.greenSoft, {
      radius: 11,
      stroke: C.green,
      strokeWeight: 1
    });
    icon(surface, `${GENERATED_PREFIX} P04 · ${name} · status check`, 'check', 4, 4, 14, C.green);
  } else if (failed) {
    icon(parent, `${GENERATED_PREFIX} P04 · ${name} · status icon`, 'warning', x, iconY, 24, C.orange);
  } else {
    const ring = active
      ? `<circle cx="12" cy="12" r="9" fill="none" stroke="${color}" stroke-width="1.8" stroke-dasharray="4 3"/><path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="${C.blueDeep}" stroke-width="1.8" stroke-linecap="round"/>`
      : `<circle cx="12" cy="12" r="9" fill="none" stroke="${color}" stroke-width="1.6" stroke-dasharray="4 3"/>`;
    vectorSvg(parent, `${GENERATED_PREFIX} P04 · ${name} · status icon`, x, iconY, 24, 24, ring);
  }
  const fill = complete ? C.greenSoft : (failed ? C.orangeSoft : (active ? '#F1F6FF' : '#F4F6FA'));
  const stroke = complete ? '#D5EDD7' : (failed ? '#F3D8BF' : (active ? '#D8E4FF' : '#E2E7F0'));
  const pill = frame(parent, `${GENERATED_PREFIX} P04 · ${name} · status block`, x + 53, y, 128, 32, fill, {
    radius: 8,
    stroke,
    strokeWeight: 1
  });
  text(pill, `${GENERATED_PREFIX} P04 · ${name} · status label`, status, 0, 0, 128, 32, 15, complete ? C.green : (failed ? C.orange : (active ? C.blue : C.secondary)), mediumStyle, { align: 'CENTER' });
  return { pill };
}

function addApplyOperationRow(parent, index, y, title, iconType, status, snapshot = false) {
  const row = frame(parent, `${GENERATED_PREFIX} P04 · Operation ${index} · row`, 0, y, 1093, APPLY_ROW_HEIGHT, null, {});
  icon(row, `${GENERATED_PREFIX} P04 · Operation ${index} · icon`, iconType, 24, 13, 28, C.navy);
  if (snapshot) {
    const badge = frame(row, `${GENERATED_PREFIX} P04 · Operation ${index} · snapshot check surface`, 39, 28, 18, 18, C.greenSoft, {
      radius: 9,
      stroke: C.white,
      strokeWeight: 1
    });
    icon(badge, `${GENERATED_PREFIX} P04 · Operation ${index} · snapshot check`, 'check', 3, 3, 11, C.green);
  }
  text(row, `${GENERATED_PREFIX} P04 · Operation ${index} · label`, title, 78, 0, 700, APPLY_ROW_HEIGHT, 16, C.text, status === '正在应用' ? mediumStyle : regularStyle);
  addApplyStatus(row, `Operation ${index}`, APPLY_STATUS_X, APPLY_STATUS_Y, status);
  if (index < 10) frame(row, `${GENERATED_PREFIX} P04 · Operation ${index} · divider`, 18, APPLY_ROW_HEIGHT - 1, 1057, 1, C.borderSoft);
  return row;
}

function addApplySuccessOperationRow(parent, index, y, title, iconType, snapshot = false) {
  const row = frame(parent, `${GENERATED_PREFIX} P04 success · Operation ${index} · row`, 0, y, 1093, APPLY_ROW_HEIGHT, null, {});
  icon(row, `${GENERATED_PREFIX} P04 success · Operation ${index} · icon`, iconType, 24, 13, 28, C.navy);
  if (snapshot) {
    const badge = frame(row, `${GENERATED_PREFIX} P04 success · Operation ${index} · snapshot check surface`, 39, 28, 18, 18, C.greenSoft, {
      radius: 9,
      stroke: C.white,
      strokeWeight: 1
    });
    icon(badge, `${GENERATED_PREFIX} P04 success · Operation ${index} · snapshot check`, 'check', 3, 3, 11, C.green);
  }
  text(row, `${GENERATED_PREFIX} P04 success · Operation ${index} · label`, title, 78, 0, 700, APPLY_ROW_HEIGHT, 16, C.text, regularStyle);
  addApplyStatus(row, `Success Operation ${index}`, APPLY_STATUS_X, APPLY_STATUS_Y, '已完成');
  if (index < 10) frame(row, `${GENERATED_PREFIX} P04 success · Operation ${index} · divider`, 18, APPLY_ROW_HEIGHT - 1, 1057, 1, C.borderSoft);
  return row;
}

function addApplyPartialOperationRow(parent, index, y, title, iconType, status, snapshot = false) {
  const row = frame(parent, `${GENERATED_PREFIX} P04 partial · Operation ${index} · row`, 0, y, 1093, APPLY_ROW_HEIGHT, null, {});
  icon(row, `${GENERATED_PREFIX} P04 partial · Operation ${index} · icon`, iconType, 24, 13, 28, C.navy);
  if (snapshot) {
    const badge = frame(row, `${GENERATED_PREFIX} P04 partial · Operation ${index} · snapshot check surface`, 39, 28, 18, 18, C.greenSoft, {
      radius: 9,
      stroke: C.white,
      strokeWeight: 1
    });
    icon(badge, `${GENERATED_PREFIX} P04 partial · Operation ${index} · snapshot check`, 'check', 3, 3, 11, C.green);
  }
  text(row, `${GENERATED_PREFIX} P04 partial · Operation ${index} · label`, title, 78, 0, 700, APPLY_ROW_HEIGHT, 16, C.text, regularStyle);
  addApplyStatus(row, `Partial Operation ${index}`, APPLY_STATUS_X, APPLY_STATUS_Y, status);
  if (status === '应用失败' || status === '验证失败') icon(row, `${GENERATED_PREFIX} P04 partial · Operation ${index} · expand arrow`, 'arrow', APPLY_EXPAND_X, 18, 22, C.navy);
  if (index < 10) frame(row, `${GENERATED_PREFIX} P04 partial · Operation ${index} · divider`, 18, APPLY_ROW_HEIGHT - 1, 1057, 1, C.borderSoft);
  return row;
}

function addApplyFailureOperationRow(parent, index, y, title, iconType, status, snapshot = false) {
  const row = frame(parent, `${GENERATED_PREFIX} P04 failure · Operation ${index} · row`, 0, y, 1093, APPLY_ROW_HEIGHT, null, {});
  icon(row, `${GENERATED_PREFIX} P04 failure · Operation ${index} · icon`, iconType, 24, 13, 28, C.navy);
  if (snapshot) {
    const badge = frame(row, `${GENERATED_PREFIX} P04 failure · Operation ${index} · snapshot check surface`, 39, 28, 18, 18, C.greenSoft, {
      radius: 9,
      stroke: C.white,
      strokeWeight: 1
    });
    icon(badge, `${GENERATED_PREFIX} P04 failure · Operation ${index} · snapshot check`, 'check', 3, 3, 11, C.green);
  }
  text(row, `${GENERATED_PREFIX} P04 failure · Operation ${index} · label`, title, 78, 0, 700, APPLY_ROW_HEIGHT, 16, C.text, regularStyle);
  addApplyStatus(row, `Failure Operation ${index}`, APPLY_STATUS_X, APPLY_STATUS_Y, status);
  if (!snapshot) icon(row, `${GENERATED_PREFIX} P04 failure · Operation ${index} · expand arrow`, 'arrow', APPLY_EXPAND_X, 18, 22, C.navy);
  if (index < 10) frame(row, `${GENERATED_PREFIX} P04 failure · Operation ${index} · divider`, 18, APPLY_ROW_HEIGHT - 1, 1057, 1, C.borderSoft);
  return row;
}

function addApplyVerifyFailureOperationRow(parent, index, y, title, iconType, status, snapshot = false) {
  const row = frame(parent, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · row`, 0, y, 1093, APPLY_ROW_HEIGHT, null, {});
  icon(row, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · icon`, iconType, 24, 13, 28, C.navy);
  if (snapshot) {
    const badge = frame(row, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · snapshot check surface`, 39, 28, 18, 18, C.greenSoft, {
      radius: 9,
      stroke: C.white,
      strokeWeight: 1
    });
    icon(badge, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · snapshot check`, 'check', 3, 3, 11, C.green);
  }
  text(row, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · label`, title, 78, 0, 700, APPLY_ROW_HEIGHT, 16, C.text, regularStyle);
  addApplyStatus(row, `Verify Failure Operation ${index}`, APPLY_STATUS_X, APPLY_STATUS_Y, status);
  if (status === '验证失败') icon(row, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · expand arrow`, 'arrow', APPLY_EXPAND_X, 18, 22, C.navy);
  if (index < 10) frame(row, `${GENERATED_PREFIX} P04 verify failure · Operation ${index} · divider`, 18, APPLY_ROW_HEIGHT - 1, 1057, 1, C.borderSoft);
  return row;
}

function addRecoveryListBackground(screen, variant) {
  const prefix = `${GENERATED_PREFIX} ${variant}`;
  frame(screen, `${prefix} · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${prefix} · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${prefix} · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${prefix} · title bar divider`, 0, 57, 1536, 1, C.border);

  icon(screen, `${prefix} · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${prefix} · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${prefix} · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${prefix} · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  vectorSvg(screen, `${prefix} · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  addNavRow(screen, 'overview', 95, '概览', 'home', false);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', false);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', true);
 addExactSidebarArt(screen, sidebarReferenceForVariant(variant));

  text(screen, `${prefix} · title`, '恢复快照', 344, 78, 420, 56, 34, C.text, boldStyle);
  text(screen, `${prefix} · subtitle`, '回到某次操作前的状态，或恢复到 Windows 默认行为', 344, 131, 640, 28, 15, C.secondary, regularStyle);
  text(screen, `${prefix} · system section`, '恢复系统', 344, 210, 220, 32, 19, C.text, boldStyle);

  const defaults = frame(screen, `${prefix} · Windows default card`, 344, 244, 1093, 152, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  const defaultIcon = frame(defaults, `${prefix} · Windows default icon surface`, 28, 38, 68, 68, C.blueSoft, { radius: 34 });
  icon(defaultIcon, `${prefix} · Windows default icon`, 'reload', 14, 14, 40, C.navy);
  text(defaults, `${prefix} · Windows default title`, '恢复 Windows 默认', 128, 24, 340, 32, 20, C.text, mediumStyle);
  icon(defaults, `${prefix} · Windows default warning`, 'warning', 315, 30, 22, C.orange);
  text(defaults, `${prefix} · Windows default description 1`, '恢复为当前 Windows 版本的默认行为', 128, 61, 520, 28, 15, C.secondary, regularStyle);
  text(defaults, `${prefix} · Windows default description 2`, '执行前会保留当前状态，完成后可撤销本次恢复', 128, 94, 590, 28, 15, C.secondary, regularStyle);
  const defaultAction = frame(defaults, `${prefix} · Windows default action`, 835, 51, 225, 52, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(defaultAction, `${prefix} · Windows default action label`, '恢复 Windows 默认', 0, 0, 225, 52, 15, C.blue, mediumStyle, { align: 'CENTER' });

  text(screen, `${prefix} · snapshots section`, '可恢复快照', 344, 418, 260, 32, 19, C.text, boldStyle);
  addSnapshotListRow(screen, 1, 453, '今天 10:24', '应用更改前 · 9 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 2, 560, '昨天 18:42', '应用更改前 · 14 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 3, 667, '8 月 28 日 15:06', '应用更改前 · 1 个设置 · 已保存');
  addSnapshotListRow(screen, 4, 774, '8 月 27 日 09:18', '应用更改前 · 4 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 5, 881, '8 月 26 日 21:07', '应用更改前 · 3 个设置 · 所有项目已完成');
  frame(screen, `${prefix} · option scroll track`, 1474, 195, 8, 800, C.borderSoft, { radius: 4 });
  frame(screen, `${prefix} · option scroll thumb`, 1474, 195, 8, 328, '#8F8F8F', { radius: 4 });
}

function addRecoveryConfirmationModal(screen, mode) {
  const isDefault = mode === 'default';
  const modalX = isDefault ? 474 : 478;
  const modalY = isDefault ? 363 : 366;
  const modalW = isDefault ? 648 : 658;
  const modalH = isDefault ? 362 : 398;
  const prefix = `${GENERATED_PREFIX} P03 ${isDefault ? 'default confirm' : 'recovery confirm'}`;
  const modal = frame(screen, `${prefix} · modal`, modalX, modalY, modalW, modalH, C.white, {
    radius: 16,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#44557E', 0.24, 18, 40)
  });

  const headerIcon = frame(modal, `${prefix} · header icon surface`, isDefault ? 36 : 34, 29, 54, 54, C.blueSoft, { radius: 27 });
  icon(headerIcon, `${prefix} · header icon`, 'reload', 12, 12, 30, C.navy);
  text(modal, `${prefix} · title`, isDefault ? '恢复 Windows 默认？' : '恢复此快照？', isDefault ? 115 : 108, 35, isDefault ? 470 : 475, 38, 20, C.text, mediumStyle);
  frame(modal, `${prefix} · divider`, isDefault ? 38 : 35, 99, isDefault ? 572 : 588, 1, C.border);

  if (isDefault) {
    text(modal, `${prefix} · description`, '将受支持的设置恢复为当前 Windows 版本的默认行为。', 38, 116, 570, 28, 15, C.secondary, regularStyle);
    const warning = frame(modal, `${prefix} · warning card`, 38, 165, 572, 78, '#FFFDFC', {
      radius: 12,
      stroke: '#F1D0B9',
      strokeWeight: 1
    });
    const warningSurface = frame(warning, `${prefix} · warning icon surface`, 18, 18, 38, 38, C.orangeSoft, { radius: 19 });
    icon(warningSurface, `${prefix} · warning icon`, 'warning', 8, 8, 22, C.orange);
    text(warning, `${prefix} · warning title`, '当前已配置的相关设置会被覆盖', 74, 9, 480, 25, 15, C.text, mediumStyle);
    text(warning, `${prefix} · warning description`, '恢复前会保存当前状态，完成后可撤销本次恢复。', 74, 38, 480, 24, 14, C.secondary, regularStyle);
    text(modal, `${prefix} · footer hint`, '确认后将进入恢复与验证流程，页面会显示实际结果。', 38, 260, 570, 28, 14, C.secondary, regularStyle);
  } else {
    text(modal, `${prefix} · description`, '将设置恢复到这次应用更改前保存的状态。', 35, 111, 588, 28, 15, C.secondary, regularStyle);
    const snapshot = frame(modal, `${prefix} · snapshot card`, 35, 151, 588, 72, '#FBFCFF', {
      radius: 12,
      stroke: '#D0DCF7',
      strokeWeight: 1
    });
    addSnapshotIcon(snapshot, 'Confirm snapshot', 14, 7);
    text(snapshot, `${prefix} · snapshot time`, '8 月 28 日 15:06', 82, 10, 420, 26, 17, C.text, mediumStyle);
    text(snapshot, `${prefix} · snapshot meta`, '应用更改前 · 1 个设置 · 已保存', 82, 39, 440, 24, 14, C.secondary, regularStyle);
    text(modal, `${prefix} · current-state hint`, '执行前会保存当前状态，完成后可撤销本次恢复。', 35, 231, 588, 25, 14, C.secondary, regularStyle);
    text(modal, `${prefix} · footer hint`, '确认后将进入恢复与验证流程，页面会显示实际结果。', 35, 258, 588, 25, 14, C.secondary, regularStyle);
  }

  const cancelX = isDefault ? 337 : 367;
  const confirmX = isDefault ? 460 : 496;
  const buttonY = isDefault ? 310 : 323;
  const confirmW = isDefault ? 150 : 128;
  const cancel = frame(modal, `${prefix} · cancel button`, cancelX, buttonY, 116, 44, C.white, {
    radius: 10,
    stroke: '#C5D2EE',
    strokeWeight: 1
  });
  text(cancel, `${prefix} · cancel label`, '取消', 0, 0, 116, 44, 15, C.navy, mediumStyle, { align: 'CENTER' });
  const confirm = frame(modal, `${prefix} · confirm button`, confirmX, buttonY, confirmW, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(confirm, `${prefix} · confirm label`, isDefault ? '确认恢复默认' : '确认恢复', 0, 0, confirmW, 44, 15, C.white, mediumStyle, { align: 'CENTER' });

  addHotspot(screen, `${isDefault ? '取消恢复 Windows 默认' : '取消恢复此快照'}`, modalX + cancelX, modalY + buttonY, 116, 44, 'P03 confirmation → close modal；不写入系统设置');
  addHotspot(screen, `${isDefault ? '确认恢复 Windows 默认' : '确认恢复此快照'}`, modalX + confirmX, modalY + buttonY, confirmW, 44, 'P03 confirmation → P04 applying；进入恢复与验证流程');
}

function addHotspot(parent, name, x, y, w, h, description) {
  const node = frame(parent, `${GENERATED_PREFIX} Hotspot · ${name}`, x, y, w, h, null, { opacity: 0.01 });
  try { node.description = description; } catch { /* description metadata is optional in older runtimes */ }
  node.strokes = [];
  return node;
}

function addP04Shell(screen, variant) {
  frame(screen, `${GENERATED_PREFIX} ${variant} · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${GENERATED_PREFIX} ${variant} · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${GENERATED_PREFIX} ${variant} · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${GENERATED_PREFIX} ${variant} · title bar divider`, 0, 57, 1536, 1, C.border);

  icon(screen, `${GENERATED_PREFIX} ${variant} · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${GENERATED_PREFIX} ${variant} · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${GENERATED_PREFIX} ${variant} · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${GENERATED_PREFIX} ${variant} · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  vectorSvg(screen, `${GENERATED_PREFIX} ${variant} · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  addNavRow(screen, 'overview', 95, '概览', 'home', false);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', false);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', false);
  addExactSidebarArt(screen, sidebarReferenceForVariant(variant));
}

async function prepareFonts() {
  const candidates = [
    { family: 'Noto Sans SC', regular: 'Regular', medium: 'Medium', bold: 'Bold' },
    { family: 'Microsoft YaHei', regular: 'Regular', medium: 'Regular', bold: 'Bold' },
    { family: 'Inter', regular: 'Regular', medium: 'Medium', bold: 'Semi Bold' }
  ];
  for (const candidate of candidates) {
    try {
      await figma.loadFontAsync({ family: candidate.family, style: candidate.regular });
      fontFamily = candidate.family;
      regularStyle = candidate.regular;
      mediumStyle = candidate.medium;
      boldStyle = candidate.bold;
      try { await figma.loadFontAsync({ family: fontFamily, style: mediumStyle }); } catch { mediumStyle = regularStyle; }
      try { await figma.loadFontAsync({ family: fontFamily, style: boldStyle }); } catch { boldStyle = mediumStyle; }
      return { family: fontFamily, regularStyle, mediumStyle, boldStyle };
    } catch { /* try next installed family */ }
  }
  throw new Error('未找到可用的界面字体');
}

function removeGenerated(page) {
  const removed = [];
  for (const node of [...page.children]) {
    if (node.name === SCREEN_NAME || node.name.startsWith(`${GENERATED_PREFIX} P01`)) {
      removed.push(node.name);
      node.remove();
    }
  }
  return removed;
}

function removeScreen(page, screenName) {
  const removed = [];
  for (const node of [...page.children]) {
    if (node.name === screenName) {
      removed.push(node.name);
      node.remove();
    }
  }
  return removed;
}

function countDescendants(node) {
  let count = 0;
  if (!('children' in node)) return count;
  for (const child of node.children) {
    count += 1 + countDescendants(child);
  }
  return count;
}

function findDescendants(node, predicate, result = []) {
  if (!('children' in node)) return result;
  for (const child of node.children) {
    if (predicate(child)) result.push(child);
    findDescendants(child, predicate, result);
  }
  return result;
}

function renameDescendants(node, from, to) {
  if (typeof node.name === 'string') node.name = node.name.replaceAll(from, to);
  if (!('children' in node)) return;
  for (const child of node.children) renameDescendants(child, from, to);
}

async function buildP01() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeGenerated(page);
  await prepareFonts();

  const screen = frame(page, SCREEN_NAME, 40, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Global shell.
  frame(screen, `${GENERATED_PREFIX} P01 · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${GENERATED_PREFIX} P01 · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${GENERATED_PREFIX} P01 · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${GENERATED_PREFIX} P01 · title bar divider`, 0, 57, 1536, 1, C.border);

  // Window title bar.
  icon(screen, `${GENERATED_PREFIX} P01 · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${GENERATED_PREFIX} P01 · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${GENERATED_PREFIX} P01 · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${GENERATED_PREFIX} P01 · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  icon(screen, `${GENERATED_PREFIX} P01 · close`, 'info', 1484, 15, 26, C.text, { opacity: 0.001 });
  frame(screen, `${GENERATED_PREFIX} P01 · close glyph`, 1486, 19, 22, 22, null, { opacity: 1 });
  vectorSvg(screen, `${GENERATED_PREFIX} P01 · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  // Sidebar primary navigation and embedded 3D utility plaques.
  addNavRow(screen, 'overview', 95, '概览', 'home', true);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', false);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', false);
  addExactSidebarArt(screen, REFERENCE_FRAME_NAMES.p01);

  // Main header.
  text(screen, `${GENERATED_PREFIX} P01 · title`, '概览', 338, 78, 400, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P01 · subtitle`, '快速查看系统设置目标、当前状态和最近恢复点', 338, 131, 540, 28, 15, C.secondary, regularStyle);
  const reload = frame(screen, `${GENERATED_PREFIX} P01 · reload button`, 1308, 89, 185, 52, C.white, { radius: 11, stroke: C.border, effects: shadow('#8DA0CC', 0.1, 4, 10) });
  icon(reload, `${GENERATED_PREFIX} P01 · reload icon`, 'reload', 18, 12, 28, C.navy);
  text(reload, `${GENERATED_PREFIX} P01 · reload label`, '重新读取状态', 56, 0, 120, 52, 15, C.navy, mediumStyle);

  // Hero card.
  const hero = frame(screen, `${GENERATED_PREFIX} P01 · status hero`, 338, 173, 1153, 184, C.white, { radius: 16, stroke: C.border, effects: shadow('#8394BC', 0.12, 7, 18) });
  frame(hero, `${GENERATED_PREFIX} P01 · hero status circle`, 27, 45, 84, 84, C.greenSoft, { radius: 42, stroke: '#CAEACB', strokeWeight: 2 });
  icon(hero, `${GENERATED_PREFIX} P01 · hero check`, 'check', 47, 65, 45, C.green);
  text(hero, `${GENERATED_PREFIX} P01 · hero lead`, '准备应用你的设置', 135, 34, 360, 32, 22, C.text, mediumStyle);
  text(hero, `${GENERATED_PREFIX} P01 · hero value`, '9 项设置', 135, 70, 360, 40, 29, C.text, boldStyle);
  text(hero, `${GENERATED_PREFIX} P01 · hero meta`, '应用前自动保存恢复快照', 135, 117, 430, 27, 15, C.secondary, regularStyle);
  addExactHeroArt(hero, 671, 6, 455, 170, REFERENCE_FRAME_NAMES.p01, 1009, 179);

  // Content headings.
  text(screen, `${GENERATED_PREFIX} P01 · settings section title`, '设置状态', 338, 376, 130, 34, 19, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P01 · snapshot section title`, '最近快照', 1090, 376, 180, 34, 19, C.text, boldStyle);

  // Settings list.
  const settings = frame(screen, `${GENERATED_PREFIX} P01 · settings list`, 338, 421, 723, 559, C.white, { radius: 16, stroke: C.border, effects: shadow('#8394BC', 0.08, 5, 14) });
  addSettingRow(settings, 1, 0, '右键菜单', '目标：默认显示完整经典菜单', 'menuBox', '未应用');
  addSettingRow(settings, 2, 69, '系统托盘图标', '目标：当前图标全显 + 新软件自动显示', 'tray', '已配置');
  addSettingRow(settings, 3, 138, '任务栏布局', '目标：开始按钮左对齐，隐藏搜索/任务视图/小组件', 'taskbar', '未应用');
  addSettingRow(settings, 4, 207, 'Alt+Tab Edge 标签', '目标：每个 Edge 窗口只显示一个切换项', 'altTab', '未应用');
  addSettingRow(settings, 5, 276, 'Windows Update', '目标：停止更新至 2099-12-31', 'update', '已配置');
  addSettingRow(settings, 6, 345, '电源与睡眠', '目标：最佳性能、永不关屏、不睡眠/休眠', 'power', '未应用');
  addSettingRow(settings, 7, 414, 'UAC', '目标：管理员应用启动时永不通知', 'shield', '未应用', true);
  addSettingRow(settings, 8, 483, '任务栏时钟', '目标：显示秒钟', 'clock', '未应用');

  // Snapshot card.
  const snapshot = frame(screen, `${GENERATED_PREFIX} P01 · latest snapshot card`, 1090, 421, 401, 293, C.white, { radius: 16, stroke: C.border, effects: shadow('#8394BC', 0.08, 5, 14) });
  addExactSnapshotArt(snapshot, 22, 12, 357, 108, REFERENCE_FRAME_NAMES.p01, 1112, 433);
  frame(snapshot, `${GENERATED_PREFIX} P01 · snapshot divider`, 22, 122, 357, 1, C.borderSoft);
  const snapIcon = frame(snapshot, `${GENERATED_PREFIX} P01 · snapshot icon surface`, 24, 163, 54, 54, C.blueSoft, { radius: 15 });
  icon(snapIcon, `${GENERATED_PREFIX} P01 · snapshot icon`, 'snapshot', 13, 12, 30, C.navy);
  text(snapshot, `${GENERATED_PREFIX} P01 · snapshot name`, '应用前快照', 100, 158, 250, 28, 17, C.text, mediumStyle);
  text(snapshot, `${GENERATED_PREFIX} P01 · snapshot meta`, '今天 10:24 · 9 个目标', 100, 187, 250, 26, 14, C.secondary, regularStyle);
  text(snapshot, `${GENERATED_PREFIX} P01 · snapshot action`, '查看快照详情', 24, 241, 220, 30, 15, C.blue, mediumStyle);
  icon(snapshot, `${GENERATED_PREFIX} P01 · snapshot disclosure`, 'arrow', 353, 242, 24, C.navy);

  // Quick action card.
  text(screen, `${GENERATED_PREFIX} P01 · quick action title`, '快速操作', 1090, 731, 180, 34, 19, C.text, boldStyle);
  const quick = frame(screen, `${GENERATED_PREFIX} P01 · quick action card`, 1090, 776, 401, 204, C.white, { radius: 16, stroke: C.border, effects: shadow('#8394BC', 0.08, 5, 14) });
  const sparkle = frame(quick, `${GENERATED_PREFIX} P01 · sparkle surface`, 24, 20, 58, 58, C.blueSoft, { radius: 29 });
  icon(sparkle, `${GENERATED_PREFIX} P01 · sparkle icon`, 'sparkle', 13, 13, 32, C.blue);
  text(quick, `${GENERATED_PREFIX} P01 · quick title`, '让系统更符合你的习惯', 104, 19, 270, 30, 17, C.text, mediumStyle);
  text(quick, `${GENERATED_PREFIX} P01 · quick description`, '应用目标前会自动生成新的恢复快照', 104, 51, 270, 27, 14, C.secondary, regularStyle);
  const apply = frame(quick, `${GENERATED_PREFIX} P01 · apply all button`, 24, 127, 353, 55, solid(C.blue, 1), { radius: 12, effects: shadow(C.blue, 0.26, 5, 12) });
  text(apply, `${GENERATED_PREFIX} P01 · apply all label`, '应用全部目标', 0, 0, 353, 55, 17, C.white, mediumStyle, { align: 'CENTER' });

  // Transparent prototype hit areas. Destination connections are attached after target screens exist.
  addHotspot(screen, '进入系统设置', 16, 175, 253, 60, 'P01 → P02；目标页面创建后挂载 NAVIGATE reaction');
  addHotspot(screen, '进入恢复快照', 16, 245, 253, 60, 'P01 → P03；目标页面创建后挂载 NAVIGATE reaction');
  addHotspot(screen, '查看快照详情', 1090, 421, 401, 293, 'P01 → P03 detail；目标页面创建后挂载 NAVIGATE reaction');
  addHotspot(screen, '应用全部目标', 1114, 903, 353, 55, 'P01 → P04 applying；目标页面创建后挂载 NAVIGATE reaction');

  figma.currentPage.selection = [screen];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([screen]);
  }
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP02() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P02_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P02_NAME, 1700, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Global shell.
  frame(screen, `${GENERATED_PREFIX} P02 · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${GENERATED_PREFIX} P02 · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${GENERATED_PREFIX} P02 · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${GENERATED_PREFIX} P02 · title bar divider`, 0, 57, 1536, 1, C.border);

  // Window title bar.
  icon(screen, `${GENERATED_PREFIX} P02 · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${GENERATED_PREFIX} P02 · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${GENERATED_PREFIX} P02 · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${GENERATED_PREFIX} P02 · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  vectorSvg(screen, `${GENERATED_PREFIX} P02 · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  // Sidebar follows the approved P01 shell exactly; only the selected item changes.
  addNavRow(screen, 'overview', 95, '概览', 'home', false);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', true);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', false);
  addExactSidebarArt(screen, REFERENCE_FRAME_NAMES.p01);

  // Fixed header; only the settings list scrolls.
  text(screen, `${GENERATED_PREFIX} P02 · title`, '系统设置', 344, 78, 400, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P02 · subtitle`, '选择你常用的系统行为，应用前可随时撤销', 344, 131, 540, 28, 15, C.secondary, regularStyle);
  // The settings page reads live system state on entry and after apply; a
  // second manual "reload" action would duplicate that status model and
  // compete with the single primary action in the fixed header.
  const apply = frame(screen, `${GENERATED_PREFIX} P02 · apply button`, 1341, 94, 140, 50, C.blue, { radius: 10, effects: shadow(C.blue, 0.24, 5, 12) });
  text(apply, `${GENERATED_PREFIX} P02 · apply label`, '应用更改', 0, 0, 140, 50, 15, C.white, mediumStyle, { align: 'CENTER' });

  // The option viewport owns both section groups and the scrollbar. The
  // fixed header above it never moves, while every card has an 8px rhythm.
  const optionViewport = frame(screen, `${GENERATED_PREFIX} P02 · option viewport`, 344, 187, 1093, 807, null, {
    clipsContent: true
  });
  text(optionViewport, `${GENERATED_PREFIX} P02 · desktop section`, '桌面与任务栏', 0, 0, 300, 32, 19, C.text, boldStyle);

  addSettingsScreenRow(optionViewport, 1, 40, '右键菜单显示方式', '选择右键菜单默认展开的内容', 'menuBox', (row) => {
    addSelectControl(row, '右键菜单', 820, 16, 248, '精简菜单');
  });
  addSettingsScreenRow(optionViewport, 2, 120, '托盘图标', '请求显示现有及新注册的托盘图标；空间不足时 Windows 仍可能放入溢出区域', 'tray', (row) => {
    addSegmentedControl(row, '托盘图标', 820, 16, 248, ['保持分布', '全部显示'], 0);
  });
  addSettingsScreenRow(optionViewport, 3, 200, '开始按钮位置', '将开始按钮移到屏幕左下角或保持居中', 'tile', (row) => {
    addSelectControl(row, '开始按钮位置', 820, 16, 248, '居中');
  });
  addSettingsScreenRow(optionViewport, 4, 280, '搜索显示方式', '隐藏、仅图标、图标和标签或搜索框', 'search', (row) => {
    addSelectControl(row, '搜索显示方式', 820, 16, 248, '显示搜索框');
  });
  addSettingsScreenRow(optionViewport, 5, 360, '任务视图按钮', '控制任务栏是否显示任务视图按钮', 'window', (row) => {
    addSegmentedControl(row, '任务视图按钮', 820, 16, 248, ['隐藏', '显示'], 1);
  });
  addSettingsScreenRow(optionViewport, 6, 440, '小组件按钮', '控制任务栏是否显示小组件按钮', 'tile', (row) => {
    addSegmentedControl(row, '小组件按钮', 820, 16, 248, ['隐藏', '显示'], 1);
  });
  addSettingsScreenRow(optionViewport, 7, 520, 'Alt+Tab Edge 标签', '设置 Alt+Tab 是否按标签页显示 Edge；其他应用不受影响', 'altTab', (row) => {
    addSelectControl(row, 'Alt+Tab Edge 标签', 820, 16, 248, '最近 3 个 Edge 标签');
  });

  text(optionViewport, `${GENERATED_PREFIX} P02 · update section`, '更新与权限', 0, 600, 240, 32, 19, C.text, boldStyle);
  addSettingsScreenRow(optionViewport, 8, 640, 'Windows Update', '停止更新至 2099-12-31；恢复后继续正常更新', 'update', (row) => {
    addSegmentedControl(row, 'Windows Update', 820, 16, 248, ['正常更新', '停止更新'], 0);
  }, { warning: true });
  addSettingsScreenRow(optionViewport, 9, 720, '应用安全提示（UAC）', '控制应用启动或安装时的全屏安全提示', 'shield', (row) => {
    addSelectControl(row, 'UAC', 820, 16, 248, '默认提示');
  }, { warning: true });

  // The scrollbar tracks the option viewport only and ends before the 30px
  // bottom safe area of the application window.
  frame(screen, `${GENERATED_PREFIX} P02 · option scroll track`, 1474, 187, 8, 807, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P02 · option scroll thumb`, 1474, 187, 8, 176, '#8F8F8F', { radius: 4 });

  // Prototype hotspots are intentionally transparent and map one-to-one to
  // the visible setting rows.
  const optionRows = [
    ['编辑右键菜单', 227, 'P02 row 1；打开右键菜单选项编辑状态'],
    ['编辑托盘图标', 307, 'P02 row 2；全部显示为实验性能力'],
    ['编辑开始按钮位置', 387, 'P02 row 3；设置开始按钮左对齐或居中'],
    ['编辑搜索显示方式', 467, 'P02 row 4；设置搜索入口的显示方式'],
    ['编辑任务视图按钮', 547, 'P02 row 5；设置任务视图按钮显示状态'],
    ['编辑小组件按钮', 627, 'P02 row 6；设置小组件按钮显示状态'],
    ['编辑 Alt+Tab', 707, 'P02 row 7；设置 Edge 标签显示策略'],
    ['编辑 Windows Update', 827, 'P02 row 8；停止更新到 2099-12-31'],
    ['编辑 UAC', 907, 'P02 row 9；设置全屏安全提示级别']
  ];
  optionRows.forEach(([label, y, description]) => addHotspot(screen, label, 344, y, 1093, 72, description));
  addHotspot(screen, '应用更改', 1341, 94, 140, 50, 'P02 → P05 risk confirmation；应用前先确认高风险设置');

  figma.currentPage.selection = [screen];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([screen]);
  }
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP03() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P03_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P03_NAME, 3360, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Global shell.
  frame(screen, `${GENERATED_PREFIX} P03 · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${GENERATED_PREFIX} P03 · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${GENERATED_PREFIX} P03 · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${GENERATED_PREFIX} P03 · title bar divider`, 0, 57, 1536, 1, C.border);

  // Window title bar.
  icon(screen, `${GENERATED_PREFIX} P03 · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${GENERATED_PREFIX} P03 · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${GENERATED_PREFIX} P03 · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${GENERATED_PREFIX} P03 · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  vectorSvg(screen, `${GENERATED_PREFIX} P03 · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  // Sidebar keeps the same visual language and embedded 3D plaques as P01/P02.
  addNavRow(screen, 'overview', 95, '概览', 'home', false);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', false);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', true);
  addExactSidebarArt(screen, REFERENCE_FRAME_NAMES.p01);

  // Header has no apply action; the list is the recoverable action surface.
  text(screen, `${GENERATED_PREFIX} P03 · title`, '恢复快照', 344, 78, 420, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P03 · subtitle`, '回到某次操作前的状态，或恢复到 Windows 默认行为', 344, 131, 640, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P03 · system section`, '恢复系统', 344, 210, 220, 32, 19, C.text, boldStyle);
  const defaults = frame(screen, `${GENERATED_PREFIX} P03 · Windows default card`, 344, 244, 1093, 152, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  const defaultIcon = frame(defaults, `${GENERATED_PREFIX} P03 · Windows default icon surface`, 28, 38, 68, 68, C.blueSoft, { radius: 34 });
  icon(defaultIcon, `${GENERATED_PREFIX} P03 · Windows default icon`, 'reload', 14, 14, 40, C.navy);
  text(defaults, `${GENERATED_PREFIX} P03 · Windows default title`, '恢复 Windows 默认', 128, 24, 340, 32, 20, C.text, mediumStyle);
  icon(defaults, `${GENERATED_PREFIX} P03 · Windows default warning`, 'warning', 315, 30, 22, C.orange);
  text(defaults, `${GENERATED_PREFIX} P03 · Windows default description 1`, '恢复为当前 Windows 版本的默认行为', 128, 61, 520, 28, 15, C.secondary, regularStyle);
  text(defaults, `${GENERATED_PREFIX} P03 · Windows default description 2`, '执行前会保留当前状态，完成后可撤销本次恢复', 128, 94, 590, 28, 15, C.secondary, regularStyle);
  const defaultAction = frame(defaults, `${GENERATED_PREFIX} P03 · Windows default action`, 835, 51, 225, 52, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(defaultAction, `${GENERATED_PREFIX} P03 · Windows default action label`, '恢复 Windows 默认', 0, 0, 225, 52, 15, C.blue, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P03 · snapshots section`, '可恢复快照', 344, 418, 260, 32, 19, C.text, boldStyle);
  addSnapshotListRow(screen, 1, 453, '今天 10:24', '应用更改前 · 9 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 2, 560, '昨天 18:42', '应用更改前 · 14 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 3, 667, '8 月 28 日 15:06', '应用更改前 · 1 个设置 · 已保存');
  addSnapshotListRow(screen, 4, 774, '8 月 27 日 09:18', '应用更改前 · 4 个设置 · 所有项目已完成');
  addSnapshotListRow(screen, 5, 881, '8 月 26 日 21:07', '应用更改前 · 3 个设置 · 所有项目已完成');

  // Only the list viewport scrolls; the header and sections remain fixed.
  frame(screen, `${GENERATED_PREFIX} P03 · option scroll track`, 1474, 195, 8, 800, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P03 · option scroll thumb`, 1474, 195, 8, 328, '#8F8F8F', { radius: 4 });

  addHotspot(screen, '恢复 Windows 默认', 344, 244, 1093, 152, 'P03 → Windows default confirm；打开独立确认页');
  [
    [1, 453],
    [2, 560],
    [3, 667],
    [4, 774],
    [5, 881]
  ].forEach(([index, y]) => {
    // One row action opens the review page. Confirmation happens only after
    // the user clicks “开始执行” on the detail page, so the list never
    // produces a duplicate confirmation step.
    addHotspot(screen, `查看并恢复快照 ${index}`, 344, y, 1093, 100, `P03 → snapshot detail；查看第 ${index} 个快照并进入执行前确认`);
  });

  figma.currentPage.selection = [screen];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([screen]);
  }
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP03Detail() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P03_DETAIL_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P03_DETAIL_NAME, 5020, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Global shell, shared with the other MVP screens.
  frame(screen, `${GENERATED_PREFIX} P03 detail · top bar`, 0, 0, 1536, 58, '#FAFCFF');
  frame(screen, `${GENERATED_PREFIX} P03 detail · sidebar`, 0, 58, 279, 966, C.sidebar, { stroke: C.borderSoft, strokeWeight: 1 });
  frame(screen, `${GENERATED_PREFIX} P03 detail · content surface`, 279, 58, 1257, 966, C.content);
  frame(screen, `${GENERATED_PREFIX} P03 detail · title bar divider`, 0, 57, 1536, 1, C.border);

  // Window title bar.
  icon(screen, `${GENERATED_PREFIX} P03 detail · product mark`, 'tile', 31, 16, 27, C.blue);
  text(screen, `${GENERATED_PREFIX} P03 detail · window title`, 'Windows Quick Setup', 78, 8, 260, 42, 16, '#111111', mediumStyle);
  text(screen, `${GENERATED_PREFIX} P03 detail · minimize`, '—', 1363, 8, 30, 42, 22, C.text, regularStyle, { align: 'CENTER' });
  frame(screen, `${GENERATED_PREFIX} P03 detail · maximize`, 1433, 20, 16, 16, null, { stroke: C.text, strokeWeight: 1 });
  vectorSvg(screen, `${GENERATED_PREFIX} P03 detail · close glyph vector`, 1486, 19, 22, 22, '<g fill="none" stroke="#111C3D" stroke-width="1.5" stroke-linecap="round"><path d="m3 3 16 16M19 3 3 19"/></g>');

  // Shared sidebar with recovery navigation selected and the embedded material scene.
  addNavRow(screen, 'overview', 95, '概览', 'home', false);
  addNavRow(screen, 'settings', 175, '系统设置', 'menu', false);
  addNavRow(screen, 'recovery', 245, '恢复快照', 'history', true);
  addExactSidebarArt(screen, REFERENCE_FRAME_NAMES.p01);

  // Fixed header: only the settings list below is the editable content surface.
  const back = frame(screen, `${GENERATED_PREFIX} P03 detail · back button`, 344, 92, 42, 42, C.white, {
    radius: 21,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.1, 4, 10)
  });
  icon(back, `${GENERATED_PREFIX} P03 detail · back icon`, 'arrowLeft', 8, 8, 26, C.blue);
  text(screen, `${GENERATED_PREFIX} P03 detail · title`, '快照详情', 402, 88, 420, 48, 32, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P03 detail · subtitle`, '查看这次应用更改前保存的设置状态', 402, 137, 620, 28, 15, C.secondary, regularStyle);

  // Snapshot summary card and the single primary execution action.
  const summary = frame(screen, `${GENERATED_PREFIX} P03 detail · summary card`, 344, 196, 1093, 134, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  addSnapshotIcon(summary, 'Detail snapshot', 30, 38);
  text(summary, `${GENERATED_PREFIX} P03 detail · snapshot time`, '今天 10:24', 122, 30, 420, 30, 18, C.text, mediumStyle);
  text(summary, `${GENERATED_PREFIX} P03 detail · snapshot meta`, '应用更改前 · 9 个设置 · 所有项目已完成', 122, 65, 560, 28, 15, C.secondary, regularStyle);
  const execute = frame(summary, `${GENERATED_PREFIX} P03 detail · execute button`, 862, 43, 200, 48, C.blue, {
    radius: 11,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(execute, `${GENERATED_PREFIX} P03 detail · execute label`, '开始执行', 0, 0, 200, 48, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P03 detail · state section`, '应用前状态', 344, 366, 260, 32, 19, C.text, boldStyle);
  const stateCard = frame(screen, `${GENERATED_PREFIX} P03 detail · state card`, 344, 402, 1093, 594, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  const settings = [
    ['右键菜单', 'menuBox', '完整菜单'],
    ['系统托盘图标', 'tray', '全部显示'],
    ['开始按钮位置', 'tile', '左对齐'],
    ['搜索显示方式', 'search', '隐藏'],
    ['任务视图按钮', 'window', '隐藏'],
    ['小组件按钮', 'tile', '隐藏'],
    ['Alt+Tab Edge 标签', 'altTab', '仅显示 Edge 窗口'],
    ['Windows Update', 'update', '正常更新'],
    ['应用安全提示（UAC）', 'shield', '默认提示']
  ];
  settings.forEach(([title, iconType, value], index) => {
    addSnapshotDetailRow(stateCard, index + 1, index * 65 + 5, title, iconType, value);
  });

  // These two transparent regions are the only prototype hotspots on this detail page.
  addHotspot(screen, '返回恢复快照', 344, 92, 42, 42, 'P03 detail → P03 recovery list；返回恢复快照列表');
  addHotspot(screen, '开始执行', 1206, 239, 200, 48, 'P03 detail → recovery confirmation；确认后进入恢复与验证流程');

  figma.currentPage.selection = [screen];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([screen]);
  }
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP03Confirm(mode = 'snapshot') {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);

  const isDefault = mode === 'default';
  const screenName = isDefault ? SCREEN_P03_DEFAULT_CONFIRM_NAME : SCREEN_P03_CONFIRM_NAME;
  const x = isDefault ? 8340 : 6680;
  removeScreen(page, screenName);
  await prepareFonts();

  const screen = frame(page, screenName, x, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  const variant = isDefault ? 'P03 default confirm' : 'P03 recovery confirm';
  // Snapshot recovery is reviewed in the detail page first; the confirmation
  // state therefore reuses that page as its dimmed background. Windows default
  // recovery has no snapshot detail to inspect, so it keeps the list card as
  // its direct one-step confirmation background.
  let base = page.children.find((item) => item.type === 'FRAME' && item.name === (isDefault ? SCREEN_P03_NAME : SCREEN_P03_DETAIL_NAME));
  if (!base) {
    if (isDefault) await buildP03();
    else await buildP03Detail();
    base = page.children.find((item) => item.type === 'FRAME' && item.name === (isDefault ? SCREEN_P03_NAME : SCREEN_P03_DETAIL_NAME));
  }
  if (!base) throw new Error(`找不到 ${isDefault ? 'P03 恢复快照列表' : 'P03 快照详情'}，无法创建确认态`);
  const baseName = isDefault ? 'P03' : 'P03 detail';
  const cloned = base.clone();
  cloned.x = x;
  cloned.y = 40;
  renameDescendants(cloned, baseName, isDefault ? 'P03 default confirm' : 'P03 recovery confirm');
  cloned.name = screenName;
  const backgroundHotspots = findDescendants(cloned, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`));
  backgroundHotspots.forEach((node) => node.remove());
  const backgroundPrefix = `${GENERATED_PREFIX} ${variant}`;
  frame(cloned, `${backgroundPrefix} · client dim overlay`, 0, 58, 1536, 966, solid('#5F6C8E', 0.48));
  // Replace the empty shell created above with the cloned background while
  // preserving the named confirmation frame in the deliverable.
  screen.remove();
  const confirmationScreen = cloned;
  addRecoveryConfirmationModal(confirmationScreen, mode);

  figma.currentPage.selection = [confirmationScreen];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([confirmationScreen]);
  }
  return {
    screenId: confirmationScreen.id,
    screenName: confirmationScreen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(confirmationScreen),
    hotspotCount: findDescendants(confirmationScreen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_NAME, 10000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Global shell. P04 is a process screen, so none of the primary nav items is selected.
  addP04Shell(screen, 'P04');

  // Fixed header: the in-progress page intentionally has no apply/reload action.
  text(screen, `${GENERATED_PREFIX} P04 · title`, '正在应用更改', 344, 78, 520, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 · subtitle`, '正在按顺序完成你的选择，请稍候', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 · progress section`, '当前进度', 344, 197, 240, 32, 19, C.text, boldStyle);
  const progress = frame(screen, `${GENERATED_PREFIX} P04 · progress card`, 344, 232, 1093, 138, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  vectorSvg(progress, `${GENERATED_PREFIX} P04 · progress ring`, 28, 31, 76, 76, '<circle cx="38" cy="38" r="31" fill="none" stroke="#B8D1FF" stroke-width="1.7" stroke-dasharray="6 5"/><path d="M38 14a24 24 0 1 1-19 9" fill="none" stroke="#1479F7" stroke-width="3.5" stroke-linecap="round"/><path d="m19 23 1-10 9 4" fill="none" stroke="#1479F7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>');
  text(progress, `${GENERATED_PREFIX} P04 · progress stage`, '正在应用设置', 146, 22, 320, 30, 19, C.text, mediumStyle);
  text(progress, `${GENERATED_PREFIX} P04 · progress count`, '3 / 9 个设置已完成', 146, 53, 360, 28, 18, C.navy, regularStyle);
  frame(progress, `${GENERATED_PREFIX} P04 · progress track`, 146, 96, 786, 10, '#E3E8F2', { radius: 5 });
  frame(progress, `${GENERATED_PREFIX} P04 · progress fill`, 146, 96, 262, 10, '#1479F7', { radius: 5 });
  text(progress, `${GENERATED_PREFIX} P04 · progress percentage`, '33%', 952, 85, 70, 32, 16, C.navy, regularStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 · operation section`, '操作记录', 344, 402, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 · operation records`, 344, 438, 1093, APPLY_PROGRESS_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  // One shared row template for the snapshot and all nine user-facing settings.
  const operations = [
    ['快照已保存 · 可在恢复快照中撤销此次操作', 'snapshot', '已完成', true],
    ['右键菜单显示方式', 'menuBox', '已完成', false],
    ['托盘图标', 'tray', '已完成', false],
    ['开始按钮位置', 'tile', '正在应用', false],
    ['搜索显示方式', 'search', '正在验证', false],
    ['任务视图按钮', 'window', '等待处理', false],
    ['小组件按钮', 'tile', '等待处理', false],
    ['Alt+Tab Edge 标签', 'altTab', '等待处理', false],
    ['Windows Update', 'update', '等待处理', false],
    ['应用安全提示（UAC）', 'shield', '等待处理', false]
  ];
  operations.forEach(([label, iconType, status, snapshot], index) => {
    addApplyOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, status, snapshot);
  });

  // Only the operation-record list owns a scrollbar; the header and progress card stay fixed.
  frame(screen, `${GENERATED_PREFIX} P04 · option scroll track`, 1474, 438, 8, APPLY_PROGRESS_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 · option scroll thumb`, 1474, 438, 8, 342, '#8F8F8F', { radius: 4 });

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04Success() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_SUCCESS_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_SUCCESS_NAME, 12000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Shared P01 v6 shell. This is a result screen, so no primary nav item is selected.
  addP04Shell(screen, 'P04 success');

  // Fixed result header; no duplicate apply or reload control.
  text(screen, `${GENERATED_PREFIX} P04 success · title`, '设置已应用', 344, 78, 520, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 success · subtitle`, '已完成验证，系统行为已更新', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 success · result section`, '结果反馈', 344, 197, 240, 32, 19, C.text, boldStyle);
  const result = frame(screen, `${GENERATED_PREFIX} P04 success · result card`, 344, 232, 1093, 168, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  frame(result, `${GENERATED_PREFIX} P04 success · check surface`, 27, 26, 72, 72, '#F2FFF3', {
    radius: 36,
    stroke: '#9BDEA0',
    strokeWeight: 2
  });
  icon(result, `${GENERATED_PREFIX} P04 success · check icon`, 'check', 43, 42, 40, '#15952B');
  text(result, `${GENERATED_PREFIX} P04 success · result title`, '全部设置已完成', 124, 24, 360, 30, 19, C.text, mediumStyle);
  text(result, `${GENERATED_PREFIX} P04 success · result summary`, '9 个设置已成功应用', 124, 55, 650, 28, 16, C.text, regularStyle);
  frame(result, `${GENERATED_PREFIX} P04 success · result divider`, 120, 102, 947, 1, C.border);
  text(result, `${GENERATED_PREFIX} P04 success · snapshot hint`, '应用前状态已保存，可在恢复快照中撤销此次操作', 124, 113, 690, 28, 15, C.secondary, regularStyle);
  const returnButton = frame(result, `${GENERATED_PREFIX} P04 success · return settings button`, 858, 113, 200, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(returnButton, `${GENERATED_PREFIX} P04 success · return settings label`, '返回设置', 0, 0, 200, 44, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 success · operation section`, '操作记录', 344, 420, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 success · operation records`, 344, 456, 1093, APPLY_RESULT_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  // The saved application-before snapshot and all nine settings share one row template.
  const operations = [
    ['应用前状态已保存 · 可在恢复快照中撤销此次操作', 'snapshot', true],
    ['右键菜单显示方式', 'menuBox', false],
    ['托盘图标', 'tray', false],
    ['开始按钮位置', 'tile', false],
    ['搜索显示方式', 'search', false],
    ['任务视图按钮', 'window', false],
    ['小组件按钮', 'tile', false],
    ['Alt+Tab Edge 标签', 'altTab', false],
    ['Windows Update', 'update', false],
    ['应用安全提示（UAC）', 'shield', false]
  ];
  operations.forEach(([label, iconType, snapshot], index) => {
    addApplySuccessOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, snapshot);
  });

  // Only the operation-record region owns a scrollbar; the result header stays fixed.
  frame(screen, `${GENERATED_PREFIX} P04 success · option scroll track`, 1474, 456, 8, APPLY_RESULT_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 success · option scroll thumb`, 1474, 456, 8, 360, '#8F8F8F', { radius: 4 });

  // Return settings is the only approved interaction hotspot for this static result slice.
  addHotspot(screen, '返回设置', 344 + 858, 232 + 113, 200, 44, 'P04 success → P02；返回系统设置调整目标');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04Partial() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_PARTIAL_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_PARTIAL_NAME, 14000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  // Same fixed shell as the other P04 result states; the content communicates the partial outcome.
  addP04Shell(screen, 'P04 partial');

  text(screen, `${GENERATED_PREFIX} P04 partial · title`, '部分设置已应用', 344, 78, 520, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 partial · subtitle`, '大部分设置已完成，仍有 2 项未能完成', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 partial · result section`, '结果反馈', 344, 197, 240, 32, 19, C.text, boldStyle);
  const result = frame(screen, `${GENERATED_PREFIX} P04 partial · result card`, 344, 232, 1093, 168, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  frame(result, `${GENERATED_PREFIX} P04 partial · warning surface`, 27, 26, 72, 72, '#FFF8EC', {
    radius: 36,
    stroke: '#F0C98C',
    strokeWeight: 2
  });
  icon(result, `${GENERATED_PREFIX} P04 partial · warning icon`, 'warning', 43, 42, 40, C.orange);
  text(result, `${GENERATED_PREFIX} P04 partial · result title`, '部分设置未完成', 124, 24, 360, 30, 19, C.text, mediumStyle);
  text(result, `${GENERATED_PREFIX} P04 partial · result summary`, '有 2 项设置未能完成，已完成的设置保持当前状态', 124, 55, 700, 28, 16, C.text, regularStyle);
  frame(result, `${GENERATED_PREFIX} P04 partial · result divider`, 120, 102, 947, 1, C.border);
  text(result, `${GENERATED_PREFIX} P04 partial · snapshot hint`, '如需撤销本次操作，可直接恢复应用前的状态', 124, 113, 520, 28, 15, C.secondary, regularStyle);

  const restoreButton = frame(result, `${GENERATED_PREFIX} P04 partial · restore-before button`, 640, 113, 200, 44, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(restoreButton, `${GENERATED_PREFIX} P04 partial · restore-before label`, '恢复应用前状态', 0, 0, 200, 44, 15, C.blue, mediumStyle, { align: 'CENTER' });
  const returnButton = frame(result, `${GENERATED_PREFIX} P04 partial · return settings button`, 858, 113, 200, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(returnButton, `${GENERATED_PREFIX} P04 partial · return settings label`, '返回设置', 0, 0, 200, 44, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 partial · operation section`, '操作记录', 344, 420, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 partial · operation records`, 344, 456, 1093, APPLY_RESULT_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  // Keep the snapshot as the first completed operation; failed settings remain visible without auto rollback.
  const operations = [
    ['应用前状态已保存 · 可在本页恢复', 'snapshot', '已完成', true],
    ['右键菜单显示方式', 'menuBox', '已完成', false],
    ['托盘图标', 'tray', '已完成', false],
    ['开始按钮位置', 'tile', '已完成', false],
    ['搜索显示方式', 'search', '已完成', false],
    ['任务视图按钮', 'window', '已完成', false],
    ['小组件按钮', 'tile', '已完成', false],
    ['Alt+Tab Edge 标签', 'altTab', '已完成', false],
    ['Windows Update', 'update', '应用失败', false],
    ['应用安全提示（UAC）', 'shield', '应用失败', false]
  ];
  operations.forEach(([label, iconType, status, snapshot], index) => {
    addApplyPartialOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, status, snapshot);
    if (!snapshot && (status === '应用失败' || status === '验证失败')) {
      addHotspot(records, `展开失败详情 · ${label}`, APPLY_EXPAND_X, 16 + index * APPLY_ROW_HEIGHT, 25, APPLY_ROW_HEIGHT, `P04 partial → 在当前行展开 ${label} 的错误详情；不跳转页面`);
    }
  });

  frame(screen, `${GENERATED_PREFIX} P04 partial · option scroll track`, 1474, 456, 8, APPLY_RESULT_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 partial · option scroll thumb`, 1474, 456, 8, 360, '#8F8F8F', { radius: 4 });

  addHotspot(screen, '恢复应用前状态', 344 + 640, 232 + 113, 200, 44, 'P04 partial → 使用本次应用前快照恢复；不创建新快照');
  addHotspot(screen, '返回设置', 344 + 858, 232 + 113, 200, 44, 'P04 partial → P02；返回系统设置调整目标');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04Failure() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_FAILURE_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_FAILURE_NAME, 16000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  addP04Shell(screen, 'P04 failure');

  text(screen, `${GENERATED_PREFIX} P04 failure · title`, '应用失败', 344, 78, 520, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 failure · subtitle`, '没有设置成功应用，请查看失败原因', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 failure · result section`, '结果反馈', 344, 197, 240, 32, 19, C.text, boldStyle);
  const result = frame(screen, `${GENERATED_PREFIX} P04 failure · result card`, 344, 232, 1093, 168, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  frame(result, `${GENERATED_PREFIX} P04 failure · warning surface`, 27, 26, 72, 72, '#FFF8EC', {
    radius: 36,
    stroke: '#F0C98C',
    strokeWeight: 2
  });
  icon(result, `${GENERATED_PREFIX} P04 failure · warning icon`, 'warning', 43, 42, 40, C.orange);
  text(result, `${GENERATED_PREFIX} P04 failure · result title`, '应用失败', 124, 24, 360, 30, 19, C.text, mediumStyle);
  text(result, `${GENERATED_PREFIX} P04 failure · result summary`, '9 个设置均未能完成，请查看失败原因', 124, 55, 700, 28, 16, C.text, regularStyle);
  frame(result, `${GENERATED_PREFIX} P04 failure · result divider`, 120, 102, 947, 1, C.border);
  text(result, `${GENERATED_PREFIX} P04 failure · error hint`, '点击失败项目可查看详细原因', 124, 113, 520, 28, 15, C.secondary, regularStyle);
  const returnButton = frame(result, `${GENERATED_PREFIX} P04 failure · return settings button`, 858, 113, 200, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(returnButton, `${GENERATED_PREFIX} P04 failure · return settings label`, '返回设置', 0, 0, 200, 44, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 failure · operation section`, '操作记录', 344, 420, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 failure · operation records`, 344, 456, 1093, APPLY_RESULT_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  const operations = [
    ['应用前状态已保存 · 本次设置未成功应用', 'snapshot', '已完成', true],
    ['右键菜单显示方式', 'menuBox', '应用失败', false],
    ['托盘图标', 'tray', '应用失败', false],
    ['开始按钮位置', 'tile', '应用失败', false],
    ['搜索显示方式', 'search', '应用失败', false],
    ['任务视图按钮', 'window', '应用失败', false],
    ['小组件按钮', 'tile', '应用失败', false],
    ['Alt+Tab Edge 标签', 'altTab', '应用失败', false],
    ['Windows Update', 'update', '应用失败', false],
    ['应用安全提示（UAC）', 'shield', '应用失败', false]
  ];
  operations.forEach(([label, iconType, status, snapshot], index) => {
    addApplyFailureOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, status, snapshot);
    if (!snapshot) {
      addHotspot(records, `展开失败详情 · ${label}`, APPLY_EXPAND_X, 16 + index * APPLY_ROW_HEIGHT, 25, APPLY_ROW_HEIGHT, `P04 failure → 在当前行展开 ${label} 的错误详情；不跳转页面`);
    }
  });

  frame(screen, `${GENERATED_PREFIX} P04 failure · option scroll track`, 1474, 456, 8, APPLY_RESULT_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 failure · option scroll thumb`, 1474, 456, 8, 360, '#8F8F8F', { radius: 4 });

  addHotspot(screen, '返回设置', 344 + 858, 232 + 113, 200, 44, 'P04 failure → P02；返回系统设置调整目标');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04VerifyFailure() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_VERIFY_FAILURE_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_VERIFY_FAILURE_NAME, 18000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  addP04Shell(screen, 'P04 verify failure');

  text(screen, `${GENERATED_PREFIX} P04 verify failure · title`, '验证失败', 344, 78, 520, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 verify failure · subtitle`, '部分设置的最终状态无法确认', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 verify failure · result section`, '结果反馈', 344, 197, 240, 32, 19, C.text, boldStyle);
  const result = frame(screen, `${GENERATED_PREFIX} P04 verify failure · result card`, 344, 232, 1093, 168, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  frame(result, `${GENERATED_PREFIX} P04 verify failure · warning surface`, 27, 26, 72, 72, '#FFF8EC', {
    radius: 36,
    stroke: '#F0C98C',
    strokeWeight: 2
  });
  icon(result, `${GENERATED_PREFIX} P04 verify failure · warning icon`, 'warning', 43, 42, 40, C.orange);
  text(result, `${GENERATED_PREFIX} P04 verify failure · result title`, '验证失败', 124, 24, 360, 30, 19, C.text, mediumStyle);
  text(result, `${GENERATED_PREFIX} P04 verify failure · result summary`, '7 个设置已完成，2 个设置无法确认最终状态', 124, 55, 760, 28, 16, C.text, regularStyle);
  frame(result, `${GENERATED_PREFIX} P04 verify failure · result divider`, 120, 102, 947, 1, C.border);
  text(result, `${GENERATED_PREFIX} P04 verify failure · error hint`, '可查看失败项目，或恢复应用前状态', 124, 113, 520, 28, 15, C.secondary, regularStyle);
  const restoreButton = frame(result, `${GENERATED_PREFIX} P04 verify failure · restore-before button`, 640, 113, 200, 44, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(restoreButton, `${GENERATED_PREFIX} P04 verify failure · restore-before label`, '恢复应用前状态', 0, 0, 200, 44, 15, C.blue, mediumStyle, { align: 'CENTER' });
  const returnButton = frame(result, `${GENERATED_PREFIX} P04 verify failure · return settings button`, 858, 113, 200, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(returnButton, `${GENERATED_PREFIX} P04 verify failure · return settings label`, '返回设置', 0, 0, 200, 44, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 verify failure · operation section`, '操作记录', 344, 420, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 verify failure · operation records`, 344, 456, 1093, APPLY_RESULT_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  // Verification failure means the writes completed, but two final states cannot be confirmed.
  const operations = [
    ['应用前状态已保存 · 可在本页恢复', 'snapshot', '已完成', true],
    ['右键菜单显示方式', 'menuBox', '已完成', false],
    ['托盘图标', 'tray', '已完成', false],
    ['开始按钮位置', 'tile', '已完成', false],
    ['搜索显示方式', 'search', '已完成', false],
    ['任务视图按钮', 'window', '已完成', false],
    ['小组件按钮', 'tile', '已完成', false],
    ['Alt+Tab Edge 标签', 'altTab', '已完成', false],
    ['Windows Update', 'update', '验证失败', false],
    ['应用安全提示（UAC）', 'shield', '验证失败', false]
  ];
  operations.forEach(([label, iconType, status, snapshot], index) => {
    addApplyVerifyFailureOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, status, snapshot);
    if (status === '验证失败') {
      addHotspot(records, `展开验证详情 · ${label}`, APPLY_EXPAND_X, 16 + index * APPLY_ROW_HEIGHT, 25, APPLY_ROW_HEIGHT, `P04 verification failure → 在当前行展开 ${label} 的验证说明；不跳转页面`);
    }
  });

  frame(screen, `${GENERATED_PREFIX} P04 verify failure · option scroll track`, 1474, 456, 8, APPLY_RESULT_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 verify failure · option scroll thumb`, 1474, 456, 8, 360, '#8F8F8F', { radius: 4 });

  addHotspot(screen, '恢复应用前状态', 344 + 640, 232 + 113, 200, 44, 'P04 verification failure → 使用本次应用前快照恢复；不创建新快照');
  addHotspot(screen, '返回设置', 344 + 858, 232 + 113, 200, 44, 'P04 verification failure → P02；返回系统设置调整目标');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04Restart() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_RESTART_NAME);
  await prepareFonts();

  const screen = frame(page, SCREEN_P04_RESTART_NAME, 20000, 40, 1536, 1024, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;

  addP04Shell(screen, 'P04 restart');

  text(screen, `${GENERATED_PREFIX} P04 restart · title`, '需要重启 Windows', 344, 78, 620, 56, 34, C.text, boldStyle);
  text(screen, `${GENERATED_PREFIX} P04 restart · subtitle`, '部分更改将在重启 Windows 后生效', 344, 131, 620, 28, 15, C.secondary, regularStyle);

  text(screen, `${GENERATED_PREFIX} P04 restart · result section`, '结果反馈', 344, 197, 240, 32, 19, C.text, boldStyle);
  const result = frame(screen, `${GENERATED_PREFIX} P04 restart · result card`, 344, 232, 1093, 168, C.white, {
    radius: 14,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14)
  });
  frame(result, `${GENERATED_PREFIX} P04 restart · info surface`, 27, 26, 72, 72, '#F1F6FF', {
    radius: 36,
    stroke: '#AFC8F3',
    strokeWeight: 2
  });
  icon(result, `${GENERATED_PREFIX} P04 restart · info icon`, 'info', 43, 42, 40, C.blueDeep);
  text(result, `${GENERATED_PREFIX} P04 restart · result title`, '设置已应用', 124, 24, 360, 30, 19, C.text, mediumStyle);
  text(result, `${GENERATED_PREFIX} P04 restart · result summary`, '部分更改需要重启 Windows 后生效', 124, 55, 700, 28, 16, C.text, regularStyle);
  frame(result, `${GENERATED_PREFIX} P04 restart · result divider`, 120, 102, 947, 1, C.border);
  text(result, `${GENERATED_PREFIX} P04 restart · restart hint`, '请保存工作后，在方便时重启 Windows', 124, 113, 520, 28, 15, C.secondary, regularStyle);
  const laterButton = frame(result, `${GENERATED_PREFIX} P04 restart · later button`, 640, 113, 150, 44, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(laterButton, `${GENERATED_PREFIX} P04 restart · later label`, '稍后处理', 0, 0, 150, 44, 15, C.blue, mediumStyle, { align: 'CENTER' });
  const restartButton = frame(result, `${GENERATED_PREFIX} P04 restart · restart button`, 808, 113, 250, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(restartButton, `${GENERATED_PREFIX} P04 restart · restart label`, '立即重启', 0, 0, 250, 44, 16, C.white, mediumStyle, { align: 'CENTER' });

  text(screen, `${GENERATED_PREFIX} P04 restart · operation section`, '操作记录', 344, 420, 240, 32, 19, C.text, boldStyle);
  const records = frame(screen, `${GENERATED_PREFIX} P04 restart · operation records`, 344, 456, 1093, APPLY_RESULT_RECORDS_HEIGHT, C.white, {
    radius: 13,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#8394BC', 0.08, 5, 14),
    clipsContent: true
  });

  const operations = [
    ['应用前状态已保存 · 可在恢复快照中撤销此次操作', 'snapshot', true],
    ['右键菜单显示方式', 'menuBox', false],
    ['托盘图标', 'tray', false],
    ['开始按钮位置', 'tile', false],
    ['搜索显示方式', 'search', false],
    ['任务视图按钮', 'window', false],
    ['小组件按钮', 'tile', false],
    ['Alt+Tab Edge 标签', 'altTab', false],
    ['Windows Update', 'update', false],
    ['应用安全提示（UAC）', 'shield', false]
  ];
  operations.forEach(([label, iconType, snapshot], index) => {
    addApplySuccessOperationRow(records, index + 1, 16 + index * APPLY_ROW_HEIGHT, label, iconType, snapshot);
  });

  frame(screen, `${GENERATED_PREFIX} P04 restart · option scroll track`, 1474, 456, 8, APPLY_RESULT_RECORDS_HEIGHT, C.borderSoft, { radius: 4 });
  frame(screen, `${GENERATED_PREFIX} P04 restart · option scroll thumb`, 1474, 456, 8, 360, '#8F8F8F', { radius: 4 });

  addHotspot(screen, '稍后处理重启', 344 + 640, 232 + 113, 150, 44, 'P04 restart → 保持当前页面，不立即重启 Windows');
  addHotspot(screen, '立即重启 Windows', 344 + 808, 232 + 113, 250, 44, 'P04 restart → 调用 Windows 重启；实际应用中先保存工作并发起重启');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP04RestoreConfirm() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P04_RESTORE_CONFIRM_NAME);
  await prepareFonts();

  let base = page.children.find((item) => item.type === 'FRAME' && item.name === SCREEN_P04_PARTIAL_NAME);
  if (!base) {
    await buildP04Partial();
    base = page.children.find((item) => item.type === 'FRAME' && item.name === SCREEN_P04_PARTIAL_NAME);
  }
  if (!base) throw new Error('找不到 P04 部分成功结果页，无法创建恢复确认态');

  // Reuse the approved partial-result composition as the background so the modal is a true same-page state.
  const screen = base.clone();
  screen.name = SCREEN_P04_RESTORE_CONFIRM_NAME;
  screen.x = 22000;
  screen.y = 40;
  renameDescendants(screen, 'P04 partial', 'P04 restore confirm');
  const backgroundHotspots = findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`));
  backgroundHotspots.forEach((node) => node.remove());

  // The modal is an in-place confirmation: no new snapshot is created and the existing application-before snapshot is reused.
  frame(screen, `${GENERATED_PREFIX} P04 restore confirm · client dim overlay`, 0, 0, 1536, 1024, solid('#5F6C8E', 0.46));
  const modal = frame(screen, `${GENERATED_PREFIX} P04 restore confirm · modal`, 500, 307, 658, 406, C.white, {
    radius: 16,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#44557E', 0.24, 18, 40)
  });
  const headerIcon = frame(modal, `${GENERATED_PREFIX} P04 restore confirm · header icon surface`, 34, 26, 72, 72, '#F1F6FF', {
    radius: 36,
    stroke: '#B8D0FF',
    strokeWeight: 1
  });
  icon(headerIcon, `${GENERATED_PREFIX} P04 restore confirm · header icon`, 'reload', 16, 16, 40, C.blueDeep);
  text(modal, `${GENERATED_PREFIX} P04 restore confirm · title`, '恢复应用前状态', 124, 25, 480, 44, 28, C.text, mediumStyle);
  frame(modal, `${GENERATED_PREFIX} P04 restore confirm · divider`, 42, 111, 574, 1, C.border);
  text(modal, `${GENERATED_PREFIX} P04 restore confirm · description`, '将直接使用本次应用开始前保存的状态，恢复本次应用涉及的设置。', 42, 129, 574, 28, 15, C.secondary, regularStyle);

  const snapshot = frame(modal, `${GENERATED_PREFIX} P04 restore confirm · snapshot card`, 42, 178, 574, 80, '#F5FBF6', {
    radius: 12,
    stroke: '#D3EBD7',
    strokeWeight: 1
  });
  const snapshotIcon = frame(snapshot, `${GENERATED_PREFIX} P04 restore confirm · snapshot check surface`, 20, 20, 40, 40, C.white, {
    radius: 20,
    stroke: C.green,
    strokeWeight: 2
  });
  icon(snapshotIcon, `${GENERATED_PREFIX} P04 restore confirm · snapshot check`, 'check', 8, 8, 24, C.green);
  text(snapshot, `${GENERATED_PREFIX} P04 restore confirm · snapshot title`, '应用前状态已保存', 82, 13, 450, 26, 16, C.text, mediumStyle);
  text(snapshot, `${GENERATED_PREFIX} P04 restore confirm · snapshot description`, '恢复失败时仍可使用这份状态再次重试。', 82, 42, 450, 24, 14, C.secondary, regularStyle);
  text(modal, `${GENERATED_PREFIX} P04 restore confirm · restore hint`, '已完成的设置也会恢复到应用开始前的状态。', 42, 275, 574, 26, 15, C.secondary, regularStyle);

  const cancelButton = frame(modal, `${GENERATED_PREFIX} P04 restore confirm · cancel button`, 368, 333, 116, 44, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(cancelButton, `${GENERATED_PREFIX} P04 restore confirm · cancel label`, '取消', 0, 0, 116, 44, 15, C.navy, mediumStyle, { align: 'CENTER' });
  const confirmButton = frame(modal, `${GENERATED_PREFIX} P04 restore confirm · confirm button`, 500, 333, 116, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(confirmButton, `${GENERATED_PREFIX} P04 restore confirm · confirm label`, '确认恢复', 0, 0, 116, 44, 15, C.white, mediumStyle, { align: 'CENTER' });

  addHotspot(screen, '取消恢复应用前状态', 500 + 368, 307 + 333, 116, 44, 'P04 restore confirm → 关闭确认层；留在当前结果页，不修改设置');
  addHotspot(screen, '确认恢复应用前状态', 500 + 500, 307 + 333, 116, 44, 'P04 restore confirm → 复用应用前快照，不创建新快照；进入恢复与验证流程');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP05Risk() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P05_RISK_NAME);
  await prepareFonts();

  let base = page.children.find((item) => item.type === 'FRAME' && item.name === SCREEN_P02_NAME);
  if (!base) {
    await buildP02();
    base = page.children.find((item) => item.type === 'FRAME' && item.name === SCREEN_P02_NAME);
  }
  if (!base) throw new Error('找不到 P02 系统设置页，无法创建高风险确认态');

  // Keep the approved P02 layout as the background and present risk confirmation in place.
  const screen = base.clone();
  screen.name = SCREEN_P05_RISK_NAME;
  screen.x = 24000;
  screen.y = 40;
  renameDescendants(screen, 'P02', 'P05 risk');
  const backgroundHotspots = findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`));
  backgroundHotspots.forEach((node) => node.remove());

  frame(screen, `${GENERATED_PREFIX} P05 risk · client dim overlay`, 0, 0, 1536, 1024, solid('#5F6C8E', 0.46));
  const modal = frame(screen, `${GENERATED_PREFIX} P05 risk · modal`, 480, 176, 576, 618, C.white, {
    radius: 16,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#44557E', 0.24, 18, 40)
  });

  icon(modal, `${GENERATED_PREFIX} P05 risk · header shield`, 'shield', 34, 22, 42, C.navy);
  text(modal, `${GENERATED_PREFIX} P05 risk · title`, '确认应用高风险设置', 96, 25, 440, 34, 20, C.text, mediumStyle);
  frame(modal, `${GENERATED_PREFIX} P05 risk · header divider`, 32, 77, 512, 1, C.border);
  text(modal, `${GENERATED_PREFIX} P05 risk · changes section`, '本次修改', 32, 92, 200, 26, 15, C.text, mediumStyle);

  const changes = frame(modal, `${GENERATED_PREFIX} P05 risk · changes card`, 32, 119, 512, 221, '#FBFCFF', {
    radius: 12,
    stroke: C.border,
    strokeWeight: 1
  });
  const riskRows = [
    ['Windows Update', '停止更新至 2099-12-31', 'update'],
    ['应用安全提示（UAC）', '不提示管理员提升', 'shield'],
    ['屏幕与睡眠', '永不关闭屏幕；不进入睡眠/休眠', 'window']
  ];
  riskRows.forEach(([title, description, iconType], index) => {
    const y = index * 73;
    const row = frame(changes, `${GENERATED_PREFIX} P05 risk · change ${index + 1} row`, 0, y, 512, 73, null, {});
    icon(row, `${GENERATED_PREFIX} P05 risk · change ${index + 1} icon`, iconType, 20, 17, 32, C.navy);
    text(row, `${GENERATED_PREFIX} P05 risk · change ${index + 1} title`, title, 74, 10, 410, 26, 16, C.text, mediumStyle);
    text(row, `${GENERATED_PREFIX} P05 risk · change ${index + 1} description`, description, 74, 37, 410, 24, 14, C.secondary, regularStyle);
    if (index < 2) frame(row, `${GENERATED_PREFIX} P05 risk · change ${index + 1} divider`, 16, 72, 480, 1, C.borderSoft);
  });

  const impact = frame(modal, `${GENERATED_PREFIX} P05 risk · impact card`, 32, 357, 512, 78, '#FFF9F1', {
    radius: 12,
    stroke: '#F1C897',
    strokeWeight: 1
  });
  icon(impact, `${GENERATED_PREFIX} P05 risk · impact icon`, 'info', 18, 18, 30, '#A45A18');
  text(impact, `${GENERATED_PREFIX} P05 risk · impact title`, '可能的影响', 74, 11, 400, 25, 15, C.text, mediumStyle);
  text(impact, `${GENERATED_PREFIX} P05 risk · impact description`, '可能延迟安全更新、降低防护提示或增加功耗。', 74, 39, 415, 24, 14, C.secondary, regularStyle);

  const snapshot = frame(modal, `${GENERATED_PREFIX} P05 risk · snapshot card`, 32, 451, 512, 80, '#F3F7FF', {
    radius: 12,
    stroke: '#BFD3FF',
    strokeWeight: 1
  });
  addSnapshotIcon(snapshot, 'P05 risk snapshot', 18, 11);
  text(snapshot, `${GENERATED_PREFIX} P05 risk · snapshot title`, '应用前会自动保存快照', 88, 13, 390, 26, 16, C.blueDeep, mediumStyle);
  text(snapshot, `${GENERATED_PREFIX} P05 risk · snapshot description`, '可在“恢复快照”中撤销此次操作。', 88, 42, 390, 24, 14, C.secondary, regularStyle);

  const cancelButton = frame(modal, `${GENERATED_PREFIX} P05 risk · cancel button`, 242, 557, 140, 44, C.white, {
    radius: 10,
    stroke: '#B8C9F5',
    strokeWeight: 1
  });
  text(cancelButton, `${GENERATED_PREFIX} P05 risk · cancel label`, '取消', 0, 0, 140, 44, 15, C.navy, mediumStyle, { align: 'CENTER' });
  const confirmButton = frame(modal, `${GENERATED_PREFIX} P05 risk · confirm button`, 397, 557, 140, 44, C.blue, {
    radius: 10,
    effects: shadow(C.blue, 0.22, 4, 10)
  });
  text(confirmButton, `${GENERATED_PREFIX} P05 risk · confirm label`, '确认应用', 0, 0, 140, 44, 15, C.white, mediumStyle, { align: 'CENTER' });

  addHotspot(screen, '取消应用高风险设置', 480 + 242, 176 + 557, 140, 44, 'P05 risk → 关闭确认层，返回 P02 系统设置，不写入系统设置');
  addHotspot(screen, '确认应用高风险设置', 480 + 397, 176 + 557, 140, 44, 'P05 risk → 进入 P04 应用进度；应用前先保存快照');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`)).length
  };
}

async function buildP05RiskExact() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  removeScreen(page, SCREEN_P05_RISK_NAME);

  // P05 is a fixed modal composition with a different approved canvas (1595 × 986).
  // Keep the complete approved raster so the dimmed context, modal material and typography remain 1:1.
  const screen = frame(page, SCREEN_P05_RISK_NAME, 24000, 40, 1595, 986, C.canvas, {
    radius: 18,
    stroke: C.border,
    strokeWeight: 1,
    effects: shadow('#7D8EB8', 0.12, 12, 28)
  });
  screen.clipsContent = true;
  addReferenceCrop(screen, 'P05 complete reference', REFERENCE_FRAME_NAMES.p05, 0, 0, 1595, 986, 0, 0);

  // Transparent hit areas keep the approved pixels untouched while preserving prototype navigation.
  addHotspot(screen, '取消应用高风险设置', 751, 733, 140, 44, 'P05 risk → 关闭确认层，返回 P02 系统设置，不写入系统设置');
  addHotspot(screen, '确认应用高风险设置', 907, 733, 140, 44, 'P05 risk → 进入 P04 应用进度；应用前先保存快照');

  figma.currentPage.selection = [screen];
  return {
    screenId: screen.id,
    screenName: screen.name,
    pageId: page.id,
    font: { family: fontFamily, regularStyle, mediumStyle, boldStyle },
    nativeLayerCount: countDescendants(screen),
    hotspotCount: findDescendants(screen, (node) => node.name.startsWith(GENERATED_PREFIX + ' Hotspot')).length
  };
}

async function cleanP01() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeGenerated(page);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP02() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P02_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP03() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P03_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP03Detail() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P03_DETAIL_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP03Confirm() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P03_CONFIRM_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP03DefaultConfirm() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P03_DEFAULT_CONFIRM_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04Success() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_SUCCESS_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04Partial() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_PARTIAL_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04Failure() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_FAILURE_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04VerifyFailure() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_VERIFY_FAILURE_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04Restart() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_RESTART_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP04RestoreConfirm() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P04_RESTORE_CONFIRM_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

async function cleanP05Risk() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);
  const removed = removeScreen(page, SCREEN_P05_RISK_NAME);
  figma.currentPage.selection = [];
  return { removed };
}

function prototypeScreen(page, name) {
  const screen = page.children.find((item) => item.type === 'FRAME' && item.name === name);
  if (!screen) throw new Error(`找不到原生页面「${name}」；请先生成全部页面。`);
  return screen;
}

function prototypeHotspot(screen, label) {
  const name = `${GENERATED_PREFIX} Hotspot · ${label}`;
  const hotspot = findDescendants(screen, (node) => node.name === name)[0];
  if (!hotspot) throw new Error(`找不到原型热区「${label}」；请重新生成对应页面。`);
  return hotspot;
}

function prototypeNavigateAction(destinationId) {
  return {
    type: 'NODE',
    destinationId,
    navigation: 'NAVIGATE',
    transition: {
      type: 'DISSOLVE',
      easing: { type: 'EASE_IN_AND_OUT' },
      duration: 0.18
    },
    preserveScrollPosition: false
  };
}

function prototypeReaction(action, trigger = { type: 'ON_CLICK' }) {
  return [{ trigger, actions: [action] }];
}

async function connectPrototype() {
  const page = figma.root.children.find((item) => item.type === 'PAGE' && item.name === '01 · MVP Screens');
  if (!page) throw new Error('找不到 Figma 页面「01 · MVP Screens」');
  await figma.setCurrentPageAsync(page);

  const screens = {
    p01: prototypeScreen(page, SCREEN_NAME),
    p02: prototypeScreen(page, SCREEN_P02_NAME),
    p03: prototypeScreen(page, SCREEN_P03_NAME),
    p03Detail: prototypeScreen(page, SCREEN_P03_DETAIL_NAME),
    p03Confirm: prototypeScreen(page, SCREEN_P03_CONFIRM_NAME),
    p03DefaultConfirm: prototypeScreen(page, SCREEN_P03_DEFAULT_CONFIRM_NAME),
    p04: prototypeScreen(page, SCREEN_P04_NAME),
    p04Success: prototypeScreen(page, SCREEN_P04_SUCCESS_NAME),
    p04Partial: prototypeScreen(page, SCREEN_P04_PARTIAL_NAME),
    p04Failure: prototypeScreen(page, SCREEN_P04_FAILURE_NAME),
    p04VerifyFailure: prototypeScreen(page, SCREEN_P04_VERIFY_FAILURE_NAME),
    p04Restart: prototypeScreen(page, SCREEN_P04_RESTART_NAME),
    p04RestoreConfirm: prototypeScreen(page, SCREEN_P04_RESTORE_CONFIRM_NAME),
    p05: prototypeScreen(page, SCREEN_P05_RISK_NAME)
  };

  const routes = [
    ['navigate', screens.p01, '进入系统设置', screens.p02],
    ['navigate', screens.p01, '进入恢复快照', screens.p03],
    ['navigate', screens.p01, '查看快照详情', screens.p03Detail],
    ['navigate', screens.p01, '应用全部目标', screens.p04],
    ['navigate', screens.p02, '应用更改', screens.p05],
    ['navigate', screens.p03, '恢复 Windows 默认', screens.p03DefaultConfirm],
    ...[1, 2, 3, 4, 5].flatMap((index) => [
      ['navigate', screens.p03, `查看并恢复快照 ${index}`, screens.p03Detail]
    ]),
    ['back', screens.p03Detail, '返回恢复快照'],
    ['navigate', screens.p03Detail, '开始执行', screens.p03Confirm],
    ['back', screens.p03Confirm, '取消恢复此快照'],
    ['navigate', screens.p03Confirm, '确认恢复此快照', screens.p04],
    ['back', screens.p03DefaultConfirm, '取消恢复 Windows 默认'],
    ['navigate', screens.p03DefaultConfirm, '确认恢复 Windows 默认', screens.p04],
    ['navigate', screens.p04Success, '返回设置', screens.p02],
    ['navigate', screens.p04Partial, '恢复应用前状态', screens.p04RestoreConfirm],
    ['navigate', screens.p04Partial, '返回设置', screens.p02],
    ['navigate', screens.p04Failure, '返回设置', screens.p02],
    ['navigate', screens.p04VerifyFailure, '恢复应用前状态', screens.p04RestoreConfirm],
    ['navigate', screens.p04VerifyFailure, '返回设置', screens.p02],
    ['back', screens.p04RestoreConfirm, '取消恢复应用前状态'],
    ['navigate', screens.p04RestoreConfirm, '确认恢复应用前状态', screens.p04],
    ['back', screens.p05, '取消应用高风险设置'],
    ['navigate', screens.p05, '确认应用高风险设置', screens.p04]
  ];

  // Validate every click target before changing any reactions, so a stale page cannot leave a half-wired prototype.
  const resolved = routes.map(([kind, source, label, destination]) => ({
    kind,
    source,
    label,
    destination,
    hotspot: prototypeHotspot(source, label)
  }));

  for (const route of resolved) {
    const action = route.kind === 'back'
      ? { type: 'BACK' }
      : prototypeNavigateAction(route.destination.id);
    await route.hotspot.setReactionsAsync(prototypeReaction(action));
  }

  // The apply screen is a process state. Attach AFTER_TIMEOUT to the
  // top-level screen frame so the presentation player starts the timer as
  // soon as P04 is entered, without requiring a click on a visible child.
  // Figma Desktop 126.8 currently serializes AFTER_TIMEOUT values as seconds
  // in the native prototype editor, even though the Plugin API types the
  // field as milliseconds. Use 1.5 here so the editor/player stores 1500ms.
  await screens.p04.setReactionsAsync(prototypeReaction(
    prototypeNavigateAction(screens.p04Success.id),
    { type: 'AFTER_TIMEOUT', timeout: 1.5 }
  ));

  figma.currentPage.selection = [screens.p01];
  if (figma.viewport && typeof figma.viewport.scrollAndZoomIntoView === 'function') {
    figma.viewport.scrollAndZoomIntoView([screens.p01]);
  }

  const hotspots = findDescendants(page, (node) => node.name.startsWith(`${GENERATED_PREFIX} Hotspot`));
  const wiredHotspots = hotspots.filter((node) => node.reactions && node.reactions.length > 0);
  return {
    pageId: page.id,
    connectedRoutes: resolved.length + 1,
    wiredHotspots: wiredHotspots.length,
    hotspotCount: hotspots.length,
    intentionallyStatic: hotspots.length - wiredHotspots.length
  };
}

figma.showUI(__html__, { width: 360, height: 560, themeColors: true });
figma.ui.onmessage = async (message) => {
  try {
    // Reference frames live on a lazy-loaded page in Figma Desktop. Load every page
    // before cloning the approved raster so exact crops never fall back to a redraw.
    if (typeof message.type === 'string' && message.type.startsWith('build-')) {
      await figma.loadAllPagesAsync();
    }
    if (message.type === 'build-p01') {
      const result = await buildP01();
      figma.ui.postMessage({ ok: true, message: `P01 原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p02') {
      const result = await buildP02();
      figma.ui.postMessage({ ok: true, message: `P02 原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p03') {
      const result = await buildP03();
      figma.ui.postMessage({ ok: true, message: `P03 原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p03-detail') {
      const result = await buildP03Detail();
      figma.ui.postMessage({ ok: true, message: `P03 快照详情原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p03-confirm') {
      const result = await buildP03Confirm('snapshot');
      figma.ui.postMessage({ ok: true, message: `P03 恢复快照确认原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p03-default-confirm') {
      const result = await buildP03Confirm('default');
      figma.ui.postMessage({ ok: true, message: `P03 恢复 Windows 默认确认原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04') {
      const result = await buildP04();
      figma.ui.postMessage({ ok: true, message: `P04 应用进度原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-success') {
      const result = await buildP04Success();
      figma.ui.postMessage({ ok: true, message: `P04 应用结果成功原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-partial') {
      const result = await buildP04Partial();
      figma.ui.postMessage({ ok: true, message: `P04 应用结果部分成功原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-failure') {
      const result = await buildP04Failure();
      figma.ui.postMessage({ ok: true, message: `P04 应用结果失败原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-verify-failure') {
      const result = await buildP04VerifyFailure();
      figma.ui.postMessage({ ok: true, message: `P04 验证失败结果原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-restart') {
      const result = await buildP04Restart();
      figma.ui.postMessage({ ok: true, message: `P04 需要重启结果原生页面已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p04-restore-confirm') {
      const result = await buildP04RestoreConfirm();
      figma.ui.postMessage({ ok: true, message: `P04 恢复应用前状态确认态已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'build-p05-risk') {
      const result = await buildP05RiskExact();
      figma.ui.postMessage({ ok: true, message: `P05 高风险设置确认态已生成：${result.nativeLayerCount} 个可编辑图层；已预留 ${result.hotspotCount} 个原型热区。` });
    } else if (message.type === 'connect-prototype') {
      const result = await connectPrototype();
      figma.ui.postMessage({ ok: true, message: `Prototype 连线已完成：${result.connectedRoutes} 条反应；${result.wiredHotspots}/${result.hotspotCount} 个热区已接入，${result.intentionallyStatic} 个保留为静态或待补充状态。` });
    } else if (message.type === 'clean-p01') {
      const result = await cleanP01();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P01。' });
    } else if (message.type === 'clean-p02') {
      const result = await cleanP02();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P02。' });
    } else if (message.type === 'clean-p03') {
      const result = await cleanP03();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P03。' });
    } else if (message.type === 'clean-p03-detail') {
      const result = await cleanP03Detail();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P03 快照详情。' });
    } else if (message.type === 'clean-p03-confirm') {
      const result = await cleanP03Confirm();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P03 恢复确认。' });
    } else if (message.type === 'clean-p03-default-confirm') {
      const result = await cleanP03DefaultConfirm();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P03 默认恢复确认。' });
    } else if (message.type === 'clean-p04') {
      const result = await cleanP04();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 应用进度。' });
    } else if (message.type === 'clean-p04-success') {
      const result = await cleanP04Success();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 应用结果成功页。' });
    } else if (message.type === 'clean-p04-partial') {
      const result = await cleanP04Partial();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 应用结果部分成功页。' });
    } else if (message.type === 'clean-p04-failure') {
      const result = await cleanP04Failure();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 应用结果失败页。' });
    } else if (message.type === 'clean-p04-verify-failure') {
      const result = await cleanP04VerifyFailure();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 验证失败结果页。' });
    } else if (message.type === 'clean-p04-restart') {
      const result = await cleanP04Restart();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 需要重启结果页。' });
    } else if (message.type === 'clean-p04-restore-confirm') {
      const result = await cleanP04RestoreConfirm();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P04 恢复应用前状态确认态。' });
    } else if (message.type === 'clean-p05-risk') {
      const result = await cleanP05Risk();
      figma.ui.postMessage({ ok: true, message: result.removed.length ? `已删除 ${result.removed.length} 个本工具生成的节点。` : '没有找到本工具生成的 P05 高风险设置确认态。' });
    }
  } catch (error) {
    const message = error && error.message ? error.message : (error instanceof Error ? error.message : String(error));
    const stack = error && error.stack && error.stack !== message ? ` ${error.stack}` : '';
    const detail = `${message}${stack}`;
    figma.ui.postMessage({ ok: false, message: `生成失败：${detail}` });
  }
};
