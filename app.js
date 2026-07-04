/* ==========================================================================
   TUNTAS — app.js
   Vanilla JS. Semua state disimpan di localStorage (simulasi, tanpa backend).
   ========================================================================== */

/* ---------------------------- Util umum --------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function rupiah(n) {
  return "Rp" + Math.round(n).toLocaleString("id-ID");
}
function todayLabel() {
  const d = new Date();
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) +
         " · " + d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
function randomDigits(len) {
  let s = "";
  for (let i = 0; i < len; i++) s += Math.floor(Math.random() * 10);
  return s;
}

/* ---------------------------- ICON SET ----------------------------------- */
const ICONS = {
  pln: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z"/></svg>',
  pdam: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2s7 8 7 13a7 7 0 0 1-14 0c0-5 7-13 7-13Z"/></svg>',
  internet: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01"/></svg>',
  seminar: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v10H3z"/><path d="M3 10a2 2 0 0 0 0 4M21 10a2 2 0 0 1 0 4"/></svg>',
  spp: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
  pulsa: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 18h4"/></svg>',
  topup: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 21V10l8-6 8 6v11M9 21v-6h6v6"/></svg>',
  qris: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM19 14h2M14 19h2M19 19h2"/></svg>',
  teller: '<svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-5h6v5"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></svg>',
};
function iconFor(type) { return ICONS[type] || ICONS.pulsa; }

/* ---------------------------- STATE -------------------------------------- */
const STORE_KEYS = {
  saldo: "tuntas_saldo",
  tx: "tuntas_transactions",
  paidBills: "tuntas_paid_bills",
  paidSpp: "tuntas_paid_spp",
  dark: "tuntas_dark_mode",
};

function getSaldo() {
  const v = localStorage.getItem(STORE_KEYS.saldo);
  return v === null ? 500000 : parseInt(v, 10);
}
function setSaldo(v) { localStorage.setItem(STORE_KEYS.saldo, String(v)); }

function getTransactions() {
  try { return JSON.parse(localStorage.getItem(STORE_KEYS.tx)) || []; }
  catch (e) { return []; }
}
function saveTransaction(tx) {
  const list = getTransactions();
  list.unshift(tx);
  localStorage.setItem(STORE_KEYS.tx, JSON.stringify(list));
}
function clearTransactions() { localStorage.setItem(STORE_KEYS.tx, JSON.stringify([])); }

function getPaidBills() {
  try { return JSON.parse(localStorage.getItem(STORE_KEYS.paidBills)) || {}; }
  catch (e) { return {}; }
}
function markBillPaid(cat, id) {
  const p = getPaidBills(); p[cat + ":" + id] = true;
  localStorage.setItem(STORE_KEYS.paidBills, JSON.stringify(p));
}
function isBillPaid(cat, id) { return !!getPaidBills()[cat + ":" + id]; }

function getPaidSpp() {
  try { return JSON.parse(localStorage.getItem(STORE_KEYS.paidSpp)) || {}; }
  catch (e) { return {}; }
}
function markSppPaid(nim, ids) {
  const p = getPaidSpp();
  p[nim] = (p[nim] || []).concat(ids);
  localStorage.setItem(STORE_KEYS.paidSpp, JSON.stringify(p));
}
function isSppPaid(nim, id) { return (getPaidSpp()[nim] || []).includes(id); }

/* ---------------------------- TOAST -------------------------------------- */
function toast(msg, kind = "info") {
  const wrap = $("#toastWrap");
  const el = document.createElement("div");
  el.className = "toast" + (kind === "error" ? " toast-error" : kind === "success" ? " toast-success" : "");
  const icon = kind === "error"
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/></svg>'
    : kind === "success" ? ICONS.check
    : '<svg viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg>';
  el.innerHTML = icon + "<span>" + msg + "</span>";
  wrap.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* ---------------------------- MODAL --------------------------------------- */
let activeCountdown = null;
function openModal(html) {
  $("#modalSheet").innerHTML = `<div class="modal-handle"></div>` + html;
  $("#modalOverlay").hidden = false;
}
function closeModal() {
  $("#modalOverlay").hidden = true;
  if (activeCountdown) { clearInterval(activeCountdown); activeCountdown = null; }
}
$("#modalOverlay").addEventListener("click", (e) => { if (e.target.id === "modalOverlay") closeModal(); });

/* ---------------------------- NAVIGATION ----------------------------------- */
const VIEWS = ["dashboard", "tagihan", "spp", "pulsa", "riwayat", "profil", "bantuan"];
function goTo(viewName, opts = {}) {
  VIEWS.forEach((v) => { const el = $("#view-" + v); if (el) el.hidden = v !== viewName; });
  $$(".nav-item").forEach((btn) => btn.classList.toggle("is-active", btn.dataset.nav === viewName));
  $("#appShell").scrollTop = 0;
  if (viewName === "dashboard") renderDashboard();
  if (viewName === "riwayat") renderHistory("semua");
  if (viewName === "tagihan" && opts.cat) selectBillCategory(opts.cat);
}
$$("[data-nav]").forEach((el) => {
  el.addEventListener("click", () => goTo(el.dataset.nav, { cat: el.dataset.cat }));
});
$("#btnProfile").addEventListener("click", () => goTo("profil"));
$("#btnHelp").addEventListener("click", () => goTo("bantuan"));

/* ============================================================================
   DASHBOARD
   ========================================================================== */
let saldoVisible = true;
function renderDashboard() {
  $("#saldoAmount").textContent = saldoVisible ? rupiah(getSaldo()) : "Rp••••••";
  $("#promoScroll").innerHTML = PROMO_LIST.map(p => `
    <div class="promo-card ${p.warna}">
      <p class="promo-title">${p.judul}</p>
      <p class="promo-sub">${p.sub}</p>
    </div>`).join("");

  const list = getTransactions().slice(0, 3);
  const wrap = $("#dashboardHistory");
  if (!list.length) {
    wrap.innerHTML = emptyStateHTML("Belum ada transaksi. Yuk mulai bayar tagihan atau isi saldo.");
  } else {
    wrap.innerHTML = list.map(historyItemHTML).join("");
    bindHistoryClicks(wrap);
  }
}
$("#btnToggleSaldo").addEventListener("click", () => {
  saldoVisible = !saldoVisible;
  renderDashboard();
});
$("#saldoCard").addEventListener("click", (e) => {
  if (e.target.closest("#btnToggleSaldo")) return;
  openTopUpModal();
});
$("#saldoCard").addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openTopUpModal(); }
});

function emptyStateHTML(msg) {
  return `<div class="empty-state">${ICONS.empty}<p>${msg}</p></div>`;
}

/* ============================================================================
   TOP UP SALDO
   ========================================================================== */
function openTopUpModal() {
  let selected = null;
  const render = () => `
    <div class="modal-header"><h2 class="modal-title">Isi Saldo</h2></div>
    <p class="section-sub" style="margin-top:-8px;">Pilih nominal top up saldo Tuntas kamu.</p>
    <div class="chip-grid">
      ${TOPUP_NOMINAL.map(n => `<div class="chip" data-val="${n}">${rupiah(n)}</div>`).join("")}
    </div>
    <div class="field">
      <label for="customTopup">Atau masukkan nominal lain</label>
      <input type="number" id="customTopup" min="10000" placeholder="Minimal Rp10.000">
    </div>
    <button class="btn btn-primary" id="btnTopupNext" disabled>Isi Saldo Sekarang</button>
  `;
  openModal(render());
  const sheet = $("#modalSheet");
  const nextBtn = $("#btnTopupNext");
  const customInput = $("#customTopup");

  function selectChip(val) {
    selected = val;
    $$(".chip", sheet).forEach(c => c.classList.toggle("is-selected", parseInt(c.dataset.val, 10) === val));
    customInput.value = "";
    nextBtn.disabled = false;
  }
  $$(".chip", sheet).forEach(c => c.addEventListener("click", () => selectChip(parseInt(c.dataset.val, 10))));
  customInput.addEventListener("input", () => {
    $$(".chip", sheet).forEach(c => c.classList.remove("is-selected"));
    const v = parseInt(customInput.value, 10);
    selected = (v && v >= 10000) ? v : null;
    nextBtn.disabled = !selected;
  });
  nextBtn.addEventListener("click", () => {
    if (!selected) return;
    startPaymentFlow({
      amount: selected,
      type: "topup",
      title: "Top Up Saldo",
      subtitle: "Isi saldo Tuntas",
      icon: "topup",
      onSuccess: () => { setSaldo(getSaldo() + selected); renderDashboard(); },
    });
  });
}

/* ============================================================================
   PAYMENT FLOW (dipakai bersama: tagihan, spp, pulsa, top up)
   ========================================================================== */
function startPaymentFlow(ctx) {
  // ctx: { amount, type, title, subtitle, icon, meta(optional array of {k,v}), onSuccess }
  let method = null;
  let bank = null;

  function renderMethodStep() {
    openModal(`
      <div class="modal-header"><h2 class="modal-title">Pilih Metode Bayar</h2></div>
      <div class="card" style="margin-bottom:16px;">
        <div class="bill-detail" style="margin-bottom:0;">
          <div class="row"><span class="k">${ctx.title}</span><span class="v">${ctx.subtitle}</span></div>
          <div class="row total-row"><span class="k">Total Bayar</span><span class="v">${rupiah(ctx.amount)}</span></div>
        </div>
      </div>
      <div class="method-option" data-m="va">
        <div class="method-icon">${ICONS.bank}</div>
        <div><p class="method-title">Virtual Account</p><p class="method-sub">Transfer via ATM/m-banking</p></div>
        <div class="radio-dot"></div>
      </div>
      <div class="method-option" data-m="qris">
        <div class="method-icon">${ICONS.qris}</div>
        <div><p class="method-title">QRIS</p><p class="method-sub">Scan pakai e-wallet apa saja</p></div>
        <div class="radio-dot"></div>
      </div>
      <div class="method-option" data-m="teller">
        <div class="method-icon">${ICONS.teller}</div>
        <div><p class="method-title">Bayar di Teller / Kasir</p><p class="method-sub">Indomaret, Alfamart, Kantor Pos</p></div>
        <div class="radio-dot"></div>
      </div>
      <button class="btn btn-primary" id="btnMethodNext" disabled style="margin-top:6px;">Lanjutkan</button>
    `);
    const sheet = $("#modalSheet");
    $$(".method-option", sheet).forEach(el => el.addEventListener("click", () => {
      method = el.dataset.m;
      $$(".method-option", sheet).forEach(x => x.classList.toggle("is-selected", x === el));
      $("#btnMethodNext").disabled = false;
    }));
    $("#btnMethodNext").addEventListener("click", () => {
      if (!method) { toast("Pilih metode pembayaran terlebih dahulu.", "error"); return; }
      if (method === "va") renderVaBankStep();
      else if (method === "qris") renderQrisStep();
      else renderTellerStep();
    });
  }

  function renderVaBankStep() {
    openModal(`
      <div class="modal-header"><h2 class="modal-title">Pilih Bank</h2></div>
      ${BANK_LIST.map(b => `
        <div class="method-option" data-b="${b.kode}">
          <div class="method-icon">${ICONS.bank}</div>
          <div><p class="method-title">${b.nama}</p><p class="method-sub">Virtual Account</p></div>
          <div class="radio-dot"></div>
        </div>`).join("")}
      <button class="btn btn-primary" id="btnBankNext" disabled style="margin-top:6px;">Buat Virtual Account</button>
    `);
    const sheet = $("#modalSheet");
    $$(".method-option", sheet).forEach(el => el.addEventListener("click", () => {
      bank = BANK_LIST.find(b => b.kode === el.dataset.b);
      $$(".method-option", sheet).forEach(x => x.classList.toggle("is-selected", x === el));
      $("#btnBankNext").disabled = false;
    }));
    $("#btnBankNext").addEventListener("click", () => {
      const va = bank.prefix + randomDigits(8);
      openModal(`
        <div class="modal-header"><h2 class="modal-title">${bank.nama} Virtual Account</h2></div>
        <p class="section-sub" style="margin-top:-8px;">Salin nomor VA di bawah dan transfer melalui ATM, m-banking, atau internet banking.</p>
        <div class="va-number">${va}</div>
        <button class="copy-btn" id="btnCopyVa">Salin Nomor VA</button>
        <div class="bill-detail">
          <div class="row"><span class="k">Total Transfer</span><span class="v">${rupiah(ctx.amount)}</span></div>
          <div class="row"><span class="k">Berlaku Hingga</span><span class="v">24 jam</span></div>
        </div>
        <button class="btn btn-primary" id="btnFinishPay">Bayar Sekarang (Simulasi)</button>
      `);
      $("#btnCopyVa").addEventListener("click", () => {
        navigator.clipboard?.writeText(va).catch(() => {});
        toast("Nomor VA disalin.", "success");
      });
      $("#btnFinishPay").addEventListener("click", () => runLoadingThenSuccess({ method: "Virtual Account " + bank.nama, ref: va }));
    });
  }

  function renderQrisStep() {
    openModal(`
      <div class="modal-header"><h2 class="modal-title">Scan QRIS</h2></div>
      <div class="qris-box">
        ${qrisPlaceholderSVG()}
        <p class="qris-countdown" id="qrisTimer">05:00</p>
        <p class="hint">Scan dengan aplikasi e-wallet atau m-banking mana pun.</p>
      </div>
      <button class="btn btn-primary" id="btnFinishPay">Saya Sudah Bayar</button>
    `);
    let seconds = 300;
    const timerEl = $("#qrisTimer");
    activeCountdown = setInterval(() => {
      seconds--;
      const m = String(Math.floor(seconds / 60)).padStart(2, "0");
      const s = String(seconds % 60).padStart(2, "0");
      if (timerEl) timerEl.textContent = `${m}:${s}`;
      if (seconds <= 0) {
        clearInterval(activeCountdown);
        if (timerEl) timerEl.textContent = "Kedaluwarsa";
      }
    }, 1000);
    $("#btnFinishPay").addEventListener("click", () => runLoadingThenSuccess({ method: "QRIS", ref: "QRIS-" + randomDigits(10) }));
  }

  function renderTellerStep() {
    const code = "TL" + randomDigits(9);
    openModal(`
      <div class="modal-header"><h2 class="modal-title">Bayar di Teller / Kasir</h2></div>
      <p class="section-sub" style="margin-top:-8px;">Tunjukkan kode pembayaran ini ke kasir di lokasi berikut.</p>
      <div class="teller-code">${code}</div>
      ${TELLER_LOCATIONS.map(l => `<div class="teller-loc"><p class="nm">${l.nama}</p><p class="ad">${l.alamat}</p></div>`).join("")}
      <button class="btn btn-primary" id="btnFinishPay" style="margin-top:14px;">Bayar Sekarang (Simulasi)</button>
    `);
    $("#btnFinishPay").addEventListener("click", () => runLoadingThenSuccess({ method: "Teller/Kasir", ref: code }));
  }

  function runLoadingThenSuccess(payInfo) {
    openModal(`
      <div class="loading-wrap">
        <div class="spinner"></div>
        <p>Memproses pembayaran...</p>
      </div>
    `);
    setTimeout(() => {
      const tx = {
        id: uid(),
        type: ctx.type,
        title: ctx.title,
        subtitle: ctx.subtitle,
        amount: ctx.amount,
        method: payInfo.method,
        ref: payInfo.ref,
        date: todayLabel(),
        icon: ctx.icon,
        meta: ctx.meta || [],
      };
      saveTransaction(tx);
      if (typeof ctx.onSuccess === "function") ctx.onSuccess(tx);
      renderSuccessStep(tx);
    }, 1200 + Math.random() * 500);
  }

  function renderSuccessStep(tx) {
    $("#print-area").innerHTML = receiptPrintHTML(tx);
    openModal(`
      <div class="success-wrap">
        <div class="stamp"><div class="stamp-inner">LUNAS</div></div>
        <p class="success-title">Pembayaran Berhasil</p>
        <p class="success-sub">${tx.title} telah dibayar melalui ${tx.method}.</p>
        <div class="receipt">
          ${tx.meta.map(m => `<div class="receipt-row"><span class="k">${m.k}</span><span class="v">${m.v}</span></div>`).join("")}
          <div class="receipt-row"><span class="k">No. Referensi</span><span class="v">${tx.ref}</span></div>
          <div class="receipt-row"><span class="k">Metode</span><span class="v">${tx.method}</span></div>
          <div class="receipt-row"><span class="k">Waktu</span><span class="v">${tx.date}</span></div>
          <div class="receipt-row"><span class="k">Total</span><span class="v">${rupiah(tx.amount)}</span></div>
        </div>
        <div class="btn-row">
          <button class="btn btn-ghost" id="btnPrintReceipt">Cetak Struk</button>
          <button class="btn btn-primary" id="btnDonePayment">Selesai</button>
        </div>
      </div>
    `);
    $("#btnPrintReceipt").addEventListener("click", () => window.print());
    $("#btnDonePayment").addEventListener("click", () => {
      closeModal();
      renderDashboard();
    });
  }

  renderMethodStep();
}

function qrisPlaceholderSVG() {
  // Simulasi kotak QR (bukan QR sungguhan) menggunakan pola blok acak deterministik.
  let cells = "";
  const grid = 11, cell = 14, pad = 10;
  let seed = 42;
  function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  for (let y = 0; y < grid; y++) {
    for (let x = 0; x < grid; x++) {
      const isCorner = (x < 3 && y < 3) || (x > grid - 4 && y < 3) || (x < 3 && y > grid - 4);
      const on = isCorner ? ((x + y) % 3 !== 0) : rnd() > 0.55;
      if (on) cells += `<rect x="${pad + x * cell}" y="${pad + y * cell}" width="${cell - 2}" height="${cell - 2}" fill="#0B2B26"/>`;
    }
  }
  const size = grid * cell + pad * 2;
  return `<svg width="180" height="180" viewBox="0 0 ${size} ${size}" style="background:#fff;border-radius:14px;padding:6px;">${cells}</svg>`;
}

function receiptPrintHTML(tx) {
  return `
    <div style="font-family:sans-serif;max-width:400px;">
      <h2 style="margin-bottom:4px;">Tuntas — Bukti Pembayaran</h2>
      <p style="color:#555;margin-top:0;">Simulasi pembayaran, bukan transaksi nyata.</p>
      <hr>
      <p><b>${tx.title}</b><br>${tx.subtitle}</p>
      ${tx.meta.map(m => `<p>${m.k}: <b>${m.v}</b></p>`).join("")}
      <p>No. Referensi: <b>${tx.ref}</b></p>
      <p>Metode: <b>${tx.method}</b></p>
      <p>Waktu: <b>${tx.date}</b></p>
      <h3>Total: ${rupiah(tx.amount)}</h3>
    </div>
  `;
}

/* ============================================================================
   BAYAR TAGIHAN (PLN / PDAM / Internet / Seminar)
   ========================================================================== */
let currentBillCat = "pln";
function renderBillCatGrid() {
  $("#billCatGrid").innerHTML = Object.entries(BILL_CATEGORY_META).map(([key, meta]) => `
    <button class="cat-card ${key === currentBillCat ? "is-active" : ""}" data-billcat="${key}">
      <div class="cat-icon-wrap">${iconFor(key)}</div>
      <p class="cat-name">${meta.label}</p>
      <p class="cat-desc">${meta.contoh}</p>
    </button>
  `).join("");
  $$("[data-billcat]").forEach(btn => btn.addEventListener("click", () => selectBillCategory(btn.dataset.billcat)));
}
function selectBillCategory(cat) {
  currentBillCat = cat;
  renderBillCatGrid();
  renderBillForm();
  $("#billResultWrap").innerHTML = "";
}
function renderBillForm() {
  const meta = BILL_CATEGORY_META[currentBillCat];
  $("#billFormWrap").innerHTML = `
    <div class="field" id="billIdField">
      <label for="inputBillId">${meta.label} — Nomor Pelanggan / Referensi</label>
      <input type="text" id="inputBillId" placeholder="${meta.contoh}">
      <p class="error-msg">Nomor tidak valid (${meta.digitInfo}).</p>
    </div>
    <button class="btn btn-primary" id="btnCekTagihan">Cek Tagihan</button>
  `;
  $("#btnCekTagihan").addEventListener("click", cekTagihan);
  $("#inputBillId").addEventListener("keydown", (e) => { if (e.key === "Enter") cekTagihan(); });
}
function validateBillId(cat, val) {
  if (cat === "pln") return /^[0-9]{12}$/.test(val);
  return /^[A-Za-z0-9]{8,12}$/.test(val);
}
function cekTagihan() {
  const field = $("#billIdField");
  const input = $("#inputBillId");
  const val = input.value.trim().toUpperCase();
  const valid = validateBillId(currentBillCat, val);
  field.classList.toggle("has-error", !valid);
  if (!valid) return;

  $("#billResultWrap").innerHTML = `<div class="loading-wrap"><div class="spinner"></div><p>Mengecek tagihan...</p></div>`;
  setTimeout(() => {
    const data = billData[currentBillCat][val];
    if (!data) {
      $("#billResultWrap").innerHTML = `<div class="card" style="text-align:center;color:var(--danger);">Nomor tidak ditemukan. Periksa kembali nomor pelanggan kamu.</div>`;
      return;
    }
    if (isBillPaid(currentBillCat, val)) {
      $("#billResultWrap").innerHTML = `
        <div class="card">
          <span class="badge badge-paid">Lunas</span>
          <p style="font-weight:700;margin:10px 0 2px;">${data.nama}</p>
          <p style="font-size:12.5px;color:var(--ink-soft);margin:0;">Tagihan periode ${data.periode} untuk nomor ini sudah lunas.</p>
        </div>`;
      return;
    }
    const total = data.pokok + data.denda;
    $("#billResultWrap").innerHTML = `
      <div class="card bill-detail">
        <div class="row"><span class="k">Nama Pelanggan</span><span class="v">${data.nama}</span></div>
        <div class="row"><span class="k">Info</span><span class="v">${data.info}</span></div>
        <div class="row"><span class="k">Periode</span><span class="v">${data.periode}</span></div>
        <div class="row"><span class="k">Tagihan Pokok</span><span class="v">${rupiah(data.pokok)}</span></div>
        ${data.denda ? `<div class="row"><span class="k">Denda</span><span class="v">${rupiah(data.denda)}</span></div>` : ""}
        <div class="row"><span class="k">Jatuh Tempo</span><span class="v">${data.jatuhTempo}</span></div>
        <div class="row total-row"><span class="k">Total Bayar</span><span class="v">${rupiah(total)}</span></div>
      </div>
      <button class="btn btn-primary mt-8" id="btnBayarTagihan">Bayar Sekarang</button>
    `;
    $("#btnBayarTagihan").addEventListener("click", () => {
      startPaymentFlow({
        amount: total,
        type: "tagihan",
        title: BILL_CATEGORY_META[currentBillCat].label,
        subtitle: data.nama,
        icon: currentBillCat,
        meta: [
          { k: "Nomor Pelanggan", v: val },
          { k: "Nama", v: data.nama },
          { k: "Periode", v: data.periode },
        ],
        onSuccess: () => {
          markBillPaid(currentBillCat, val);
          cekTagihan();
        },
      });
    });
  }, 900 + Math.random() * 400);
}

/* ============================================================================
   SPP / CICILAN KULIAH
   ========================================================================== */
let currentSppNim = null;
let selectedCicilan = new Set();

$("#btnCekSpp").addEventListener("click", () => {
  const field = $("#nimField");
  const input = $("#inputNim");
  const val = input.value.trim();
  const valid = /^[0-9]{9}$/.test(val);
  field.classList.toggle("has-error", !valid);
  if (!valid) return;

  $("#sppResultWrap").innerHTML = `<div class="loading-wrap"><div class="spinner"></div><p>Mengambil data SPP...</p></div>`;
  setTimeout(() => {
    const data = sppData[val];
    if (!data) {
      $("#sppResultWrap").innerHTML = "";
      toast("NIM tidak terdaftar di sistem.", "error");
      return;
    }
    currentSppNim = val;
    selectedCicilan = new Set();
    renderSppList();
  }, 900);
});

function renderSppList() {
  const data = sppData[currentSppNim];
  const rows = data.cicilan.map(c => {
    const paid = c.status === "lunas" || isSppPaid(currentSppNim, c.id);
    const checked = paid || selectedCicilan.has(c.id);
    return `
      <div class="spp-item">
        <div class="spp-check ${checked ? "is-checked" : ""} ${paid ? "is-disabled" : ""}" data-cid="${c.id}" data-paid="${paid}">${ICONS.check}</div>
        <div class="spp-body">
          <p class="spp-desc">${c.desc}</p>
          <p class="spp-detail">${c.detail} · Kode: ${c.id}</p>
          <span class="badge ${paid ? "badge-paid" : "badge-unpaid"}">${paid ? "Lunas" : "Belum Lunas"}</span>
        </div>
        <p class="spp-amount">${rupiah(c.jumlah)}</p>
      </div>`;
  }).join("");

  $("#sppResultWrap").innerHTML = `
    <div class="card" style="margin-bottom:14px;">
      <p style="font-weight:800;font-size:14.5px;margin:0 0 2px;">${data.mahasiswa}</p>
      <p style="font-size:12px;color:var(--ink-soft);margin:0;">${data.prodi} · Semester ${data.semester}</p>
    </div>
    <div class="card" style="padding-bottom:4px;">${rows}</div>
    <div class="spp-summary" id="sppSummary">
      <div>
        <p class="lbl" id="sppCountLbl">0 cicilan dipilih</p>
        <p class="amt" id="sppTotalLbl">Rp0</p>
      </div>
      <button class="btn btn-primary btn-sm" id="btnBayarSpp" disabled>Bayar</button>
    </div>
  `;
  $$(".spp-check", $("#sppResultWrap")).forEach(el => {
    if (el.dataset.paid === "true") return;
    el.addEventListener("click", () => {
      const cid = el.dataset.cid;
      if (selectedCicilan.has(cid)) selectedCicilan.delete(cid); else selectedCicilan.add(cid);
      renderSppList();
    });
  });
  updateSppSummary();
}
function updateSppSummary() {
  const data = sppData[currentSppNim];
  const items = data.cicilan.filter(c => selectedCicilan.has(c.id));
  const total = items.reduce((s, c) => s + c.jumlah, 0);
  const countLbl = $("#sppCountLbl"), totalLbl = $("#sppTotalLbl"), btn = $("#btnBayarSpp");
  if (!countLbl) return;
  countLbl.textContent = `${items.length} cicilan dipilih`;
  totalLbl.textContent = rupiah(total);
  btn.disabled = items.length === 0;
  btn.onclick = () => {
    startPaymentFlow({
      amount: total,
      type: "spp",
      title: "Biaya Kuliah / SPP",
      subtitle: data.mahasiswa,
      icon: "spp",
      meta: [
        { k: "Mahasiswa", v: data.mahasiswa },
        { k: "NIM", v: currentSppNim },
        { k: "Jumlah Cicilan", v: items.length + " item" },
      ],
      onSuccess: () => {
        markSppPaid(currentSppNim, Array.from(selectedCicilan));
        selectedCicilan = new Set();
        renderSppList();
      },
    });
  };
}

/* ============================================================================
   ISI PULSA & PAKET DATA
   ========================================================================== */
let selectedProvider = null;
let pulsaTab = "pulsa";
let selectedNominal = null;
let selectedPaket = null;

function detectProvider(hp) {
  const prefix4 = hp.slice(0, 4);
  return PULSA_PROVIDERS.find(p => p.prefiks.includes(prefix4)) || null;
}
function renderProviderGrid() {
  $("#providerGrid").innerHTML = PULSA_PROVIDERS.map(p => `
    <div class="provider-card ${selectedProvider && selectedProvider.kode === p.kode ? "is-selected" : ""}" data-prov="${p.kode}">
      <div class="provider-dot" style="background:${p.warna}" data-fallback="${p.nama[0]}">
        <img src="${p.logo}" alt="Logo ${p.nama}" onerror="var d=this.parentElement; d.textContent = d.dataset.fallback;">
      </div>
      <p class="provider-name">${p.nama}</p>
    </div>
  `).join("");
  $$("[data-prov]").forEach(el => el.addEventListener("click", () => {
    selectedProvider = PULSA_PROVIDERS.find(p => p.kode === el.dataset.prov);
    renderProviderGrid();
    renderPulsaTabs();
  }));
}
$("#inputHp").addEventListener("input", (e) => {
  const val = e.target.value.replace(/\D/g, "");
  e.target.value = val;
  if (val.length >= 4) {
    const det = detectProvider(val);
    if (det) selectedProvider = det;
  }
  renderProviderGrid();
  renderPulsaTabs();
});

function renderPulsaTabs() {
  $("#pulsaTabsWrap").innerHTML = `
    <div class="filter-row">
      <button class="filter-chip ${pulsaTab === "pulsa" ? "is-selected" : ""}" data-tab="pulsa">Pulsa</button>
      <button class="filter-chip ${pulsaTab === "paket" ? "is-selected" : ""}" data-tab="paket">Paket Data</button>
    </div>
    <div id="pulsaTabContent"></div>
  `;
  $$("[data-tab]", $("#pulsaTabsWrap")).forEach(btn => btn.addEventListener("click", () => {
    pulsaTab = btn.dataset.tab; renderPulsaTabs();
  }));
  const content = $("#pulsaTabContent");
  if (pulsaTab === "pulsa") {
    content.innerHTML = `
      <div class="chip-grid">
        ${PULSA_NOMINAL.map(n => `<div class="chip ${selectedNominal === n ? "is-selected" : ""}" data-nom="${n}">${rupiah(n)}</div>`).join("")}
      </div>
      <div class="field">
        <label for="customPulsa">Nominal lain</label>
        <input type="number" id="customPulsa" min="5000" placeholder="Minimal Rp5.000" value="${(selectedNominal && !PULSA_NOMINAL.includes(selectedNominal)) ? selectedNominal : ""}">
      </div>
      <button class="btn btn-primary" id="btnPulsaPreview">Lanjutkan</button>
    `;
    $$("[data-nom]", content).forEach(c => c.addEventListener("click", () => {
      selectedNominal = parseInt(c.dataset.nom, 10); selectedPaket = null; renderPulsaTabs();
    }));
    $("#customPulsa").addEventListener("input", (e) => {
      const v = parseInt(e.target.value, 10);
      selectedNominal = (v && v >= 5000) ? v : null;
    });
    $("#btnPulsaPreview").addEventListener("click", () => previewPulsa(selectedNominal, null));
  } else {
    content.innerHTML = PAKET_DATA.map((pk, i) => `
      <div class="method-option ${selectedPaket === i ? "is-selected" : ""}" data-pk="${i}">
        <div class="method-icon">${ICONS.pulsa}</div>
        <div><p class="method-title">${pk.nama}</p><p class="method-sub">Masa aktif ${pk.masaAktif} · ${rupiah(pk.harga)}</p></div>
        <div class="radio-dot"></div>
      </div>
    `).join("") + `<button class="btn btn-primary" id="btnPulsaPreview" style="margin-top:6px;">Lanjutkan</button>`;
    $$("[data-pk]", content).forEach(el => el.addEventListener("click", () => {
      selectedPaket = parseInt(el.dataset.pk, 10); selectedNominal = null; renderPulsaTabs();
    }));
    $("#btnPulsaPreview").addEventListener("click", () => previewPulsa(null, selectedPaket));
  }
}
function previewPulsa(nominal, paketIdx) {
  const hp = $("#inputHp").value.trim();
  if (!/^08[0-9]{8,11}$/.test(hp)) { toast("Nomor HP tidak valid (10-13 digit, diawali 08).", "error"); return; }
  if (!selectedProvider) { toast("Provider tidak terdeteksi, pilih manual dahulu.", "error"); return; }
  let harga, label;
  if (nominal) { harga = nominal; label = "Pulsa " + rupiah(nominal); }
  else if (paketIdx !== null) { const pk = PAKET_DATA[paketIdx]; harga = pk.harga; label = pk.nama; }
  else { toast("Pilih nominal atau paket terlebih dahulu.", "error"); return; }

  startPaymentFlow({
    amount: harga,
    type: "pulsa",
    title: label,
    subtitle: selectedProvider.nama + " · " + hp,
    icon: "pulsa",
    meta: [
      { k: "Nomor Tujuan", v: hp },
      { k: "Provider", v: selectedProvider.nama },
      { k: "Produk", v: label },
    ],
    onSuccess: () => {
      selectedNominal = null; selectedPaket = null;
      $("#inputHp").value = ""; selectedProvider = null;
      renderProviderGrid(); renderPulsaTabs();
    },
  });
}

/* ============================================================================
   RIWAYAT TRANSAKSI
   ========================================================================== */
const HISTORY_FILTERS = [
  { key: "semua", label: "Semua" },
  { key: "tagihan", label: "Tagihan" },
  { key: "spp", label: "SPP" },
  { key: "pulsa", label: "Pulsa" },
  { key: "topup", label: "Top Up" },
];
let currentHistoryFilter = "semua";
function renderHistory(filter) {
  currentHistoryFilter = filter || currentHistoryFilter;
  $("#historyFilterRow").innerHTML = HISTORY_FILTERS.map(f => `
    <button class="filter-chip ${currentHistoryFilter === f.key ? "is-selected" : ""}" data-hf="${f.key}">${f.label}</button>
  `).join("");
  $$("[data-hf]").forEach(btn => btn.addEventListener("click", () => renderHistory(btn.dataset.hf)));

  let list = getTransactions();
  if (currentHistoryFilter !== "semua") list = list.filter(t => t.type === currentHistoryFilter);
  const wrap = $("#historyList");
  if (!list.length) {
    wrap.innerHTML = emptyStateHTML("Belum ada transaksi pada kategori ini.");
  } else {
    wrap.innerHTML = list.map(historyItemHTML).join("");
    bindHistoryClicks(wrap);
  }
}
function historyItemHTML(tx) {
  return `
    <div class="history-item" data-txid="${tx.id}">
      <div class="history-icon">${iconFor(tx.icon)}</div>
      <div class="history-body">
        <p class="history-title">${tx.title}</p>
        <p class="history-sub">${tx.subtitle}</p>
      </div>
      <div>
        <p class="history-amount">${rupiah(tx.amount)}</p>
        <p class="history-date">${tx.date}</p>
      </div>
    </div>
  `;
}
function bindHistoryClicks(root) {
  $$(".history-item", root).forEach(el => el.addEventListener("click", () => {
    const tx = getTransactions().find(t => t.id === el.dataset.txid);
    if (!tx) return;
    $("#print-area").innerHTML = receiptPrintHTML(tx);
    openModal(`
      <div class="modal-header"><h2 class="modal-title">Detail Transaksi</h2></div>
      <div class="receipt">
        ${(tx.meta || []).map(m => `<div class="receipt-row"><span class="k">${m.k}</span><span class="v">${m.v}</span></div>`).join("")}
        <div class="receipt-row"><span class="k">No. Referensi</span><span class="v">${tx.ref}</span></div>
        <div class="receipt-row"><span class="k">Metode</span><span class="v">${tx.method}</span></div>
        <div class="receipt-row"><span class="k">Waktu</span><span class="v">${tx.date}</span></div>
        <div class="receipt-row"><span class="k">Total</span><span class="v">${rupiah(tx.amount)}</span></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-ghost" id="btnPrintReceipt2">Cetak Struk</button>
        <button class="btn btn-primary" id="btnCloseReceipt">Tutup</button>
      </div>
    `);
    $("#btnPrintReceipt2").addEventListener("click", () => window.print());
    $("#btnCloseReceipt").addEventListener("click", closeModal);
  }));
}
$("#btnClearHistory").addEventListener("click", () => {
  openModal(`
    <div class="modal-header"><h2 class="modal-title">Hapus Semua Riwayat?</h2></div>
    <p class="section-sub" style="margin-top:-8px;">Tindakan ini tidak dapat dibatalkan. Riwayat transaksi akan dihapus permanen dari perangkat ini.</p>
    <div class="btn-row">
      <button class="btn btn-ghost" id="btnCancelClear">Batal</button>
      <button class="btn btn-danger-outline" id="btnConfirmClear">Hapus</button>
    </div>
  `);
  $("#btnCancelClear").addEventListener("click", closeModal);
  $("#btnConfirmClear").addEventListener("click", () => {
    clearTransactions();
    closeModal();
    renderHistory(currentHistoryFilter);
    toast("Riwayat transaksi dihapus.", "success");
  });
});

/* ============================================================================
   PROFIL (dark mode, reset saldo)
   ========================================================================== */
function applyDarkMode(on) {
  document.body.classList.toggle("dark", on);
  $("#switchDark").classList.toggle("is-on", on);
  localStorage.setItem(STORE_KEYS.dark, on ? "1" : "0");
}
$("#switchDark").addEventListener("click", () => {
  applyDarkMode(!document.body.classList.contains("dark"));
});
$("#btnResetSaldo").addEventListener("click", () => {
  setSaldo(500000);
  renderDashboard();
  toast("Saldo direset ke Rp500.000.", "success");
});

/* ============================================================================
   INIT
   ========================================================================== */
function init() {
  applyDarkMode(localStorage.getItem(STORE_KEYS.dark) === "1");
  renderBillCatGrid();
  renderBillForm();
  renderProviderGrid();
  renderPulsaTabs();
  renderDashboard();
  goTo("dashboard");
}
document.addEventListener("DOMContentLoaded", init);
