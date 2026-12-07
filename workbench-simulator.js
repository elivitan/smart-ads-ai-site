'use strict';
/* ==========================================================================
   Bamzal Interactive Product Theatre, Profit Loop Explorer, ROAS Lab & Modals
   100% Vanilla JS • Profit-First Merchant Copy • Zero Runtime Dependencies
   ========================================================================== */
(function () {
  const LOGOS = {
    dark: '/assets/bamzal-b-mark-dark.png',
    light: '/assets/bamzal-b-mark-light.png'
  };

  const PILOT_STORES = {
    textilura: {
      id: 'textilura',
      domain: 'textilura-home.myshopify.com',
      name: 'Textilura',
      image: '/assets/demo-textilura.webp',
      category: 'Organic Home Linen & Textiles',
      heroProduct: 'Organic Stone-Washed Oatmeal Linen Duvet & Pillow Set',
      price: 240,
      cogs: 74,
      feesPct: 11,
      grossMarginPct: 69.2,
      breakEvenRoas: 1.72,
      currentRoas: 2.94,
      projectedRoas: 3.68,
      siteScore: 84,
      mobileSpeed: 92,
      signalsHealthy: 58,
      signalsTotal: 67,
      fixBeforeTitle: 'Double Linen Bedding Set Natural Color - Fast Shipping',
      fixAfterTitle: '100% European Organic Linen Duvet Set (OEKO-TEX) • Breathable All-Season Weave',
      fixBeforeBullet: 'High quality soft fabric, normal machine wash.',
      fixAfterBullet: 'Softens with every wash • Natural thermoregulation • 30-night home trial with free returns.',
      expectedLift: '+14.8%',
      confidenceInterval: '[+9.4%, +19.2%]',
      serpUrl: 'https://textilura.com/products/organic-oatmeal-linen-set',
      blogTitle: 'How to Choose Organic Linen Bedding for Warm Climates: GSM, OEKO-TEX & Care Guide',
      blogExcerpt: '170 GSM European flax wicks moisture 2.4x faster than combed cotton. Here we compare percale weaves against stone-washed linen and detail 4 wash rules for decade-long softness...',
      adOverlay: '30-Night Trial • OEKO-TEX Organic Flax'
    },
    botanika: {
      id: 'botanika',
      domain: 'botanika-lab.myshopify.com',
      name: 'Botanika Lab',
      image: '/assets/demo-botanika.webp',
      category: 'Clean Botanical Skincare',
      heroProduct: 'Olive Squalane & Niacinamide Barrier Renewal Serum 30ml',
      price: 68,
      cogs: 16,
      feesPct: 12,
      grossMarginPct: 76.5,
      breakEvenRoas: 1.55,
      currentRoas: 3.18,
      projectedRoas: 4.05,
      siteScore: 79,
      mobileSpeed: 89,
      signalsHealthy: 54,
      signalsTotal: 67,
      fixBeforeTitle: 'Botanika Face Serum 30ml for Dry Skin',
      fixAfterTitle: '100% Olive Squalane + 5% Niacinamide Serum • Clinical 14-Day Barrier Repair',
      fixBeforeBullet: 'Daily hydrating serum with natural ingredients.',
      fixAfterBullet: 'Dermatologist-tested for sensitive skin • Fragrance-free • Zero-grease rapid absorption.',
      expectedLift: '+17.2%',
      confidenceInterval: '[+11.1%, +22.6%]',
      serpUrl: 'https://botanikalab.com/products/olive-squalane-barrier-serum',
      blogTitle: 'Olive Squalane vs. Hyaluronic Acid: When Your Skin Barrier Needs Biomimetic Lipids',
      blogExcerpt: 'Hydration without lipid occlusion evaporates within hours. Olive-derived squalane mirrors natural skin lipids closely, locking in moisture alongside 5% niacinamide...',
      adOverlay: 'Dermatologist Tested • 14-Day Barrier Repair'
    },
    atelier_kafe: {
      id: 'atelier_kafe',
      domain: 'atelier-kafe.myshopify.com',
      name: 'Atelier Kafe',
      image: '/assets/demo-atelier-kafe.webp',
      category: 'Specialty Pour-Over & Coffee Gear',
      heroProduct: 'Artisanal Ceramic Pour-Over Dripper & Brushed Brass Kettle Kit',
      price: 145,
      cogs: 48,
      feesPct: 10,
      grossMarginPct: 66.9,
      breakEvenRoas: 1.76,
      currentRoas: 2.65,
      projectedRoas: 3.42,
      siteScore: 88,
      mobileSpeed: 95,
      signalsHealthy: 61,
      signalsTotal: 67,
      fixBeforeTitle: 'Dripper and Kettle Set for Filter Coffee',
      fixAfterTitle: 'Barista Ceramic Pour-Over Set + Precision Gooseneck Brass Kettle • 50 Japanese Filters Included',
      fixBeforeBullet: 'Great for making coffee easily at home.',
      fixAfterBullet: 'Thermal-mass ceramic stability (93°C) • 6mm precision gooseneck spout • 5-year craft warranty.',
      expectedLift: '+12.9%',
      confidenceInterval: '[+8.3%, +17.5%]',
      serpUrl: 'https://atelierkafe.com/products/ceramic-pourover-brass-kit',
      blogTitle: 'Mastering the 1:16 Pour-Over Ratio: How Flow Rate & Thermal Mass Unlock Sweetness',
      blogExcerpt: 'A sweet, balanced filter cup depends as much on ceramic thermal retention and a steady 5g/sec gooseneck flow rate as it does on burr grind uniformity...',
      adOverlay: 'Barista Precision • 50 Japanese Filters Included'
    }
  };

  const PIPELINE_STEPS = [
    {
      id: 'profit_scan',
      badge: '01 • Profit Scan',
      simTab: 'scan',
      title: '67-Signal Profit Scan & True Break-Even ROAS',
      summary: 'Reads product costs, payment and shipping fees, mobile page speed, search schema health, and 14-point Shopify Web Pixel attribution so every decision starts from real net margin.',
      metrics: [
        { label: 'Profit Signals', val: '67' },
        { label: 'Attribution Signals', val: '14' },
        { label: 'Storefront Checks', val: '10' }
      ]
    },
    {
      id: 'growth_plan',
      badge: '02 • Growth Plan',
      simTab: 'scan',
      title: '6 Specialist Engines → Profit-Ranked Growth Plan',
      summary: 'Unit Economics, Attribution, Conversion & SEO, Creative Direction, Paid Media, and Market Intelligence rank every opportunity by the net profit it adds to your store.',
      metrics: [
        { label: 'Specialist Engines', val: '6' },
        { label: 'SEO Checks', val: '42' },
        { label: 'Creative AI Tools', val: '22' }
      ]
    },
    {
      id: 'split_test',
      badge: '03 • Test Before Scale',
      simTab: 'fix',
      title: 'Test-Before-You-Scale: Controlled 50/50 Split Tests',
      summary: 'Untested page and offer ideas run as capped 50/50 A/B experiments first — proving conversion lift before you commit larger ad budgets.',
      metrics: [
        { label: 'Confidence Target', val: '85%+' },
        { label: 'A/B Traffic Split', val: '50 / 50' },
        { label: 'Blind Spend Risk', val: '0%' }
      ]
    },
    {
      id: 'guardrails',
      badge: '04 • 20 Spend Guardrails',
      simTab: 'guards',
      title: '20 Spend & Margin Guardrails + 1-Click Undo',
      summary: 'Every storefront or ad change passes 20 automated checks — daily budget caps, net margin floors, low-stock ad freezes, merchant approval locks, and 1-click undo.',
      metrics: [
        { label: 'Safety Checks', val: '20' },
        { label: 'Channel Connectors', val: '14' },
        { label: 'New Ads Default', val: 'PAUSED' }
      ]
    }
  ];

  const params = new URLSearchParams(window.location.search);
  const initialTab = ['scan', 'fix', 'studio', 'seo', 'campaigns', 'guards'].includes(params.get('tab'))
    ? params.get('tab')
    : 'fix';
  const initialStore = PILOT_STORES[params.get('store')] ? params.get('store') : 'textilura';

  const state = {
    activePipelineId: 'profit_scan',
    selectedStoreId: initialStore,
    simTab: initialTab,
    scanRunning: false,
    scanCompletedCount: 6,
    fixWordDiff: true,
    fixAppliedByStore: { textilura: false, botanika: false, atelier_kafe: false },
    fixSubFilter: 'ready',
    studioCredits: 200,
    studioSplit: 68,
    studioAspect: '1:1',
    studioTools: { relight: true, sharpen: true, overlay: true, readiness: true },
    seoAfterMode: true,
    seoQueueFilter: 'all',
    seoAppliedByStore: { textilura: false, botanika: false, atelier_kafe: false },
    blogDraftSaved: false,
    selectedAdChannels: { google: true, meta: true, tiktok: true, pinterest: false, microsoft: false },
    campaignDailyBudget: 120,
    campaignDraftCreated: false,
    campaignApprovedActive: false,
    inboxTone: 'warm',
    repliedMessageIds: { msg1: false, msg2: false },
    guardsConfig: { budgetCap: true, marginFloor: true, weigherGate: true, stockoutGuard: true },
    activeGuardTest: 'safe_bid',
    calcSpend: 8000,
    calcAov: 165,
    calcGrossMargin: 68,
    calcFees: 11,
    calcCurrentRoas: 2.6,
    calcLiftPct: 18,
    modal: null,
    toastMessage: null
  };

  let toastTimer = null;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  function brandHtml(darkSurface) {
    const src = darkSurface ? LOGOS.light : LOGOS.dark;
    const cls = darkSurface ? 'brand-wordmark-clean-light' : 'brand-wordmark-clean';
    return '<span class="brand-lockup"><img class="brand-mark" src="' + src + '" alt="" width="26" height="36"><span class="' + cls + '">Bamzal</span></span>';
  }

  window.showBmzToast = function (msg) {
    state.toastMessage = msg;
    if (toastTimer) clearTimeout(toastTimer);
    renderToastAndModal();
    toastTimer = setTimeout(function () {
      state.toastMessage = null;
      renderToastAndModal();
    }, 3400);
  };

  window.copyBmzText = function (text, toastMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        window.showBmzToast(toastMsg);
      }).catch(function () {
        fallbackCopy(text, toastMsg);
      });
    } else {
      fallbackCopy(text, toastMsg);
    }
  };

  function fallbackCopy(text, toastMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    window.showBmzToast(toastMsg);
  }

  window.bmzJumpToSimulator = function (tab) {
    state.simTab = tab || 'fix';
    const wb = document.getElementById('bamzal-workbench-mount');
    if (wb) {
      renderAll();
      wb.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = '/demo?tab=' + encodeURIComponent(state.simTab) + '&store=' + encodeURIComponent(state.selectedStoreId);
    }
  };

  window.bmzSelectStore = function (storeId) {
    if (PILOT_STORES[storeId]) {
      state.selectedStoreId = storeId;
      state.blogDraftSaved = false;
      renderAll();
    }
  };

  window.bmzSetPipelineStep = function (stepId) {
    state.activePipelineId = stepId;
    renderAll();
  };

  window.bmzSetSimTab = function (tabName) {
    state.simTab = tabName;
    renderAll();
  };

  window.bmzRunLiveScan = function () {
    if (state.scanRunning) return;
    state.scanRunning = true;
    state.scanCompletedCount = 2;
    renderAll();
    setTimeout(function () {
      state.scanCompletedCount = 4;
      renderAll();
    }, 340);
    setTimeout(function () {
      state.scanRunning = false;
      state.scanCompletedCount = 6;
      window.showBmzToast('67-Signal Profit Scan complete: Growth Plan refreshed for ' + PILOT_STORES[state.selectedStoreId].name);
      renderAll();
    }, 740);
  };

  window.bmzToggleFixDiff = function () {
    state.fixWordDiff = !state.fixWordDiff;
    renderAll();
  };

  window.bmzSetFixSubFilter = function (f) {
    state.fixSubFilter = f;
    renderAll();
  };

  window.bmzApplyFix = function () {
    const sid = state.selectedStoreId;
    state.fixAppliedByStore[sid] = true;
    window.showBmzToast('Page upgrade applied! Verified Change Receipt: #' + sid.slice(0, 4).toUpperCase() + '-94A');
    renderAll();
  };

  window.bmzRollbackFix = function () {
    const sid = state.selectedStoreId;
    state.fixAppliedByStore[sid] = false;
    window.showBmzToast('1-Click Undo complete — original product page restored cleanly.');
    renderAll();
  };

  window.bmzUpdateStudioSplit = function (val) {
    state.studioSplit = Number(val);
    const clip = document.getElementById('bmz-studio-after-clip');
    const div = document.getElementById('bmz-studio-divider');
    const lbl = document.getElementById('bmz-studio-split-lbl');
    if (clip && div && lbl) {
      clip.style.clipPath = 'inset(0 ' + (100 - state.studioSplit) + '% 0 0)';
      div.style.left = state.studioSplit + '%';
      lbl.textContent = 'Creative Studio (' + state.studioSplit + '%)';
    } else {
      renderAll();
    }
  };

  window.bmzSetStudioAspect = function (aspect) {
    state.studioAspect = aspect;
    renderAll();
  };

  window.bmzTriggerStudioTool = function (toolKey) {
    const on = state.studioTools[toolKey];
    state.studioTools[toolKey] = !on;
    if (!on && state.studioCredits > 0) {
      state.studioCredits -= 1;
      window.showBmzToast('Creative Studio AI enhancement applied (1 credit used • balance: ' + state.studioCredits + ')');
    }
    renderAll();
  };

  window.bmzResetStudioCredits = function () {
    state.studioCredits = 200;
    state.studioTools = { relight: true, sharpen: true, overlay: true, readiness: true };
    window.showBmzToast('Sample credits reset to 200 (Pro plan)');
    renderAll();
  };

  window.bmzToggleSeoAfter = function (val) {
    state.seoAfterMode = Boolean(val);
    renderAll();
  };

  window.bmzSetSeoQueueFilter = function (f) {
    state.seoQueueFilter = f;
    renderAll();
  };

  window.bmzApplySeoFix = function () {
    const sid = state.selectedStoreId;
    state.seoAppliedByStore[sid] = true;
    window.showBmzToast('Google SERP metadata & Product Schema published with Change Receipt!');
    renderAll();
  };

  window.bmzCopyBlogDraft = function () {
    const st = PILOT_STORES[state.selectedStoreId];
    window.copyBmzText(st.blogTitle + '\n\n' + st.blogExcerpt, 'SEO blog draft copied to clipboard!');
  };

  window.bmzSaveBlogDraft = function () {
    state.blogDraftSaved = true;
    window.showBmzToast('Article saved as a Shopify Blog Draft (ready for your review).');
    renderAll();
  };

  window.bmzToggleAdChannel = function (ch) {
    state.selectedAdChannels[ch] = !state.selectedAdChannels[ch];
    state.campaignApprovedActive = false;
    renderAll();
  };

  window.bmzUpdateCampaignBudget = function (val) {
    state.campaignDailyBudget = Number(val);
    const el = document.getElementById('bmz-budget-disp');
    if (el) el.textContent = '$' + state.campaignDailyBudget + '/day';
    else renderAll();
  };

  window.bmzCreatePausedCampaigns = function () {
    const count = Object.values(state.selectedAdChannels).filter(Boolean).length;
    if (count === 0) {
      window.showBmzToast('Select at least one ad channel first.');
      return;
    }
    state.campaignDraftCreated = true;
    state.campaignApprovedActive = false;
    window.showBmzToast(count + ' campaigns created in PAUSED mode — $0 spent until you press Go.');
    renderAll();
  };

  window.bmzApprovePausedCampaigns = function () {
    state.campaignApprovedActive = true;
    window.showBmzToast('Campaign launch approved after passing all 20 Spend & Margin Guardrails!');
    renderAll();
  };

  window.bmzSetInboxTone = function (tone) {
    state.inboxTone = tone;
    renderAll();
  };

  window.bmzApproveSocialReply = function (msgId) {
    state.repliedMessageIds[msgId] = true;
    window.showBmzToast('Brand-voice reply approved and sent to the connected channel.');
    renderAll();
  };

  window.bmzToggleGuardSwitch = function (key) {
    state.guardsConfig[key] = !state.guardsConfig[key];
    renderAll();
  };

  window.bmzRunGuardTest = function (testId) {
    state.activeGuardTest = testId;
    renderAll();
  };

  window.bmzUpdateCalcField = function (field, val) {
    state[field] = Number(val);
    renderRoasLab();
  };

  window.bmzLoadStoreIntoCalc = function (storeId) {
    const st = PILOT_STORES[storeId];
    if (!st) return;
    state.calcAov = st.price;
    state.calcGrossMargin = Math.round(st.grossMarginPct);
    state.calcFees = st.feesPct;
    state.calcCurrentRoas = Number(st.currentRoas.toFixed(1));
    state.calcLiftPct = 20;
    window.showBmzToast(st.name + ' sample unit economics loaded into the ROAS & Profit Lab.');
    renderRoasLab();
  };

  window.openBmzModal = function (modalName) {
    state.modal = modalName;
    renderToastAndModal();
  };

  window.closeBmzModal = function () {
    state.modal = null;
    renderToastAndModal();
  };

  // 1. Hero Above-the-Fold Live Card Renderer
  function renderHeroCard() {
    const mount = document.getElementById('hero-workbench-mount');
    if (!mount) return;
    const st = PILOT_STORES[state.selectedStoreId];
    const isApplied = state.fixAppliedByStore[st.id];
    const receiptCode = '#' + st.id.slice(0, 4).toUpperCase() + '-94A';

    const pills = Object.values(PILOT_STORES).map(function (s) {
      return '<button type="button" class="wb-pill-btn' + (st.id === s.id ? ' active' : '') + '" onclick="bmzSelectStore(\'' + s.id + '\')">' + esc(s.name) + '</button>';
    }).join('');

    mount.innerHTML =
      '<div class="midnight-shell" style="padding:18px;">' +
        '<div class="wb-window-bar">' +
          '<div class="wb-dots">' +
            '<span class="wb-dot wb-dot--red"></span>' +
            '<span class="wb-dot wb-dot--amber"></span>' +
            '<span class="wb-dot wb-dot--green"></span>' +
            '<img src="' + LOGOS.light + '" alt="" style="height:15px;width:auto;margin-left:6px;opacity:.92;">' +
            '<span class="mono" style="font-size:.73rem;color:#94A3B8;margin-left:4px;">Sample Store • ' + esc(st.domain) + '</span>' +
          '</div>' +
          '<div class="wb-store-pills">' + pills + '</div>' +
        '</div>' +
        '<div class="wb-hero-body">' +
          '<div class="wb-hero-media">' +
            '<img src="' + st.image + '" alt="' + esc(st.name) + ' sample catalog product" width="420" height="420">' +
            '<span class="wb-tag-top">Creative Studio Ready</span>' +
            '<span class="wb-tag-bottom">$' + st.price + ' • Margin ' + st.grossMarginPct + '%</span>' +
          '</div>' +
          '<div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
              '<span style="font-size:.76rem;font-weight:700;color:#6EE7B7;">' + esc(st.category) + '</span>' +
              '<span class="mono" style="font-size:.7rem;padding:2px 8px;border-radius:6px;background:#1E293B;color:#CBD5E1;">Profit Scan: ' + st.signalsHealthy + '/' + st.signalsTotal + '</span>' +
            '</div>' +
            '<h2 style="font-size:1rem;font-weight:800;color:#FFFFFF;line-height:1.35;margin:0;">' + esc(st.heroProduct) + '</h2>' +
            '<div class="wb-kpi-trio">' +
              '<div class="wb-kpi-box"><div class="wb-kpi-label">Break-Even</div><div class="wb-kpi-val">' + st.breakEvenRoas + 'x</div></div>' +
              '<div class="wb-kpi-box"><div class="wb-kpi-label">Current ROAS</div><div class="wb-kpi-val amber">' + st.currentRoas + 'x</div></div>' +
              '<div class="wb-kpi-box highlight"><div class="wb-kpi-label">Sample Lift</div><div class="wb-kpi-val mint">' + st.expectedLift + '</div></div>' +
            '</div>' +
            '<div class="midnight-panel" style="padding:12px;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;font-size:.75rem;margin-bottom:9px;gap:6px;">' +
                '<span style="font-weight:700;color:#E2E8F0;">Page Fix Wizard • 50/50 Split Test</span>' +
                '<span class="mono" style="font-size:.7rem;color:' + (isApplied ? '#6EE7B7' : '#FCD34D') + ';">' + (isApplied ? 'Receipt ' + receiptCode : 'Awaiting Approval') + '</span>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
                (!isApplied
                  ? '<button type="button" class="wb-action-btn" style="flex:1;" onclick="bmzApplyFix()">Approve Page Upgrade</button>'
                  : '<button type="button" class="wb-rollback-btn" style="flex:1;" onclick="bmzRollbackFix()">Applied ✓ Click for 1-Click Undo</button>') +
                '<button type="button" class="wb-ghost-btn" onclick="bmzJumpToSimulator(\'studio\')">Creative Studio →</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  // 2. 4-Stage Profit Execution Loop Explorer
  function renderPipelineExplorer() {
    const mount = document.getElementById('pipeline-explorer-mount');
    if (!mount) return;
    const active = PIPELINE_STEPS.find(function (s) { return s.id === state.activePipelineId; }) || PIPELINE_STEPS[0];

    const stepBtns = PIPELINE_STEPS.map(function (step) {
      const isAct = step.id === active.id;
      return '<button type="button" class="pipeline-step-btn' + (isAct ? ' active' : '') + '" onclick="bmzSetPipelineStep(\'' + step.id + '\')">' +
        '<div class="pipeline-step-badge">' + esc(step.badge) + '</div>' +
        '<div class="pipeline-step-title">' + esc(step.title) + '</div>' +
      '</button>';
    }).join('');

    const metricCards = active.metrics.map(function (m) {
      return '<div class="pipeline-mini-stat"><strong>' + esc(m.val) + '</strong><span>' + esc(m.label) + '</span></div>';
    }).join('');

    mount.innerHTML =
      '<div class="pipeline-box">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
          '<div>' +
            '<h3 style="font-size:1.25rem;font-weight:800;color:var(--ink);">How Bamzal Protects Margin Before Spending a Dollar</h3>' +
            '<p style="font-size:.875rem;color:var(--muted);">Click any stage below to see how every decision flows from true net profit to safe execution:</p>' +
          '</div>' +
          '<button type="button" class="btn btn-primary" style="padding:10px 16px;font-size:.8125rem;" onclick="bmzJumpToSimulator(\'' + active.simTab + '\')">Try This Stage in Live Simulator →</button>' +
        '</div>' +
        '<div class="pipeline-steps-grid">' + stepBtns + '</div>' +
        '<div class="pipeline-detail-card">' +
          '<div>' +
            '<span class="mono" style="display:inline-block;font-size:.72rem;padding:3px 10px;border-radius:6px;background:#064E3B;color:#A7F3D0;margin-bottom:8px;">' + esc(active.badge) + '</span>' +
            '<h4 style="font-size:1.125rem;font-weight:800;color:var(--ink);margin-bottom:6px;">' + esc(active.title) + '</h4>' +
            '<p style="font-size:.92rem;color:var(--slate);line-height:1.62;">' + esc(active.summary) + '</p>' +
          '</div>' +
          '<div class="pipeline-metrics-row">' + metricCards + '</div>' +
        '</div>' +
      '</div>';
  }

  // 3. Full 6-Module Interactive Workbench Simulator Renderer
  function renderWorkbench() {
    const mount = document.getElementById('bamzal-workbench-mount');
    if (!mount) return;
    const st = PILOT_STORES[state.selectedStoreId];
    const armedCount = Object.values(state.guardsConfig).filter(Boolean).length;
    const tabs = [
      { id: 'scan', label: '1. Profit Scan (67 Signals)' },
      { id: 'fix', label: '2. Page Fix Wizard (A/B Test)' },
      { id: 'studio', label: '3. AI Creative Studio' },
      { id: 'seo', label: '4. SEO Autopilot (42 Checks)' },
      { id: 'campaigns', label: '5. Ads & 11-Channel Inbox' },
      { id: 'guards', label: '6. Spend Guardrails (20)' }
    ];

    const storePills = Object.values(PILOT_STORES).map(function (s) {
      const act = st.id === s.id;
      return '<button type="button" class="catalog-size-btn' + (act ? ' active' : '') + '" style="padding:6px 12px;font-size:.78rem;" onclick="bmzSelectStore(\'' + s.id + '\')">' + esc(s.name) + '</button>';
    }).join('');

    const tabBtns = tabs.map(function (t) {
      return '<button type="button" class="wb-tab-btn' + (state.simTab === t.id ? ' active' : '') + '" onclick="bmzSetSimTab(\'' + t.id + '\')">' + esc(t.label) + '</button>';
    }).join('');

    let moduleBody = '';
    if (state.simTab === 'scan') moduleBody = renderSimScan(st);
    else if (state.simTab === 'fix') moduleBody = renderSimFix(st);
    else if (state.simTab === 'studio') moduleBody = renderSimStudio(st);
    else if (state.simTab === 'seo') moduleBody = renderSimSeo(st);
    else if (state.simTab === 'campaigns') moduleBody = renderSimCampaigns(st);
    else moduleBody = renderSimGuards(st);

    mount.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-bottom:16px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#FFFFFF;padding:7px 10px;border-radius:12px;border:1px solid var(--border-strong);box-shadow:var(--shadow-sm);">' +
          '<span style="font-size:.75rem;font-weight:800;color:var(--muted);padding:0 4px;">Sample Store:</span>' +
          storePills +
        '</div>' +
        '<button type="button" class="btn btn-secondary" style="padding:9px 14px;font-size:.8125rem;" onclick="openBmzModal(\'video\')">Watch 2-Min Product Walkthrough</button>' +
      '</div>' +
      '<div class="midnight-shell" style="overflow:hidden;">' +
        '<div class="wb-header-bar">' +
          '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">' +
            brandHtml(true) +
            '<span class="mono" style="font-size:.75rem;padding:4px 10px;border-radius:7px;background:#0F172A;border:1px solid #1E293B;color:#CBD5E1;">Sample Store • ' + esc(st.domain) + '</span>' +
          '</div>' +
          '<div class="wb-status-badges">' +
            '<span class="wb-badge-mint">Pro Plan • AI Credits: <strong class="mono">' + state.studioCredits + '</strong></span>' +
            '<span class="wb-badge-amber">Spend Guardrails: <strong class="mono">' + armedCount + '/4 Core Rules Armed</strong></span>' +
          '</div>' +
        '</div>' +
        '<div class="wb-tabs-row">' + tabBtns + '</div>' +
        '<div class="wb-body">' + moduleBody + '</div>' +
      '</div>';
  }

  function renderSimScan(st) {
    const experts = [
      { role: '1. Unit Economics', metric: st.grossMarginPct + '% Margin • BE ' + st.breakEvenRoas + 'x', verdict: 'Healthy unit profit ($' + (st.price - st.cogs) + ' before ' + st.feesPct + '% fees). Any campaign below ' + st.breakEvenRoas + 'x break-even ROAS is automatically held back.' },
      { role: '2. Order Attribution', metric: 'Web Pixel • 14 Signals', verdict: 'Reconciled ad-platform claims against real Shopify orders so budget shifts follow net cash contribution, not inflated clicks.' },
      { role: '3. Conversion & SEO', metric: 'Score ' + st.siteScore + '/100 • Sample ' + st.expectedLift, verdict: 'Product headline misses key buyer proof and rich Google Product Schema. Ready-to-approve upgrades queued in Fix & SEO.' },
      { role: '4. Creative Direction', metric: '22 AI Tools • 6/6 Ready', verdict: 'Catalog shot fits 1:1 feed well; adding a warm-relit 9:16 Reels/TikTok version with value badge unlocks short-form placements.' },
      { role: '5. Paid Media Strategy', metric: st.currentRoas + 'x → ' + st.projectedRoas + 'x Target', verdict: 'Shifting 22% of broad spend toward high-intent search and high-margin retargeting raises net profit per ad dollar.' },
      { role: '6. Market Positioning', metric: 'Split-Test Range ' + st.confidenceInterval, verdict: 'Competing listings omit trial and warranty proof in search titles — clear differentiation opportunity on page 1.' }
    ];
    return '<div style="display:grid;gap:16px;">' +
      '<div class="midnight-panel" style="padding:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '<div>' +
          '<div class="mono" style="font-size:.74rem;color:#6EE7B7;">67-Signal Profit Scan • ' + st.signalsHealthy + '/' + st.signalsTotal + ' Signals Healthy</div>' +
          '<h3 style="font-size:1.08rem;font-weight:800;color:#FFFFFF;margin-top:2px;">Profit-Ranked Growth Plan for ' + esc(st.name) + ' (Sample Store)</h3>' +
        '</div>' +
        '<button type="button" class="wb-action-btn" onclick="bmzRunLiveScan()">' + (state.scanRunning ? 'Scanning 67 signals...' : 'Re-Run 67-Signal Profit Scan') + '</button>' +
      '</div>' +
      '<div class="wb-grid-3">' +
        experts.map(function (ex, idx) {
          const ready = idx < state.scanCompletedCount;
          return '<div class="midnight-panel" style="padding:15px;opacity:' + (ready ? '1' : '0.38') + ';transition:opacity .25s;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
              '<strong style="font-size:.88rem;color:#FFFFFF;">' + esc(ex.role) + '</strong>' +
              '<span class="mono" style="font-size:.68rem;padding:2px 7px;border-radius:6px;background:rgba(16,185,129,.16);color:#6EE7B7;">' + esc(ex.metric) + '</span>' +
            '</div>' +
            '<p style="font-size:.78rem;color:#CBD5E1;line-height:1.55;">' + esc(ex.verdict) + '</p>' +
          '</div>';
        }).join('') +
      '</div>' +
      '<div class="midnight-panel" style="padding:15px;border-color:rgba(52,211,153,.35);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">' +
        '<div>' +
          '<div style="font-size:.75rem;font-weight:800;color:#6EE7B7;">#1 Highest-Profit Next Step:</div>' +
          '<div style="font-size:.86rem;color:#F8FAFC;">Run a 50/50 product-page split test (' + esc(st.expectedLift) + ' sample lift) and publish rich Google Product Schema before scaling ad spend.</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="wb-action-btn" onclick="bmzSetSimTab(\'fix\')">Open Page Fix Wizard →</button>' +
          '<button type="button" class="wb-ghost-btn" onclick="bmzSetSimTab(\'seo\')">Open SEO Autopilot</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderSimFix(st) {
    const isApplied = state.fixAppliedByStore[st.id];
    const receiptId = '#' + st.id.slice(0, 4).toUpperCase() + '-94A';
    const subTabs = [
      { id: 'ready', label: 'Ready for Approval (1)' },
      { id: 'duel', label: '50/50 Split Test View' },
      { id: 'receipts', label: 'Change Receipts & Undo' }
    ].map(function (f) {
      const act = state.fixSubFilter === f.id;
      return '<button type="button" class="wb-pill-btn' + (act ? ' active' : '') + '" onclick="bmzSetFixSubFilter(\'' + f.id + '\')">' + esc(f.label) + '</button>';
    }).join('');

    return '<div style="display:grid;gap:16px;">' +
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + subTabs + '</div>' +
        '<label style="display:inline-flex;align-items:center;gap:8px;font-size:.78rem;color:#CBD5E1;cursor:pointer;">' +
          '<input type="checkbox" ' + (state.fixWordDiff ? 'checked' : '') + ' onchange="bmzToggleFixDiff()">' +
          '<span>Highlight Conversion Copy Upgrades</span>' +
        '</label>' +
      '</div>' +
      '<div class="wb-grid-2">' +
        '<div class="midnight-panel" style="padding:16px;opacity:.92;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
            '<span style="font-size:.73rem;font-weight:700;padding:3px 9px;border-radius:6px;background:#1E293B;color:#CBD5E1;">Version A • Current Product Page (50%)</span>' +
            '<span style="font-size:.75rem;color:#94A3B8;">Clarity: 54/100</span>' +
          '</div>' +
          '<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px;">' +
            '<img src="' + st.image + '" alt="' + esc(st.name) + '" style="width:74px;height:74px;border-radius:10px;object-fit:cover;border:1px solid #334155;flex-shrink:0;">' +
            '<div>' +
              '<div style="font-size:.88rem;font-weight:700;color:#E2E8F0;line-height:1.35;">' + esc(st.fixBeforeTitle) + '</div>' +
              '<div class="mono" style="font-size:.76rem;color:#94A3B8;margin-top:4px;">$' + st.price + '.00</div>' +
            '</div>' +
          '</div>' +
          '<p style="font-size:.78rem;color:#94A3B8;background:rgba(2,6,23,.65);padding:11px;border-radius:9px;border:1px solid #1E293B;">' + esc(st.fixBeforeBullet) + '</p>' +
        '</div>' +
        '<div class="midnight-panel" style="padding:16px;border-color:rgba(52,211,153,.5);background:rgba(6,78,59,.22);">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:6px;">' +
            '<span style="font-size:.73rem;font-weight:800;padding:3px 9px;border-radius:6px;background:rgba(52,211,153,.2);color:#6EE7B7;border:1px solid rgba(52,211,153,.35);">Version B • Bamzal Upgraded Page (50%)</span>' +
            '<span class="mono" style="font-size:.74rem;font-weight:800;color:#6EE7B7;">Sample ' + esc(st.expectedLift + ' ' + st.confidenceInterval) + '</span>' +
          '</div>' +
          '<div style="display:flex;gap:12px;align-items:center;margin-bottom:12px;">' +
            '<img src="' + st.image + '" alt="' + esc(st.name) + '" style="width:74px;height:74px;border-radius:10px;object-fit:cover;border:1px solid rgba(52,211,153,.45);flex-shrink:0;">' +
            '<div>' +
              '<div style="font-size:.88rem;font-weight:800;color:#FFFFFF;line-height:1.35;' + (state.fixWordDiff ? 'text-decoration:underline;text-decoration-color:#34D399;text-underline-offset:4px;' : '') + '">' + esc(st.fixAfterTitle) + '</div>' +
              '<div class="mono" style="font-size:.76rem;color:#6EE7B7;margin-top:4px;">$' + st.price + '.00 • Break-Even ' + st.breakEvenRoas + 'x</div>' +
            '</div>' +
          '</div>' +
          '<p style="font-size:.78rem;color:#F8FAFC;padding:11px;border-radius:9px;border:1px solid ' + (state.fixWordDiff ? 'rgba(52,211,153,.45)' : '#1E293B') + ';background:' + (state.fixWordDiff ? 'rgba(16,185,129,.15)' : 'rgba(2,6,23,.65)') + ';">' + esc(st.fixAfterBullet) + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="midnight-panel" style="padding:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">' +
        '<div>' +
          '<div style="font-size:.78rem;font-weight:700;color:#E2E8F0;">' + (isApplied ? 'Status: Live on Sample Storefront • Change Receipt Recorded & 1-Click Undo Armed' : 'Status: Waiting for Your Approval • Checked Against All 20 Guardrails') + '</div>' +
          '<div class="mono" style="font-size:.74rem;color:' + (isApplied ? '#6EE7B7' : '#94A3B8') + ';margin-top:3px;">' +
            (isApplied ? 'Change Receipt: ' + receiptId + ' • Snapshot Saved • 1-Click Undo: READY' : 'Action: Product Page Copy Upgrade • Store: ' + esc(st.domain)) +
          '</div>' +
        '</div>' +
        (!isApplied
          ? '<button type="button" class="wb-action-btn" onclick="bmzApplyFix()">Approve & Apply Page Upgrade</button>'
          : '<button type="button" class="wb-rollback-btn" onclick="bmzRollbackFix()">Undo in 1 Click</button>') +
      '</div>' +
    '</div>';
  }

  function renderSimStudio(st) {
    const stageCls = state.studioAspect === '9:16' ? 'studio-stage--9-16' : state.studioAspect === '16:9' ? 'studio-stage--16-9' : 'studio-stage--1-1';
    const filters = [];
    if (state.studioTools.relight) filters.push('brightness(1.08) saturate(1.14)');
    if (state.studioTools.sharpen) filters.push('contrast(1.09)');
    const afterFilter = filters.length ? filters.join(' ') : 'none';
    const passedRules = 4 + (state.studioTools.relight ? 1 : 0) + (state.studioTools.overlay ? 1 : 0);

    const aspectBtns = [
      { id: '1:1', label: '1:1 Feed' },
      { id: '9:16', label: '9:16 Reels/TikTok' },
      { id: '16:9', label: '16:9 Banner' }
    ].map(function (a) {
      const act = state.studioAspect === a.id;
      return '<button type="button" class="wb-pill-btn' + (act ? ' active' : '') + '" style="flex:1;padding:8px;" onclick="bmzSetStudioAspect(\'' + a.id + '\')">' + esc(a.label) + '</button>';
    }).join('');

    const toolBtns = [
      { key: 'relight', title: 'Warm Studio Relight' },
      { key: 'sharpen', title: 'Detail & Texture Polish' },
      { key: 'overlay', title: 'Offer & Price Callout' },
      { key: 'readiness', title: '6-Point Ad Spec Check' }
    ].map(function (tl) {
      const on = state.studioTools[tl.key];
      return '<button type="button" onclick="bmzTriggerStudioTool(\'' + tl.key + '\')" style="padding:11px 12px;border-radius:10px;border:1px solid ' + (on ? 'rgba(52,211,153,.55)' : '#1E293B') + ';background:' + (on ? 'rgba(16,185,129,.16)' : '#0F172A') + ';color:' + (on ? '#FFFFFF' : '#94A3B8') + ';display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:inherit;font-size:.78rem;font-weight:700;">' +
        '<span>' + esc(tl.title) + '</span>' +
        '<span style="width:9px;height:9px;border-radius:50%;background:' + (on ? '#34D399' : '#475569') + ';"></span>' +
      '</button>';
    }).join('');

    return '<div class="wb-split-layout">' +
      '<div style="display:grid;gap:14px;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;">' +
          '<div>' +
            '<div class="mono" style="font-size:.73rem;color:#6EE7B7;">AI Creative Studio • 22 Built-In Tools</div>' +
            '<h3 style="font-size:1rem;font-weight:800;color:#FFFFFF;">Turn Product Photos Into Ready-to-Run Ads</h3>' +
          '</div>' +
          '<button type="button" onclick="bmzResetStudioCredits()" style="background:none;border:none;color:#94A3B8;font-size:.74rem;text-decoration:underline;cursor:pointer;">Reset Credits</button>' +
        '</div>' +
        '<div style="display:flex;gap:8px;">' + aspectBtns + '</div>' +
        '<div class="wb-grid-2">' + toolBtns + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
          '<button type="button" class="wb-ghost-btn" style="flex:1;padding:10px;" onclick="openBmzModal(\'qr\')">Phone Camera QR Upload</button>' +
          '<button type="button" class="wb-ghost-btn" style="flex:1;padding:10px;" onclick="openBmzModal(\'review\')">Share Client Review Link</button>' +
        '</div>' +
      '</div>' +
      '<div class="midnight-panel" style="padding:18px;display:grid;gap:14px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:.76rem;">' +
          '<strong style="color:#E2E8F0;">Live Before / After Canvas (Drag Slider):</strong>' +
          '<span class="mono" style="padding:2px 9px;border-radius:6px;background:rgba(16,185,129,.16);color:#6EE7B7;">Ad Specs: ' + passedRules + '/6 Passed • ' + esc(state.studioAspect) + '</span>' +
        '</div>' +
        '<div class="studio-stage ' + stageCls + '">' +
          '<img class="raw-layer" src="' + st.image + '" alt="Original catalog photo">' +
          '<div id="bmz-studio-after-clip" class="after-clip" style="clip-path:inset(0 ' + (100 - state.studioSplit) + '% 0 0);">' +
            '<img src="' + st.image + '" alt="Creative Studio enhanced ad" style="filter:' + afterFilter + ';">' +
            (state.studioTools.overlay
              ? '<div style="position:absolute;bottom:10px;left:10px;right:10px;padding:8px 11px;border-radius:9px;background:rgba(2,6,23,.88);border:1px solid rgba(251,191,36,.45);display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                  '<span style="font-size:.73rem;font-weight:700;color:#F8FAFC;">' + esc(st.adOverlay) + '</span>' +
                  '<span style="padding:2px 7px;border-radius:5px;background:#34D399;color:#0B1120;font-size:.7rem;font-weight:800;">$' + st.price + '</span>' +
                '</div>'
              : '') +
          '</div>' +
          '<div id="bmz-studio-divider" class="studio-divider" style="left:' + state.studioSplit + '%;"></div>' +
          '<span style="position:absolute;top:9px;left:9px;padding:2px 7px;border-radius:5px;background:#34D399;color:#0B1120;font-size:.65rem;font-weight:800;">STUDIO AD</span>' +
          '<span style="position:absolute;top:9px;right:9px;padding:2px 7px;border-radius:5px;background:rgba(15,23,42,.9);color:#CBD5E1;font-size:.65rem;font-weight:700;">ORIGINAL</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:10px;font-size:.76rem;">' +
          '<span style="color:#94A3B8;">Original</span>' +
          '<input type="range" min="5" max="95" value="' + state.studioSplit + '" oninput="bmzUpdateStudioSplit(this.value)" style="flex:1;" aria-label="Before and after split slider">' +
          '<span id="bmz-studio-split-lbl" style="color:#6EE7B7;font-weight:700;">Creative Studio (' + state.studioSplit + '%)</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderSimSeo(st) {
    const applied = state.seoAppliedByStore[st.id];
    const qBtns = [
      { id: 'all', label: 'All SEO Tasks (3)' },
      { id: 'serp', label: 'Google Search Preview' },
      { id: 'blog', label: 'AI Blog Article Draft' }
    ].map(function (q) {
      return '<button type="button" class="wb-pill-btn' + (state.seoQueueFilter === q.id ? ' active' : '') + '" onclick="bmzSetSeoQueueFilter(\'' + q.id + '\')">' + esc(q.label) + '</button>';
    }).join('');

    const serpCard = state.seoQueueFilter !== 'blog'
      ? '<div class="midnight-panel" style="padding:18px;display:grid;gap:14px;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
            '<strong style="font-size:.92rem;color:#FFFFFF;">Live Google Search & Rich Product Schema Preview</strong>' +
            '<div style="display:inline-flex;gap:4px;background:#020617;padding:3px;border-radius:8px;border:1px solid #1E293B;">' +
              '<button type="button" class="wb-pill-btn' + (!state.seoAfterMode ? ' active' : '') + '" onclick="bmzToggleSeoAfter(false)">Before</button>' +
              '<button type="button" class="wb-pill-btn' + (state.seoAfterMode ? ' active' : '') + '" onclick="bmzToggleSeoAfter(true)">After Bamzal</button>' +
            '</div>' +
          '</div>' +
          '<div class="serp-card">' +
            '<div class="serp-url">' + esc(st.serpUrl) + '</div>' +
            '<div class="serp-title">' + esc(state.seoAfterMode ? st.fixAfterTitle : st.fixBeforeTitle) + '</div>' +
            (state.seoAfterMode
              ? '<div class="serp-rich"><span style="color:#D97706;">★★★★★ 4.9</span><span>•</span><span>$' + st.price + '.00</span><span>•</span><span style="color:#047857;">In stock • Free returns</span></div>'
              : '') +
            '<div class="serp-desc">' + esc(state.seoAfterMode ? st.fixAfterBullet : st.fixBeforeBullet) + '</div>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
            '<span style="font-size:.75rem;color:#94A3B8;">' + (applied ? 'Published with Change Receipt!' : 'Adds rich Price, Stock & Rating structured data automatically.') + '</span>' +
            '<button type="button" class="wb-action-btn" onclick="bmzApplySeoFix()">' + (applied ? 'Published to Shopify ✓' : 'Approve & Publish SEO Upgrade') + '</button>' +
          '</div>' +
        '</div>'
      : '';

    const blogCard = state.seoQueueFilter !== 'serp'
      ? '<div class="midnight-panel" style="padding:18px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;">' +
          '<div>' +
            '<div class="mono" style="font-size:.73rem;color:#FCD34D;margin-bottom:6px;">Buyer-Intent Blog Engine • Draft Ready</div>' +
            '<h4 style="font-size:.95rem;font-weight:800;color:#FFFFFF;line-height:1.38;margin-bottom:10px;">' + esc(st.blogTitle) + '</h4>' +
            '<p style="font-size:.78rem;color:#CBD5E1;line-height:1.58;background:rgba(2,6,23,.6);padding:12px;border-radius:9px;border:1px solid #1E293B;">' + esc(st.blogExcerpt) + '</p>' +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
            '<button type="button" class="wb-ghost-btn" onclick="bmzCopyBlogDraft()">Copy Draft</button>' +
            '<button type="button" class="wb-action-btn" onclick="bmzSaveBlogDraft()">' + (state.blogDraftSaved ? 'Saved in Shopify Drafts ✓' : 'Save to Shopify Blog Drafts') + '</button>' +
          '</div>' +
        '</div>'
      : '';

    return '<div style="display:grid;gap:16px;">' +
      '<div class="midnight-panel" style="padding:12px 16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + qBtns + '</div>' +
        '<div style="display:flex;gap:10px;font-size:.75rem;">' +
          '<span class="mono" style="padding:3px 9px;border-radius:6px;background:#1E293B;color:#E2E8F0;">SEO Health: <strong style="color:#6EE7B7;">' + (applied ? Math.min(98, st.siteScore + 9) : st.siteScore) + '/100</strong></span>' +
          '<span class="mono" style="padding:3px 9px;border-radius:6px;background:#1E293B;color:#E2E8F0;">Mobile Speed: <strong style="color:#6EE7B7;">' + st.mobileSpeed + '/100</strong></span>' +
        '</div>' +
      '</div>' +
      '<div class="' + (state.seoQueueFilter === 'all' ? 'wb-grid-2' : '') + '">' + serpCard + blogCard + '</div>' +
    '</div>';
  }

  function renderSimCampaigns(st) {
    const channels = [
      { key: 'google', name: 'Google Ads' },
      { key: 'meta', name: 'Meta (FB & IG)' },
      { key: 'tiktok', name: 'TikTok Ads' },
      { key: 'pinterest', name: 'Pinterest Ads' },
      { key: 'microsoft', name: 'Microsoft Ads' }
    ];
    const msgs = [
      {
        id: 'msg1',
        network: 'WhatsApp',
        user: 'Claire Martin',
        q: 'Hi! Does ' + st.name + ' offer free exchanges if the color does not match our room?',
        warm: 'Hi Claire! Absolutely — every ' + st.name + ' order includes a 30-day home trial with complimentary courier exchange or return.',
        concise: 'Yes Claire — a 30-day home trial and free exchanges are included on every ' + st.name + ' order.'
      },
      {
        id: 'msg2',
        network: 'Instagram',
        user: '@maya.studio',
        q: 'How fast does express shipping arrive?',
        warm: 'Express orders dispatch within 24 hours and arrive within 2–3 business days with live tracking.',
        concise: 'Dispatched within 24h; 2–3 business day tracked courier delivery.'
      }
    ];

    return '<div class="wb-grid-2">' +
      '<div class="midnight-panel" style="padding:18px;display:grid;gap:14px;align-content:start;">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
          '<div>' +
            '<div class="mono" style="font-size:.72rem;color:#6EE7B7;">Paused-First Ad Safety</div>' +
            '<h3 style="font-size:1rem;font-weight:800;color:#FFFFFF;">5-Network Profit-Gated Campaign Builder</h3>' +
          '</div>' +
          '<span class="mono" style="font-size:.68rem;padding:3px 8px;border-radius:6px;background:rgba(251,191,36,.18);color:#FDE68A;">' + (state.campaignApprovedActive ? 'APPROVED & LIVE' : 'STARTS PAUSED') + '</span>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
          channels.map(function (c) {
            const on = state.selectedAdChannels[c.key];
            return '<button type="button" class="wb-pill-btn' + (on ? ' active' : '') + '" onclick="bmzToggleAdChannel(\'' + c.key + '\')">' + esc(c.name) + '</button>';
          }).join('') +
        '</div>' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;font-size:.76rem;margin-bottom:6px;">' +
            '<span style="color:#CBD5E1;">Combined Daily Budget Cap (billed directly by ad networks):</span>' +
            '<strong id="bmz-budget-disp" class="mono" style="color:#6EE7B7;">$' + state.campaignDailyBudget + '/day</strong>' +
          '</div>' +
          '<input type="range" min="30" max="500" step="10" value="' + state.campaignDailyBudget + '" oninput="bmzUpdateCampaignBudget(this.value)" style="width:100%;" aria-label="Combined daily budget">' +
          '<div style="font-size:.72rem;color:#94A3B8;margin-top:4px;">Break-Even Floor: ' + st.breakEvenRoas + 'x ROAS • Target Profitable ROAS: ' + st.projectedRoas + 'x</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
          '<button type="button" class="wb-ghost-btn" style="flex:1;padding:10px;" onclick="bmzCreatePausedCampaigns()">1. Build Drafts (Paused Mode)</button>' +
          (state.campaignDraftCreated
            ? '<button type="button" class="wb-action-btn" style="flex:1;" onclick="bmzApprovePausedCampaigns()">' + (state.campaignApprovedActive ? 'Approved & Running ✓' : '2. Approve Launch') + '</button>'
            : '') +
        '</div>' +
      '</div>' +
      '<div class="midnight-panel" style="padding:18px;display:grid;gap:12px;">' +
        '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;">' +
          '<div>' +
            '<div class="mono" style="font-size:.72rem;color:#FCD34D;">11 Social & Messaging Channels</div>' +
            '<h3 style="font-size:1rem;font-weight:800;color:#FFFFFF;">Brand-Voice Customer Reply Drafts</h3>' +
          '</div>' +
          '<div style="display:inline-flex;gap:4px;background:#020617;padding:3px;border-radius:8px;border:1px solid #1E293B;">' +
            '<button type="button" class="wb-pill-btn' + (state.inboxTone === 'warm' ? ' active' : '') + '" onclick="bmzSetInboxTone(\'warm\')">Warm</button>' +
            '<button type="button" class="wb-pill-btn' + (state.inboxTone === 'concise' ? ' active' : '') + '" onclick="bmzSetInboxTone(\'concise\')">Concise</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:5px;font-size:.68rem;color:#CBD5E1;">' +
          ['WhatsApp', 'Instagram', 'TikTok', 'Facebook', 'Threads', 'YouTube', 'Pinterest', 'LinkedIn', 'X', 'Bluesky', 'Reddit'].map(function (n) {
            return '<span style="padding:2px 7px;border-radius:5px;background:#0F172A;border:1px solid #1E293B;">' + n + '</span>';
          }).join('') +
        '</div>' +
        msgs.map(function (m) {
          const sent = state.repliedMessageIds[m.id];
          const draft = state.inboxTone === 'warm' ? m.warm : m.concise;
          return '<div style="background:rgba(2,6,23,.68);border:1px solid #1E293B;border-radius:10px;padding:12px;display:grid;gap:7px;">' +
            '<div style="display:flex;justify-content:space-between;font-size:.75rem;">' +
              '<strong style="color:#E2E8F0;">' + esc(m.user) + ' • <span style="color:#6EE7B7;">' + esc(m.network) + '</span></strong>' +
              '<span style="color:' + (sent ? '#6EE7B7' : '#94A3B8') + ';font-weight:700;">' + (sent ? 'Sent ✓' : 'Draft Ready') + '</span>' +
            '</div>' +
            '<div style="font-size:.76rem;color:#CBD5E1;">"' + esc(m.q) + '"</div>' +
            '<div style="font-size:.76rem;color:#A7F3D0;background:rgba(6,78,59,.35);border:1px solid rgba(52,211,153,.28);padding:8px 10px;border-radius:8px;">' + esc(draft) + '</div>' +
            (!sent ? '<div><button type="button" class="wb-action-btn" style="padding:6px 12px;font-size:.74rem;" onclick="bmzApproveSocialReply(\'' + m.id + '\')">Approve & Send Reply</button></div>' : '') +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderSimGuards(st) {
    const g = state.guardsConfig;
    const tests = {
      safe_bid: {
        label: 'Safe +8% Bid Increase (Profit-Positive)',
        blocked: false,
        guardName: 'All 20 Spend Guardrails Passed',
        reason: 'Stays within your $150/day budget ceiling, maintains a 38% net profit margin (above your 22% floor), confirms healthy inventory, and clears the 85% split-test confidence bar. Change Receipt issued.'
      },
      margin_drop: {
        label: '52% Flash Discount (Drops Below Margin Floor)',
        blocked: g.marginFloor,
        guardName: 'Guardrail #07 • Net Profit Margin Floor',
        reason: g.marginFloor
          ? 'AUTOMATICALLY BLOCKED! A 52% discount pushes ' + st.name + ' below your 22% net margin floor — preventing you from losing money on every order.'
          : 'Simulation note: Net Margin Floor was manually toggled off above — armed by default in production so discounts never wipe out unit profit.'
      },
      spend_spike: {
        label: 'Untested $600/Day Budget Jump (61% Confidence)',
        blocked: g.budgetCap || g.weigherGate,
        guardName: g.budgetCap ? 'Guardrail #03 • Daily Budget Ceiling' : 'Guardrail #11 • Test-Before-You-Scale Gate',
        reason: (g.budgetCap || g.weigherGate)
          ? 'AUTOMATICALLY BLOCKED! Exceeds your $150/day cap on an unproven hypothesis (61% < 85% target). Bamzal routes this to a low-risk 50/50 split test instead.'
          : 'Simulation note: Budget Ceiling and Split-Test Confidence rules are toggled off above — armed by default in production.'
      },
      stockout_push: {
        label: 'Scale Ads on Low-Stock SKU (Only 2 Units Left)',
        blocked: g.stockoutGuard,
        guardName: 'Guardrail #19 • Low-Stock Ad Freeze',
        reason: g.stockoutGuard
          ? 'AUTOMATICALLY BLOCKED! Live Shopify inventory for ' + st.name + '\'s hero variant is down to 2 units. Paid traffic scaling freezes automatically until restock so zero ad budget is wasted on out-of-stock clicks.'
          : 'Simulation note: Low-Stock Ad Freeze is toggled off above — armed by default in production to protect ad spend when inventory runs low.'
      }
    };
    const activeTest = tests[state.activeGuardTest] || tests.safe_bid;

    const switches = [
      { key: 'budgetCap', label: 'Daily Budget Ceiling ($150 Max)' },
      { key: 'marginFloor', label: 'Net Profit Margin Floor (22% Min)' },
      { key: 'weigherGate', label: 'Test-Before-You-Scale (>= 85%)' },
      { key: 'stockoutGuard', label: 'Low-Stock Ad Freeze (< 10 Units)' }
    ].map(function (sw) {
      const on = g[sw.key];
      return '<button type="button" onclick="bmzToggleGuardSwitch(\'' + sw.key + '\')" class="midnight-panel" style="width:100%;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:inherit;text-align:left;color:#F8FAFC;">' +
        '<span style="font-size:.82rem;font-weight:700;">' + esc(sw.label) + '</span>' +
        '<span style="font-size:.7rem;font-weight:800;padding:3px 10px;border-radius:999px;background:' + (on ? '#34D399' : '#1E293B') + ';color:' + (on ? '#0B1120' : '#94A3B8') + ';">' + (on ? 'ARMED' : 'OFF') + '</span>' +
      '</button>';
    }).join('');

    const payloadBtns = Object.keys(tests).map(function (tid) {
      const act = state.activeGuardTest === tid;
      return '<button type="button" onclick="bmzRunGuardTest(\'' + tid + '\')" style="padding:11px 12px;border-radius:10px;border:1px solid ' + (act ? '#FFFFFF' : '#334155') + ';background:' + (act ? '#FFFFFF' : '#0F172A') + ';color:' + (act ? '#0B1120' : '#E2E8F0') + ';font-family:inherit;font-size:.76rem;font-weight:700;text-align:left;cursor:pointer;">' + esc(tests[tid].label) + '</button>';
    }).join('');

    return '<div class="wb-split-layout">' +
      '<div style="display:grid;gap:10px;">' +
        '<div class="mono" style="font-size:.72rem;color:#6EE7B7;">20 Automated Spend & Margin Guardrails</div>' +
        '<h3 style="font-size:1rem;font-weight:800;color:#FFFFFF;margin-bottom:2px;">Your Safety Rules (Toggle & Test Live)</h3>' +
        switches +
      '</div>' +
      '<div class="midnight-panel" style="padding:18px;display:grid;gap:14px;">' +
        '<div style="font-size:.78rem;font-weight:700;color:#CBD5E1;">Test Any Scenario Against Your Guardrails:</div>' +
        '<div class="wb-grid-2">' + payloadBtns + '</div>' +
        '<div style="border-radius:12px;padding:15px;border:1px solid ' + (activeTest.blocked ? 'rgba(244,63,94,.55)' : 'rgba(52,211,153,.55)') + ';background:' + (activeTest.blocked ? 'rgba(136,19,55,.35)' : 'rgba(6,78,59,.35)') + ';">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">' +
            '<span class="mono" style="font-size:.72rem;font-weight:800;padding:3px 9px;border-radius:6px;background:' + (activeTest.blocked ? '#F43F5E' : '#34D399') + ';color:' + (activeTest.blocked ? '#FFFFFF' : '#0B1120') + ';">' + (activeTest.blocked ? 'BLOCKED BEFORE SPEND' : 'APPROVED • CHANGE RECEIPT ISSUED') + '</span>' +
            '<span class="mono" style="font-size:.74rem;color:#E2E8F0;">' + esc(activeTest.guardName) + '</span>' +
          '</div>' +
          '<p style="font-size:.82rem;color:#F8FAFC;line-height:1.58;">' + esc(activeTest.reason) + '</p>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:.72rem;color:#94A3B8;">' +
          '<span>14 Connected Channel Integrations • Merchant Approval Lock Active</span>' +
          '<span class="mono" style="color:#6EE7B7;">1-Click Undo: READY</span>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  // 4. Profit & Break-Even ROAS Lab Renderer (/roas-calculator)
  function renderRoasLab() {
    const mount = document.getElementById('roas-lab-mount');
    if (!mount) return;

    const netMarginRatio = Math.max(0.05, (state.calcGrossMargin - state.calcFees) / 100);
    const breakEvenRoas = 1 / netMarginRatio;
    const currentRevenue = state.calcSpend * state.calcCurrentRoas;
    const currentContribution = currentRevenue * netMarginRatio;
    const currentNetProfit = currentContribution - state.calcSpend;

    const projectedRoas = state.calcCurrentRoas * (1 + state.calcLiftPct / 100);
    const projectedRevenue = state.calcSpend * projectedRoas;
    const projectedContribution = projectedRevenue * netMarginRatio;
    const planFee = state.calcSpend > 25000 ? 499 : state.calcSpend > 10000 ? 149 : 79;
    const projectedNetAfterFee = projectedContribution - state.calcSpend - planFee;
    const monthlyNetGain = projectedNetAfterFee - currentNetProfit;
    const estOrders = Math.max(1, Math.round(projectedRevenue / Math.max(1, state.calcAov)));

    const maxBar = Math.max(1, Math.abs(currentNetProfit), Math.abs(projectedNetAfterFee), state.calcSpend);
    const currBarPct = Math.min(100, Math.max(8, Math.round((Math.max(0, currentNetProfit) / maxBar) * 100)));
    const projBarPct = Math.min(100, Math.max(8, Math.round((Math.max(0, projectedNetAfterFee) / maxBar) * 100)));

    const sliders = [
      { field: 'calcSpend', label: 'Monthly Ad Spend ($)', min: 1000, max: 50000, step: 500, disp: '$' + state.calcSpend.toLocaleString('en-US') },
      { field: 'calcAov', label: 'Average Order Value — AOV ($)', min: 30, max: 400, step: 5, disp: '$' + state.calcAov },
      { field: 'calcGrossMargin', label: 'Product Gross Margin Before Fees (%)', min: 25, max: 85, step: 1, disp: state.calcGrossMargin + '%' },
      { field: 'calcFees', label: 'Shipping, Payment & Return Fees (%)', min: 5, max: 25, step: 1, disp: state.calcFees + '%' },
      { field: 'calcCurrentRoas', label: 'Current Baseline ROAS', min: 1.1, max: 4.5, step: 0.1, disp: state.calcCurrentRoas.toFixed(1) + 'x' },
      { field: 'calcLiftPct', label: 'Target Conversion & Allocation Lift (%)', min: 0, max: 35, step: 1, disp: '+' + state.calcLiftPct + '%' }
    ].map(function (sl) {
      return '<div style="margin-bottom:16px;">' +
        '<div style="display:flex;justify-content:space-between;font-size:.84rem;margin-bottom:6px;">' +
          '<span style="font-weight:700;color:var(--ink);">' + esc(sl.label) + '</span>' +
          '<strong class="mono" style="color:var(--emerald);">' + esc(sl.disp) + '</strong>' +
        '</div>' +
        '<input type="range" min="' + sl.min + '" max="' + sl.max + '" step="' + sl.step + '" value="' + state[sl.field] + '" oninput="bmzUpdateCalcField(\'' + sl.field + '\', this.value)" style="width:100%;" aria-label="' + esc(sl.label) + '">' +
      '</div>';
    }).join('');

    const presets = Object.values(PILOT_STORES).map(function (s) {
      return '<button type="button" class="catalog-size-btn" onclick="bmzLoadStoreIntoCalc(\'' + s.id + '\')">' + esc(s.name) + ' (Sample)</button>';
    }).join('');

    const fmtUsd = function (n) {
      const r = Math.round(n);
      return r >= 0 ? '$' + r.toLocaleString('en-US') : '-$' + Math.abs(r).toLocaleString('en-US');
    };

    mount.innerHTML =
      '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:22px;">' +
        '<span style="font-size:.875rem;font-weight:700;color:var(--slate);">Load a Sample Store Preset in 1 Click:</span>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' + presets + '</div>' +
      '</div>' +
      '<div class="wb-grid-2" style="align-items:start;gap:24px;">' +
        '<div class="atelier-card" style="padding:26px;">' + sliders + '</div>' +
        '<div class="midnight-shell" style="padding:26px;display:grid;gap:20px;">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #1E293B;padding-bottom:14px;gap:12px;">' +
            '<div>' +
              '<div class="mono" style="font-size:.73rem;color:#6EE7B7;">True Unit-Economics Verdict</div>' +
              '<h2 style="font-size:1.1rem;font-weight:800;color:#FFFFFF;margin-top:3px;">Monthly Net Profit (After Costs, Fees & Plan)</h2>' +
            '</div>' +
            '<div style="text-align:right;">' +
              '<div style="font-size:.7rem;color:#94A3B8;">Break-Even ROAS</div>' +
              '<div class="mono" style="font-size:1.55rem;font-weight:800;color:#FCD34D;">' + breakEvenRoas.toFixed(2) + 'x</div>' +
            '</div>' +
          '</div>' +
          '<div class="wb-grid-2">' +
            '<div class="midnight-panel" style="padding:16px;">' +
              '<div style="font-size:.75rem;color:#94A3B8;">Current Monthly Net Contribution</div>' +
              '<div class="mono" style="font-size:1.5rem;font-weight:800;color:' + (currentNetProfit >= 0 ? '#F8FAFC' : '#FB7185') + ';margin:4px 0;">' + fmtUsd(currentNetProfit) + '</div>' +
              '<div style="font-size:.72rem;color:#94A3B8;">' + (state.calcCurrentRoas < breakEvenRoas ? 'Below break-even — losing cash on paid ads' : 'Above break-even floor') + '</div>' +
            '</div>' +
            '<div class="midnight-panel" style="padding:16px;border-color:rgba(52,211,153,.5);background:rgba(6,78,59,.24);">' +
              '<div style="font-size:.75rem;font-weight:700;color:#6EE7B7;">Modeled Net Contribution (After Plan Fee)</div>' +
              '<div class="mono" style="font-size:1.5rem;font-weight:800;color:' + (projectedNetAfterFee >= 0 ? '#6EE7B7' : '#FDA4AF') + ';margin:4px 0;">' + fmtUsd(projectedNetAfterFee) + '</div>' +
              '<div class="mono" style="font-size:.72rem;color:#CBD5E1;">ROAS ' + projectedRoas.toFixed(2) + 'x • ~' + estOrders + ' orders/mo</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:grid;gap:12px;">' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;font-size:.76rem;color:#CBD5E1;margin-bottom:5px;"><span>Baseline Net Contribution</span><span class="mono">' + fmtUsd(currentNetProfit) + '</span></div>' +
              '<div style="height:10px;border-radius:999px;background:#1E293B;overflow:hidden;"><div style="height:100%;width:' + currBarPct + '%;background:' + (currentNetProfit >= 0 ? '#94A3B8' : '#F43F5E') + ';border-radius:999px;"></div></div>' +
            '</div>' +
            '<div>' +
              '<div style="display:flex;justify-content:space-between;font-size:.76rem;font-weight:700;color:#6EE7B7;margin-bottom:5px;"><span>Modeled Net (after $' + planFee + '/mo plan)</span><span class="mono">' + (monthlyNetGain >= 0 ? '+' + fmtUsd(monthlyNetGain) + ' modeled gain' : fmtUsd(monthlyNetGain)) + '</span></div>' +
              '<div style="height:10px;border-radius:999px;background:#1E293B;overflow:hidden;"><div style="height:100%;width:' + projBarPct + '%;background:#34D399;border-radius:999px;"></div></div>' +
            '</div>' +
          '</div>' +
          '<p style="font-size:.74rem;color:#94A3B8;border-top:1px solid #1E293B;padding-top:12px;line-height:1.55;">Interactive scenario calculator based on the sliders above. Install Bamzal free on Shopify to scan your exact SKU costs and order history automatically.</p>' +
        '</div>' +
      '</div>';
  }

  // 5. Interactive Contact Form Router (/contact)
  function wireContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      const fd = new FormData(form);
      const name = String(fd.get('name') || '').trim();
      const email = String(fd.get('email') || '').trim();
      const store = String(fd.get('store') || '').trim();
      const topic = String(fd.get('topic') || 'onboarding-help').trim();
      const message = String(fd.get('message') || '').trim();
      if (!name || !email || !email.includes('@')) {
        window.showBmzToast('Please enter your name and a valid work email.');
        return;
      }
      const routeMap = {
        'onboarding-help': 'support@bamzal.com',
        'support': 'support@bamzal.com',
        'partnership': 'partnerships@bamzal.com',
        'legal': 'legal@bamzal.com',
        'privacy': 'privacy@bamzal.com'
      };
      const targetEmail = routeMap[topic] || 'support@bamzal.com';
      const ticketId = 'BMZ-' + Math.floor(104200 + Math.random() * 890000);
      const subject = encodeURIComponent('[' + ticketId + '] Bamzal Inquiry (' + topic + ') — ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\nShopify Store: ' + (store || 'N/A') + '\nTopic: ' + topic + '\n\n' + message);

      const statusBox = document.getElementById('contact-status-box');
      if (statusBox) {
        statusBox.style.display = 'block';
        statusBox.innerHTML =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">' +
            '<strong style="color:#6EE7B7;font-size:.82rem;text-transform:uppercase;">Inquiry Routed & Ready</strong>' +
            '<span class="mono" style="font-size:.76rem;padding:2px 8px;border-radius:6px;background:rgba(52,211,153,.2);color:#A7F3D0;">' + ticketId + '</span>' +
          '</div>' +
          '<p style="font-size:.88rem;color:#E2E8F0;margin-bottom:12px;">Thank you, ' + esc(name) + '! Your message is formatted for <strong>' + esc(targetEmail) + '</strong> (response within 24 business hours).</p>' +
          '<a class="btn btn-mint" style="padding:9px 16px;font-size:.8125rem;" href="mailto:' + targetEmail + '?subject=' + subject + '&body=' + body + '">Send via Email Client (' + esc(targetEmail) + ') →</a>';
      }
      window.showBmzToast('Inquiry ' + ticketId + ' routed to ' + targetEmail);
    });
  }

  // 6. Modals & Toast Renderer
  function renderToastAndModal() {
    let portal = document.getElementById('bmz-portal-root');
    if (!portal) {
      portal = document.createElement('div');
      portal.id = 'bmz-portal-root';
      document.body.appendChild(portal);
    }
    let html = '';

    if (state.modal) {
      let inner = '';
      if (state.modal === 'video') {
        inner =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">' +
            '<h3 style="font-size:1.1rem;font-weight:800;">2-Minute Bamzal Product Walkthrough</h3>' +
            '<button type="button" class="catalog-size-btn" onclick="closeBmzModal()">Close ✕</button>' +
          '</div>' +
          '<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#020617;border:1px solid var(--border-strong);">' +
            '<iframe style="width:100%;height:100%;border:0;" src="https://www.youtube-nocookie.com/embed/r_b3xngQDsc" title="Bamzal Official Walkthrough" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
          '</div>';
      } else if (state.modal === 'qr') {
        inner =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">' +
            '<h3 style="font-size:1.05rem;font-weight:800;">Instant Phone Camera QR Upload</h3>' +
            '<button type="button" class="catalog-size-btn" onclick="closeBmzModal()">Close ✕</button>' +
          '</div>' +
          '<div style="text-align:center;padding:12px 0;">' +
            '<div style="width:156px;height:156px;margin:0 auto 14px;padding:12px;border-radius:16px;border:2px solid #0F172A;background:#FFFFFF;">' +
              '<svg viewBox="0 0 100 100" style="width:100%;height:100%;">' +
                '<rect x="6" y="6" width="26" height="26" fill="none" stroke="#0F172A" stroke-width="6"/>' +
                '<rect x="14" y="14" width="10" height="10" fill="#0F172A"/>' +
                '<rect x="68" y="6" width="26" height="26" fill="none" stroke="#0F172A" stroke-width="6"/>' +
                '<rect x="76" y="14" width="10" height="10" fill="#0F172A"/>' +
                '<rect x="6" y="68" width="26" height="26" fill="none" stroke="#0F172A" stroke-width="6"/>' +
                '<rect x="14" y="76" width="10" height="10" fill="#0F172A"/>' +
                '<rect x="42" y="12" width="8" height="8" fill="#065F46"/>' +
                '<rect x="42" y="42" width="16" height="16" fill="#9A6F1E"/>' +
                '<rect x="64" y="68" width="24" height="10" fill="#065F46"/>' +
              '</svg>' +
            '</div>' +
            '<p style="font-size:.85rem;color:var(--slate);">Inside the Shopify app, scanning this code pairs your phone camera so raw product shots drop straight onto the Creative Studio canvas.</p>' +
          '</div>';
      } else if (state.modal === 'review') {
        const reviewUrl = 'https://bamzal.com/review/tok_8f3a_' + state.selectedStoreId;
        inner =
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">' +
            '<h3 style="font-size:1.05rem;font-weight:800;">External Client Sign-Off Link</h3>' +
            '<button type="button" class="catalog-size-btn" onclick="closeBmzModal()">Close ✕</button>' +
          '</div>' +
          '<p style="font-size:.85rem;color:var(--slate);margin-bottom:12px;">Send Creative Studio assets to a teammate, founder, or client for 1-click sign-off without sharing Shopify Admin access:</p>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border-radius:11px;background:var(--surface);border:1px solid var(--border-strong);">' +
            '<span class="mono" style="font-size:.78rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(reviewUrl) + '</span>' +
            '<button type="button" class="btn btn-primary" style="padding:7px 14px;font-size:.78rem;" onclick="copyBmzText(\'' + reviewUrl + '\', \'Client review link copied!\')">Copy Link</button>' +
          '</div>';
      }
      html += '<div class="bmz-modal-backdrop" onclick="if(event.target===this) closeBmzModal()"><div class="bmz-modal-card">' + inner + '</div></div>';
    }

    if (state.toastMessage) {
      html += '<div class="bmz-toast" role="status" aria-live="polite"><span class="bmz-toast-dot"></span><span>' + esc(state.toastMessage) + '</span></div>';
    }
    portal.innerHTML = html;
  }

  function renderAll() {
    renderHeroCard();
    renderPipelineExplorer();
    renderWorkbench();
    renderRoasLab();
    renderToastAndModal();
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderAll();
    wireContactForm();
  });
})();
