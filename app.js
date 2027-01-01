const CONFIG = {
  API_URL: "https://script.google.com/macros/s/AKfycbxHDOjFd8_vTN04LECBa6qBlYl0uqP0-osiIqtELD1WFjFP9rr5B639g5ROb2k5XgFS/exec",
  ADMIN_WA: "6281318531247",
  ORG_NAME: "Majelis Ta'lim dan Dzikir Al Jabbar",
  DEFAULT_TARGET_PER_SHOHIBUL: 4000000,
  BANKS: [
    { bank: "BSI", logo: "assets/logo-bsi.png", account: "8273278130", holder: "Iskandar Balad" },
    { bank: "BCA", logo: "assets/logo-bca-biru.png", account: "Isi nomor rekening BCA resmi", holder: "Iskandar Balad" }
  ],
  PACKAGES: [
    {
      id: "PRG-SAPI-KOLEKTIF-2027",
      type: "Sapi Kolektif 1/7",
      name: "Tabungan Qurban Kolektif 1/7 Sapi",
      price: 4000000,
      unitLabel: "/ jamaah",
      image: "assets/sapi.png",
      alt: "Mockup hewan qurban sapi",
      desc: "Program patungan 1 ekor sapi untuk 7 Shohibul Qurban. Slot dikelompokkan otomatis sesuai kuota."
    },
    {
      id: "PRG-KAMBING-2027",
      type: "Kambing Individu",
      name: "Tabungan Qurban Kambing",
      price: 4000000,
      unitLabel: "/ jamaah",
      image: "assets/kambing.png",
      alt: "Mockup hewan qurban kambing",
      desc: "Program tabungan qurban 1 ekor kambing atas nama 1 Shohibul Qurban."
    }
  ]
};

const THEME_PRESETS = {
  mint_sand: {
    label: "Mint & Warm Sand (Bawaan)",
    vars: {
      "--emerald-950": "#193630", "--emerald-900": "#1b3a33", "--emerald-800": "#2f6f62",
      "--emerald-700": "#255b50", "--emerald-600": "#3e8375", "--emerald-100": "#def1eb",
      "--emerald-50": "#eef7f4", "--mint-nav": "#d8efe7", "--mint-nav-border": "#c2ded4",
      "--mint-hero-start": "#d1ebe2", "--mint-hero-mid": "#e7f5f0",
      "--mint-countdown-start": "#e1f2ec", "--mint-progress-end": "#539e8e",
      "--mint-badge-border": "#bfe0d5", "--bg": "#f3f8f6"
    }
  },
  emerald_gold: {
    label: "Emerald & Gold Klasik",
    vars: {
      "--emerald-950": "#0c261f", "--emerald-900": "#123c31", "--emerald-800": "#1a5344",
      "--emerald-700": "#16483a", "--emerald-600": "#2a6f5c", "--emerald-100": "#d7ebe3",
      "--emerald-50": "#edf6f2", "--mint-nav": "#d5e9e0", "--mint-nav-border": "#b5d4c7",
      "--mint-hero-start": "#cae3d8", "--mint-hero-mid": "#e6f2ed",
      "--mint-countdown-start": "#dfefe8", "--mint-progress-end": "#3c8b74",
      "--mint-badge-border": "#b3d4c6", "--bg": "#f5f4ee"
    }
  },
  ocean_slate: {
    label: "Biru Laut & Abu Lembut",
    vars: {
      "--emerald-950": "#13293d", "--emerald-900": "#1b3b5a", "--emerald-800": "#275882",
      "--emerald-700": "#1f496d", "--emerald-600": "#356e9c", "--emerald-100": "#dcebf5",
      "--emerald-50": "#edf5fb", "--mint-nav": "#d6e7f3", "--mint-nav-border": "#bdd5e6",
      "--mint-hero-start": "#cde2f0", "--mint-hero-mid": "#e6f2f9",
      "--mint-countdown-start": "#e1eff8", "--mint-progress-end": "#4b8ec2",
      "--mint-badge-border": "#b9d3e6", "--bg": "#f3f7fa"
    }
  },
  warm_olive: {
    label: "Zaitun Hangat & Krem",
    vars: {
      "--emerald-950": "#2b3019", "--emerald-900": "#3d4524", "--emerald-800": "#556133",
      "--emerald-700": "#49532b", "--emerald-600": "#6d7a44", "--emerald-100": "#e7ebd8",
      "--emerald-50": "#f3f5ea", "--mint-nav": "#e3e8d2", "--mint-nav-border": "#cdd4b4",
      "--mint-hero-start": "#dce2c8", "--mint-hero-mid": "#eff2e4",
      "--mint-countdown-start": "#e9ede0", "--mint-progress-end": "#7f8f4f",
      "--mint-badge-border": "#cbd3b2", "--bg": "#f6f5ef"
    }
  }
};

const DEFAULT_SITE_SETTINGS = {
  site_name: "Majelis Ta'lim Al Jabbar",
  site_subtitle: "Tabungan Qurban 1448 H / 2027 M",
  hero_title: "Program Tabungan Qurban 1448 H/2027 M",
  hero_p1: "Bapak/Ibu Shohibul Qurban yang dirahmati Allah, ibadah qurban adalah wujud ketakwaan, keikhlasan, dan kepedulian kita terhadap sesama. Melalui Program Tabungan Qurban Majelis Ta'lim dan Dzikir Al Jabbar, kami mengajak Bapak/Ibu untuk mempersiapkan ibadah qurban dengan lebih mudah, ringan, dan terencana melalui setoran tabungan secara bertahap.",
  hero_p2: "Tidak perlu menunggu hingga mendekati Hari Raya Idul Adha. Mari mulai menyisihkan sebagian rezeki sejak sekarang. Kami berkomitmen membantu pengelolaan program secara tertib dan transparan, mulai dari pendataan Shohibul Qurban, pencatatan setoran, persiapan hewan, hingga pelaksanaan dan pendistribusian daging qurban.",
  closing_title: "Mari Menabung, Mari Berqurban",
  closing_body: "Jadikan niat baik tahun ini sebagai langkah nyata untuk berqurban pada Idul Adha mendatang. Pantau perkembangan tabungan, catat setiap setoran, dan nikmati kemudahan memperoleh informasi melalui aplikasi Tabungan Qurban Al Jabbar. Semoga Allah SWT memberikan kelapangan rezeki, kemudahan dalam setiap ikhtiar, serta menerima niat dan amal ibadah qurban kita.",
  closing_tagline: "Menabung dengan niat, Berqurban dengan ikhlas.",
  admin_wa: CONFIG.ADMIN_WA,
  admin_email: "Iskandar.balad@gmail.com",
  bank1_name: "BSI",
  bank1_no: "8273278130",
  bank1_holder: "Iskandar Balad",
  bank2_name: "BCA",
  bank2_no: "5475734898",
  bank2_holder: "Iskandar Balad",
  unit_price: String(CONFIG.DEFAULT_TARGET_PER_SHOHIBUL),
  sapi_name: CONFIG.PACKAGES[0].name,
  sapi_desc: CONFIG.PACKAGES[0].desc,
  kambing_name: CONFIG.PACKAGES[1].name,
  kambing_desc: CONFIG.PACKAGES[1].desc,
  theme_preset: "mint_sand",
  color_primary: "",
  color_secondary: "",
  color_bg: "",
  font_family: "system",
  font_color: "",
  font_style: "normal",
  font_weight: "400",
  header_pattern_enabled: "yes",
  header_pattern_opacity: "0.30",
  header_pattern_size: "140",
  header_pattern_blend: "multiply",
  msg_lunas: "Alhamdulillah, tabungan qurban Anda telah lunas. Semoga Allah SWT menerima niat baik, melapangkan rezeki, dan memberkahi ibadah qurban Anda.",
  msg_first_deposit: "Terima kasih atas setoran pertama Anda. Semoga menjadi langkah awal yang berkah menuju Idul Adha yang penuh kebahagiaan.",
  msg_pending: "Setoran Anda sudah kami terima dan sedang dicek panitia. Mohon ditunggu, ya — insyaAllah segera kami verifikasi.",
  msg_empty_history: "Belum ada riwayat setoran. Kapan pun sudah siap, Anda bisa mulai menabung dengan tenang melalui tombol di samping.",
  msg_error_fallback: "Mohon maaf, sedang ada gangguan sementara saat menghubungi server. Silakan coba beberapa saat lagi atau hubungi panitia via WhatsApp.",
  daftar_hero_pill: "PANDUAN NIAT BERQURBAN",
  daftar_hero_title: "Meluruskan Niat & Keikhlasan Ibadah Qurban",
  daftar_hero_desc: "Niat berqurban dihadirkan di dalam hati semata-mata karena Allah Ta'ala. Berikut rujukan shahih Al-Qur'an dan Hadits sebagai pegangan kita sebelum menabung dan mendaftar qurban:",
  daftar_hero_note: "Niat cukup dihadirkan di dalam hati karena Allah Ta’ala tanpa lafazh khusus yang wajib diucapkan keras. Saat penyembelihan, disunnahkan membaca Bismillāh, Allāhu Akbar (HR. Bukhari & Muslim) dan dapat ditambahkan doa penerimaan: Allāhumma taqabbal minnā (HR. Muslim no. 1967)."
};

const FONT_OPTIONS = [
  { value: "system", label: "Bawaan Sistem (Tercepat)" },
  { value: "Plus Jakarta Sans", label: "Plus Jakarta Sans (Modern Bersih)" },
  { value: "Inter", label: "Inter (Netral & Tajam)" },
  { value: "Poppins", label: "Poppins (Bulat & Ramah)" },
  { value: "Lora", label: "Lora (Serif Elegan)" },
  { value: "Merriweather", label: "Merriweather (Serif Klasik)" }
];

function applyTypographyAndColors(cfg) {
  const root = document.documentElement;
  const isHex = (v) => /^#[0-9a-fA-F]{6}$/.test(String(v || "").trim());
  if (isHex(cfg.color_primary)) {
    const p = cfg.color_primary.trim();
    root.style.setProperty("--emerald-900", p);
    root.style.setProperty("--emerald-950", p);
    root.style.setProperty("--emerald-800", p);
    root.style.setProperty("--emerald-700", p);
  }
  if (isHex(cfg.color_secondary)) {
    const s = cfg.color_secondary.trim();
    root.style.setProperty("--emerald-600", s);
    root.style.setProperty("--mint-progress-end", s);
  }
  if (isHex(cfg.color_bg)) {
    root.style.setProperty("--bg", cfg.color_bg.trim());
  }
  if (isHex(cfg.font_color)) {
    root.style.setProperty("--slate-900", cfg.font_color.trim());
    document.body.style.color = cfg.font_color.trim();
  } else {
    root.style.removeProperty("--slate-900");
    document.body.style.color = "";
  }
  const ff = String(cfg.font_family || "system");
  let linkEl = document.getElementById("dynThemeFont");
  if (ff !== "system" && FONT_OPTIONS.some((o) => o.value === ff)) {
    const href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(ff) + ":ital,wght@0,400;0,500;0,600;0,700;1,400;1,600;1,700&display=swap";
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.id = "dynThemeFont";
      linkEl.rel = "stylesheet";
      document.head.appendChild(linkEl);
    }
    if (linkEl.getAttribute("href") !== href) linkEl.setAttribute("href", href);
    document.body.style.fontFamily = '"' + ff + '", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  } else {
    if (linkEl) linkEl.remove();
    document.body.style.fontFamily = "";
  }
  const fs = cfg.font_style === "italic" ? "italic" : "normal";
  const fw = ["400", "500", "600", "700"].includes(String(cfg.font_weight)) ? String(cfg.font_weight) : "400";
  document.body.style.fontStyle = fs;
  document.body.style.fontWeight = fw;
  const patOn = String(cfg.header_pattern_enabled || "yes") !== "no";
  const rawOp = String(cfg.header_pattern_opacity ?? "").trim();
  const rawSz = String(cfg.header_pattern_size ?? "").trim();
  const patOp = rawOp !== "" && isFinite(Number(rawOp)) ? Math.min(1, Math.max(0, Number(rawOp))) : 0.3;
  const patSz = rawSz !== "" && isFinite(Number(rawSz)) ? Math.min(320, Math.max(60, Math.round(Number(rawSz)))) : 140;
  const patBl = ["multiply", "normal", "soft-light", "overlay"].includes(cfg.header_pattern_blend) ? cfg.header_pattern_blend : "multiply";
  root.style.setProperty("--nav-pattern-display", patOn ? "block" : "none");
  root.style.setProperty("--nav-pattern-opacity", String(patOp));
  root.style.setProperty("--nav-pattern-size", patSz + "px");
  root.style.setProperty("--nav-pattern-blend", patBl);
}

function applyThemePreset(presetKey) {
  const preset = THEME_PRESETS[presetKey] || THEME_PRESETS.mint_sand;
  const root = document.documentElement;
  Object.entries(preset.vars).forEach(([k, v]) => {
    if (/^#[0-9a-fA-F]{6}$/.test(v)) root.style.setProperty(k, v);
  });
}

function applySiteSettings(raw) {
  const merged = { ...DEFAULT_SITE_SETTINGS };
  if (raw && typeof raw === "object") {
    Object.keys(DEFAULT_SITE_SETTINGS).forEach((k) => {
      if (raw[k] !== undefined && String(raw[k]).trim() !== "") merged[k] = String(raw[k]);
    });
  }
  state.siteSettings = merged;
  CONFIG.ORG_NAME = merged.site_name;
  CONFIG.ADMIN_WA = merged.admin_wa.replace(/[^0-9]/g, "") || CONFIG.ADMIN_WA;
  const price = Math.round(Number(String(merged.unit_price).replace(/[^0-9]/g, "")));
  if (price >= 100000 && price <= 50000000) {
    CONFIG.DEFAULT_TARGET_PER_SHOHIBUL = price;
    CONFIG.PACKAGES[0].price = price;
    CONFIG.PACKAGES[1].price = price;
  }
  CONFIG.PACKAGES[0].name = merged.sapi_name;
  CONFIG.PACKAGES[0].desc = merged.sapi_desc;
  CONFIG.PACKAGES[1].name = merged.kambing_name;
  CONFIG.PACKAGES[1].desc = merged.kambing_desc;
  CONFIG.BANKS[0] = { ...CONFIG.BANKS[0], bank: merged.bank1_name, account: merged.bank1_no, holder: merged.bank1_holder };
  CONFIG.BANKS[1] = { ...CONFIG.BANKS[1], bank: merged.bank2_name, account: merged.bank2_no, holder: merged.bank2_holder };
  const bt = document.querySelector(".brand-title");
  const bs = document.querySelector(".brand-sub");
  if (bt) bt.textContent = merged.site_name;
  if (bs) bs.textContent = merged.site_subtitle;
  applyThemePreset(merged.theme_preset);
  applyTypographyAndColors(merged);
  try { localStorage.setItem("tq_site_settings", JSON.stringify(merged)); } catch (_) {}
}

const state = {
  token: sessionStorage.getItem("tq_token") || "",
  user: null,
  balance: null,
  activeView: "beranda",
  reportCache: null,
  publicSummaryCache: null,
  banksCache: null,
  _banksCacheTs: 0,
  reportGroupFilter: "ALL",
  realizationCatFilter: "ALL",
  realizationOpen: false,
  adminTab: "A",
  adminSubTab: "0",
  shbSort: "az",
  shbPkgFilter: "ALL",
  accSort: "az",
  accPkgFilter: "ALL"
};

const el = (id) => document.getElementById(id);
const fmtRp = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

function isNewNwShohibul(user = state.user, deposits = null) {
  if (!user || user.role !== "shohibul") return false;
  const code = String(user.shohibul_code || "").toLowerCase();
  if (!code.includes("nw")) return false;
  const validated = String(user.package_validated || "").toLowerCase() === "yes";
  const hasBal = Number((state.balance && state.balance.verified_balance) || 0) > 0;
  const hasDeps = Array.isArray(deposits) && deposits.length > 0;
  return !(validated || hasBal || hasDeps);
}

function formatWibTimestamp(isoStr, fallbackDate = "") {
  const raw = String(isoStr || "").trim();
  if (raw) {
    const d = new Date(raw);
    if (!Number.isNaN(d.getTime())) {
      const datePart = d.toLocaleDateString("id-ID", {
        day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Jakarta"
      });
      const timePart = d.toLocaleTimeString("id-ID", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta"
      });
      return `${datePart}, ${timePart} WIB`;
    }
  }
  return fallbackDate ? String(fallbackDate) : "—";
}

function formatStatusLabel(st) {
  if (st === "verified") return "Terverifikasi";
  if (st === "menunggu_pembayaran") return "Menunggu Pembayaran";
  if (st === "pending") return "Menunggu Verifikasi";
  if (st === "rejected") return "Ditolak";
  return st;
}

function normalizeGroupList(rawGroups) {
  return (rawGroups || [])
    .filter((g) => String(g.label || "").trim() !== "")
    .sort((a, b) => String(a.label).localeCompare(String(b.label), "id", { numeric: true }))
    .map((g) => {
      const label = String(g.label).trim();
      const count = Number(g.count || 0);
      const remaining = Math.max(7 - count, 0);
      return {
        label,
        title: label,
        count,
        remaining,
        isFull: count >= 7
      };
    });
}

function buildCattleGroups(participants) {
  const gMap = {};
  (participants || []).forEach((p) => {
    const raw = String(p.group_label || "").trim();
    if (!raw) return;
    gMap[raw] = (gMap[raw] || 0) + 1;
  });
  return normalizeGroupList(Object.entries(gMap).map(([label, count]) => ({ label, count })));
}

function getGroupsFromReport(data) {
  if (!data) return [];
  if (data.participants && data.participants.length) return buildCattleGroups(data.participants);
  if (data.groups && data.groups.length) return normalizeGroupList(data.groups);
  return [];
}

function renderGroupsGridHtml(groups, showRegisterBtn = true, errorMsg = "") {
  if (!groups.length) {
    if (errorMsg) {
      return `<div class="alert alert-err" style="grid-column:1/-1;">Gagal memuat data kelompok: ${esc(errorMsg)}<br><small>Jika tertulis "Aksi tidak dikenal: public.summary", pastikan Code.gs terbaru sudah di-deploy sebagai <strong>Version: New version</strong> di Apps Script.</small></div>`;
    }
    return `<div class="alert alert-info" style="grid-column:1/-1;">Belum ada data kelompok sapi di tab <code>shohibul_profiles</code>.</div>`;
  }
  return groups.map((g) => `
    <div class="kpi-box ${g.isFull ? "" : "kpi-gold"}">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
        <div class="kpi-label" style="margin:0;">${esc(g.title)}</div>
        <span class="badge ${g.isFull ? "badge-verified" : "badge-pending"}" style="margin:0;">
          ${g.isFull ? "Penuh" : "Tersedia " + g.remaining + " Slot"}
        </span>
      </div>
      <div class="kpi-val">${g.count} / 7 Shohibul</div>
      ${!g.isFull && showRegisterBtn ? `<div class="actions-inline" style="margin-top:8px;"><button class="btn btn-primary btn-sm" type="button" onclick="goToRegisterForm()">Daftar ke ${esc(g.title)}</button></div>` : `<div class="kpi-note">${g.isFull ? "Kuota kelompok sudah lengkap" : "Masih membuka pendaftaran"}</div>`}
    </div>
  `).join("");
}

window.goToRegisterForm = function () {
  if (state.activeView !== "daftar-program") {
    showView("daftar-program");
    setTimeout(() => {
      document.getElementById("inlineRegisterForm")?.scrollIntoView({ behavior: "smooth" });
    }, 120);
  } else {
    document.getElementById("inlineRegisterForm")?.scrollIntoView({ behavior: "smooth" });
  }
};

function togglePw(inputId, btnId) {
  const inp = el(inputId);
  const btn = el(btnId);
  if (!inp || !btn) return;
  const isHidden = inp.type === "password";
  inp.type = isHidden ? "text" : "password";
  btn.textContent = isHidden ? "Tutup" : "Lihat";
  btn.setAttribute("aria-label", isHidden ? "Sembunyikan password" : "Tampilkan password");
  btn.setAttribute("aria-pressed", String(isHidden));
}

function esc(str) {
  return String(str ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function terbilang(n) {
  const w = ["", "Satu", "Dua", "Tiga", "Empat", "Lima", "Enam", "Tujuh", "Delapan", "Sembilan", "Sepuluh", "Sebelas"];
  n = Math.floor(Math.abs(Number(n || 0)));
  if (n < 12) return w[n];
  if (n < 20) return terbilang(n - 10) + " Belas";
  if (n < 100) return terbilang(Math.floor(n / 10)) + " Puluh" + (n % 10 ? " " + terbilang(n % 10) : "");
  if (n < 200) return "Seratus" + (n - 100 ? " " + terbilang(n - 100) : "");
  if (n < 1000) return terbilang(Math.floor(n / 100)) + " Ratus" + (n % 100 ? " " + terbilang(n % 100) : "");
  if (n < 2000) return "Seribu" + (n - 1000 ? " " + terbilang(n - 1000) : "");
  if (n < 1000000) return terbilang(Math.floor(n / 1000)) + " Ribu" + (n % 1000 ? " " + terbilang(n % 1000) : "");
  if (n < 1000000000) return terbilang(Math.floor(n / 1000000)) + " Juta" + (n % 1000000 ? " " + terbilang(n % 1000000) : "");
  return terbilang(Math.floor(n / 1000000000)) + " Miliar" + (n % 1000000000 ? " " + terbilang(n % 1000000000) : "");
}

async function apiPost(action, payload = {}) {
  const res = await fetch(CONFIG.API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, token: state.token, ...payload })
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || "Terjadi kesalahan server.");
  return data;
}

const BANKS_CACHE_TTL_MS = 5 * 60 * 1000;
let _banksFetchPromise = null;

function getBankLogo(code, name = "") {
  const combined = `${code || ""} ${name || ""}`.toUpperCase();
  if (combined.includes("BSI") || combined.includes("SYARIAH INDONESIA")) return "assets/logo-bsi.png";
  if (combined.includes("BCA") || combined.includes("CENTRAL ASIA")) return "assets/logo-bca-biru.png";
  const match = CONFIG.BANKS.find((b) => combined.includes(b.bank.toUpperCase()));
  return match ? match.logo : "";
}

function getActiveBanks() {
  if (Array.isArray(state.banksCache) && state.banksCache.length) return state.banksCache;
  return CONFIG.BANKS;
}

function normalizeBankHolder(holder) {
  const h = String(holder || "").trim();
  if (!h || /panitia qurban al jabbar/i.test(h)) return "Iskandar Balad";
  return h;
}

function renderBankCardsHtml() {
  return getActiveBanks().map((b) => {
    const acc = String(b.account || "").trim();
    const holder = normalizeBankHolder(b.holder);
    const isPlaceholder = !acc || /isi[ _]rekening/i.test(acc);
    return `
      <div class="bank-preview-card" style="display:flex;flex-direction:column;align-items:stretch;gap:8px;padding:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <div style="display:flex;align-items:center;gap:8px;min-width:0;">
            ${(() => {
              const logoSrc = b.logo || getBankLogo(b.bank, b.name);
              return logoSrc
                ? `<span style="display:inline-flex;align-items:center;justify-content:center;background:#ffffff;border:1px solid var(--slate-200,#e2e8f0);border-radius:8px;padding:4px 8px;flex-shrink:0;"><img src="${esc(logoSrc)}" alt="${esc(b.bank)}" style="height:22px;width:auto;max-width:68px;object-fit:contain;display:block;" onerror="this.parentElement.style.display='none'" /></span>`
                : "";
            })()}
            <span class="row-title" style="font-size:13px;font-weight:700;line-height:1;">${esc(b.bank)}</span>
          </div>
          ${!isPlaceholder ? `<button type="button" class="btn btn-outline" style="width:auto;min-width:0;padding:4px 10px;font-size:11px;line-height:1.2;border-radius:8px;flex-shrink:0;margin:0;" onclick="window.copyBankAccount(this, '${esc(acc)}')">Salin</button>` : ""}
        </div>
        <div style="min-width:0;">
          <div style="font-size:15px;font-weight:700;color:var(--ink,#0f172a);letter-spacing:0.4px;font-variant-numeric:tabular-nums;white-space:nowrap;">${esc(isPlaceholder ? "Memuat nomor rekening..." : acc)}</div>
          <div class="row-sub" style="font-size:11px;margin-top:2px;">a.n. ${esc(holder)}</div>
        </div>
      </div>
    `;
  }).join("");
}

function renderBankOptionsHtml(selectedVal = "") {
  const banks = getActiveBanks();
  return banks.map((b, i) => {
    const acc = String(b.account || "").trim();
    const isPlaceholder = !acc || /isi[ _]rekening/i.test(acc);
    const val = String(b.bank || "").toUpperCase();
    const isSel = selectedVal ? val === selectedVal.toUpperCase() : i === 0;
    const holder = normalizeBankHolder(b.holder);
    const label = isPlaceholder ? `${b.bank} (memuat...)` : `${b.bank} — ${acc} (a.n. ${holder})`;
    return `<option value="${esc(val)}"${isSel ? " selected" : ""}>${esc(label)}</option>`;
  }).join("");
}

function refreshBankUI() {
  const row = el("bankPreviewRow");
  if (row) row.innerHTML = renderBankCardsHtml();
  const sel = el("depBank");
  if (sel) {
    const cur = sel.value || "";
    sel.innerHTML = renderBankOptionsHtml(cur);
  }
}

const _proofCache = new Map();

function closeProofModal() {
  const m = el("proofPreviewModal");
  if (m) m.classList.add("hidden");
}

function ensureProofModalEl() {
  let m = el("proofPreviewModal");
  if (m) return m;
  m = document.createElement("div");
  m.id = "proofPreviewModal";
  m.className = "modal-backdrop hidden";
  m.style.zIndex = "1200";
  m.innerHTML = `
    <div class="modal-card" style="max-width:560px;width:92%;max-height:90vh;display:flex;flex-direction:column;gap:10px;padding:16px;">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;">
        <div>
          <h3 class="card-title" style="margin:0;font-size:16px;">Bukti Transfer Setoran</h3>
          <div id="proofPreviewMeta" class="row-sub" style="margin-top:2px;font-size:12px;"></div>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="closeProofModalBtn" style="width:auto;flex-shrink:0;">Tutup</button>
      </div>
      <div id="proofPreviewBody" style="overflow:auto;min-height:140px;max-height:68vh;display:flex;align-items:center;justify-content:center;background:var(--slate-100,#f1f5f9);border:1px solid var(--slate-200,#e2e8f0);border-radius:10px;padding:8px;">
      </div>
    </div>
  `;
  m.addEventListener("click", (e) => {
    if (e.target === m) closeProofModal();
  });
  document.body.appendChild(m);
  el("closeProofModalBtn").addEventListener("click", closeProofModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProofModal();
  });
  return m;
}

window.viewProofModal = async function (fileId, metaText = "") {
  if (!state.token) {
    alert("Sesi berakhir. Silakan login kembali.");
    return;
  }
  const m = ensureProofModalEl();
  el("proofPreviewMeta").textContent = metaText || "";
  const body = el("proofPreviewBody");
  body.innerHTML = `<div class="row-sub" style="padding:28px 12px;">Memuat bukti transfer...</div>`;
  m.classList.remove("hidden");

  try {
    let entry = _proofCache.get(fileId);
    if (!entry) {
      const url = `${CONFIG.API_URL}?action=proof&token=${encodeURIComponent(state.token)}&file_id=${encodeURIComponent(fileId)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Gagal memuat bukti transfer.");
      const safeMime = data.mimeType === "image/png" ? "image/png" : "image/jpeg";
      entry = {
        dataUrl: `data:${safeMime};base64,${data.base64}`,
        name: String(data.name || "bukti-transfer")
      };
      _proofCache.set(fileId, entry);
    }
    if (!/^data:image\/(jpeg|jpg|png);base64,/i.test(String(entry.dataUrl || ""))) throw new Error("Format gambar bukti tidak valid.");
    body.innerHTML = `<img src="${esc(entry.dataUrl)}" alt="${esc(entry.name)}" style="max-width:100%;max-height:64vh;height:auto;border-radius:8px;display:block;object-fit:contain;" />`;
  } catch (err) {
    body.innerHTML = `<div class="alert alert-danger" style="margin:12px;">${esc(err.message || "Gagal memuat bukti transfer.")}</div>`;
  }
};

window.copyBankAccount = function (btn, text) {
  const done = () => {
    if (!btn) return;
    const prev = btn.textContent;
    btn.textContent = "Tersalin";
    btn.disabled = true;
    setTimeout(() => { btn.textContent = prev; btn.disabled = false; }, 1400);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => done());
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (_) {}
    document.body.removeChild(ta);
    done();
  }
};

async function ensureBanksLoaded(force = false) {
  const fresh = state.banksCache && (Date.now() - (state._banksCacheTs || 0) < BANKS_CACHE_TTL_MS);
  if (fresh && !force) return state.banksCache;
  if (_banksFetchPromise) return _banksFetchPromise;
  _banksFetchPromise = (async () => {
    try {
      const res = await fetch(`${CONFIG.API_URL}?action=programs`);
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.banks) && data.banks.length) {
        const mapped = data.banks
          .filter((b) => String(b.status || "active").toLowerCase() !== "inactive")
          .map((b) => {
            const code = String(b.bank_code || b.bank_name || "").trim().toUpperCase();
            const acc = String(b.account_number || "").trim();
            const holder = String(b.account_holder || "").trim();
            const fallback = CONFIG.BANKS.find((f) => f.bank.toUpperCase() === code) || {};
            return {
              bank: code || fallback.bank || "BANK",
              name: String(b.bank_name || code).trim(),
              logo: getBankLogo(code, b.bank_name),
              account: acc && !/^ISI_REKENING/i.test(acc) ? acc : (fallback.account || acc),
              holder: normalizeBankHolder(holder || fallback.holder || "")
            };
          })
          .filter((b) => b.account && !/^ISI_REKENING/i.test(b.account));
        if (mapped.length) {
          state.banksCache = mapped;
          state._banksCacheTs = Date.now();
          refreshBankUI();
        }
      }
    } catch (_) {
      // tetap pakai fallback jika jaringan gagal
    } finally {
      _banksFetchPromise = null;
    }
    return getActiveBanks();
  })();
  return _banksFetchPromise;
}

function setAuthAlert(msg, type = "info") {
  const box = el("authAlert");
  box.className = "alert alert-" + type;
  box.textContent = msg;
}

function openAuthModal(mode = "shohibul") {
  el("authModal").classList.remove("hidden");
  showAuthForm(mode);
}

function closeAuthModal() {
  el("authModal").classList.add("hidden");
  el("authModal").classList.remove("auth-gate-mode");
}

function showAuthForm(mode) {
  el("loginForm").classList.toggle("hidden", mode === "register");
  el("registerForm").classList.toggle("hidden", mode !== "register");
}

function toggleDrawer(open) {
  el("drawer").classList.toggle("hidden", !open);
  el("drawerBackdrop").classList.toggle("hidden", !open);
}

function syncNavState() {
  const loggedIn = Boolean(state.user);
  el("navLoginBtn").classList.toggle("hidden", loggedIn);
  el("profileMenuWrap").classList.toggle("hidden", !loggedIn);
  el("profileDropdown")?.classList.add("hidden");
  el("navUserBadge")?.setAttribute("aria-expanded", "false");
  el("drawerLoginBtn").classList.toggle("hidden", loggedIn);
  el("drawerProfileDataBtn")?.classList.toggle("hidden", !loggedIn);
  el("drawerChangePwBtn")?.classList.toggle("hidden", !loggedIn);
  el("logoutBtn").classList.toggle("hidden", !loggedIn);

  if (loggedIn) {
    const roleText = state.user.role === "master_admin" ? "Master Admin" : state.user.role === "admin" ? "Admin Panitia" : "Shohibul (" + state.user.shohibul_code + ")";
    el("navUserBadge").textContent = state.user.full_name + " ▾";
    el("profileFullName").textContent = state.user.full_name;
    el("profileMeta").textContent = "@" + (state.user.username || "-") + " · " + roleText;
    el("drawerUserName").textContent = state.user.full_name;
    el("drawerUserRole").textContent = roleText;
    const isAdmin = state.user.role !== "shohibul";
    const panelLabel = state.user.role === "master_admin" ? "Panel Master Admin" : "Panel Admin";
    el("topAdminBtn").textContent = panelLabel;
    el("navAdminBtn").textContent = panelLabel + " & Verifikasi";
    el("topAdminBtn").classList.toggle("hidden", !isAdmin);
    el("navAdminBtn").classList.toggle("hidden", !isAdmin);
    el("topPublicDaftarBtn")?.classList.add("hidden");
    el("topProgramDropdown")?.classList.toggle("hidden", isAdmin);
    el("drawerProgramLabel")?.classList.toggle("hidden", isAdmin);
    const showDaftarProgram = !isAdmin && isNewNwShohibul();
    el("drawerDaftarBtn")?.classList.toggle("hidden", !showDaftarProgram);
    el("drawerTabunganBtn")?.classList.toggle("hidden", isAdmin);
    el("drawerSetoranBtn")?.classList.toggle("hidden", isAdmin);
    el("drawerTambahPaketBtn")?.classList.toggle("hidden", isAdmin);
    el("topLaporanBtn")?.classList.toggle("hidden", isAdmin);
    el("drawerLaporanBtn")?.classList.toggle("hidden", isAdmin);
  } else {
    el("drawerUserName").textContent = "Pengunjung";
    el("drawerUserRole").textContent = "Belum masuk";
    el("topAdminBtn").classList.add("hidden");
    el("navAdminBtn").classList.add("hidden");
    el("topPublicDaftarBtn")?.classList.remove("hidden");
    el("topProgramDropdown")?.classList.add("hidden");
    el("drawerProgramLabel")?.classList.remove("hidden");
    el("drawerDaftarBtn")?.classList.remove("hidden");
    el("drawerTabunganBtn")?.classList.remove("hidden");
    el("drawerSetoranBtn")?.classList.remove("hidden");
    el("drawerTambahPaketBtn")?.classList.add("hidden");
    el("topLaporanBtn")?.classList.add("hidden");
    el("drawerLaporanBtn")?.classList.add("hidden");
  }
}

function scrollToHeaderTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

let _prefetchTimer = null;
function scheduleBackgroundPrefetch() {
  if (!state.token || !state.user) return;
  clearTimeout(_prefetchTimer);
  _prefetchTimer = setTimeout(() => {
    if (!state.token || !state.user) return;
    const isShb = state.user.role === "shohibul";
    if (isShb && !state.myDepositsCache && !state._mineFetching) {
      state._mineFetching = true;
      apiPost("deposits.mine")
        .then((res) => {
          state.myDepositsCache = res;
          state.balance = res.balance;
          state._mineCacheTs = Date.now();
          renderNotifBell();
          if (state.activeView === "tabungan-anda") renderTabunganAnda();
          else if (state.activeView === "pembayaran-setoran") renderPembayaranSetoran();
          else renderHero();
        })
        .catch(() => {})
        .finally(() => { state._mineFetching = false; });
    }
    const isAdm = state.user.role === "admin" || state.user.role === "master_admin";
    if (isAdm && !state.adminQueueCache && !state.adminDataCache && !state._admQueueFetching) {
      state._admQueueFetching = true;
      apiPost("admin.queue")
        .then((qRes) => {
          state.adminQueueCache = qRes;
          renderNotifBell();
        })
        .catch(() => {})
        .finally(() => { state._admQueueFetching = false; });
    }
    if (!state.reportCache && !state._reportsFetching) {
      state._reportsFetching = true;
      ensureReports()
        .then(() => {
          state._reportCacheTs = Date.now();
          renderNotifBell();
          if (state.activeView === "laporan") renderLaporan();
        })
        .catch(() => {})
        .finally(() => { state._reportsFetching = false; });
    }
  }, 350);
}

// --- Notifikasi Lonceng (Realisasi · Setoran Tervalidasi · Kwitansi Terbit) ---
const NOTIF_SEEN_KEY = "tq_notif_seen_v1";

function getSeenNotifSet() {
  try {
    const raw = localStorage.getItem(NOTIF_SEEN_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch (_) {
    return new Set();
  }
}

function saveSeenNotifSet(set) {
  try {
    localStorage.setItem(NOTIF_SEEN_KEY, JSON.stringify(Array.from(set).slice(-200)));
  } catch (_) {}
}

function buildNotificationsList() {
  if (!state.user) return [];
  const items = [];
  const isShb = state.user.role === "shohibul";

  // 0. Khusus Admin & Master Admin: Pendaftar baru & Setoran menunggu verifikasi
  const isAdm = state.user.role === "admin" || state.user.role === "master_admin";
  if (isAdm) {
    const q = state.adminQueueCache || state.adminDataCache?.q || {};
    (q.pending_users || []).slice(0, 8).forEach((u) => {
      items.push({
        id: `adm_user:${u.user_id}`,
        type: "pendaftar",
        title: "Pendaftar Shohibul Qurban Baru",
        desc: `${u.full_name || "Peserta baru"} · WA: ${u.phone || "-"}${u.email ? " · " + u.email : ""}`,
        time: formatWibTimestamp(u.created_at, ""),
        ts: new Date(u.created_at || 0).getTime() || Date.now()
      });
    });
    (q.pending_deposits || []).slice(0, 10).forEach((d) => {
      items.push({
        id: `adm_dep:${d.deposit_id}`,
        type: "verifikasi",
        title: "Setoran Baru Perlu Verifikasi",
        desc: `${d.full_name || "-"} (${d.shohibul_code || "-"}) · ${fmtRp(d.amount)} (${d.payment_method || "-"}${d.destination_bank ? " " + d.destination_bank : ""})`,
        time: formatWibTimestamp(d.server_submitted_at || d.client_submitted_at, d.tx_date),
        ts: new Date(d.server_submitted_at || d.client_submitted_at || d.tx_date || 0).getTime() || Date.now()
      });
    });
  }

  // 0a. Pengumuman siaran (broadcast) dari Admin / Master Admin ke lonceng
  const bcasts = Array.isArray(state.publicSummaryCache?.broadcasts) ? state.publicSummaryCache.broadcasts : [];
  bcasts.forEach((bc) => {
    const tRole = String(bc.target_role || "all");
    const match = tRole === "all" || (tRole === "shohibul" && isShb) || (tRole === "admin" && isAdm);
    if (!match) return;
    items.push({
      id: `bcast:${bc.broadcast_id}`,
      type: "pengumuman",
      title: bc.title || "Pengumuman Panitia",
      desc: bc.message || "",
      time: formatWibTimestamp(bc.created_at, ""),
      ts: new Date(bc.created_at || 0).getTime() || Date.now()
    });
  });

  // 1. Update pembaruan realisasi dana oleh admin / master admin
  const reals = (state.reportCache?.realizations || state.adminDataCache?.realRes?.realizations || state.publicSummaryCache?.realizations || []).slice();
  reals.sort((a, b) => new Date(b.created_at || b.tx_date || 0) - new Date(a.created_at || a.tx_date || 0));
  reals.slice(0, 5).forEach((r) => {
    const id = `real:${r.realization_id || r.created_at || r.description}`;
    items.push({
      id,
      type: "realisasi",
      title: "Pembaruan Realisasi Dana",
      desc: `${r.description || "Realisasi baru"} — ${fmtRp(r.amount)}`,
      time: formatWibTimestamp(r.created_at, r.tx_date),
      ts: new Date(r.created_at || r.tx_date || 0).getTime() || 0
    });
  });

  // 0b. Pengumuman & pengingat kelengkapan data diri (khusus semua akun Shohibul)
  if (isShb) {
    const missing = [];
    if (!String(state.user.full_name || "").trim()) missing.push("Nama Lengkap");
    if (!String(state.user.phone || "").trim()) missing.push("No. WhatsApp");
    if (!String(state.user.email || "").trim()) missing.push("Email");
    if (!String(state.user.address || "").trim()) missing.push("Alamat Rumah");
    if (missing.length > 0) {
      items.push({
        id: "shb_profile_incomplete",
        type: "profil",
        title: "Lengkapi Data Diri Anda",
        desc: `Pembaruan sistem: mohon lengkapi ${missing.join(", ")} di menu Profil → Kelengkapan Data Diri.`,
        time: "Diperlukan",
        ts: Date.now()
      });
    } else {
      items.push({
        id: "shb_profile_complete_v1",
        type: "profil",
        title: "Fitur Kelengkapan Data Diri",
        desc: "Terima kasih, data diri Anda (Nama, No. WA, Email, Alamat Rumah) sudah lengkap.",
        time: "Terkini",
        ts: Date.now() - 86400000
      });
    }
  }

  // 2 & 3. Setoran Tabungan tervalidasi & Kwitansi sudah terbit (khusus Shohibul)
  if (isShb && state.myDepositsCache && Array.isArray(state.myDepositsCache.deposits)) {
    const verifiedDeps = state.myDepositsCache.deposits.filter((d) => d.status === "verified" && !d.deleted_at);
    const seqMap = computeDepositSeqMap(state.myDepositsCache.deposits);
    verifiedDeps.slice().sort((a, b) => new Date(b.verified_at || b.server_submitted_at || b.tx_date || 0) - new Date(a.verified_at || a.server_submitted_at || a.tx_date || 0)).slice(0, 5).forEach((d) => {
      const tsVal = new Date(d.verified_at || d.server_submitted_at || d.tx_date || 0).getTime() || 0;
      const timeTxt = formatWibTimestamp(d.verified_at || d.server_submitted_at, d.tx_date);
      const seq = seqMap.get(d.deposit_id) || 1;
      items.push({
        id: `dep_ok:${d.deposit_id}`,
        type: "validasi",
        title: "Setoran Tabungan Tervalidasi",
        desc: `Setoran ke-${seq} sebesar ${fmtRp(d.amount)} telah disahkan admin.`,
        time: timeTxt,
        ts: tsVal,
        depositId: d.deposit_id,
        seq
      });
      items.push({
        id: `rcp:${d.deposit_id}`,
        type: "kwitansi",
        title: "Kwitansi Sudah Terbit",
        desc: `Kwitansi setoran ke-${seq} (${fmtRp(d.amount)}) siap diunduh.`,
        time: timeTxt,
        ts: tsVal - 1,
        depositId: d.deposit_id,
        seq
      });
    });
  }

  items.sort((a, b) => {
    const aUrg = (a.type === "pendaftar" || a.type === "verifikasi" || a.type === "pengumuman" || a.id === "shb_profile_incomplete") ? 1 : 0;
    const bUrg = (b.type === "pendaftar" || b.type === "verifikasi" || b.type === "pengumuman" || b.id === "shb_profile_incomplete") ? 1 : 0;
    if (aUrg !== bUrg) return bUrg - aUrg;
    return b.ts - a.ts;
  });
  return items.slice(0, isAdm ? 20 : 12);
}

function renderNotifBell() {
  const wrap = el("notifWrap");
  if (!wrap) return;
  if (!state.user) {
    wrap.classList.add("hidden");
    return;
  }
  wrap.classList.remove("hidden");

  const items = buildNotificationsList();
  const seen = getSeenNotifSet();
  const unreadCount = items.filter((it) => !seen.has(it.id)).length;

  const badge = el("notifBadge");
  if (badge) {
    badge.textContent = unreadCount > 9 ? "9+" : String(unreadCount);
    badge.classList.toggle("hidden", unreadCount === 0);
  }

  const listEl = el("notifList");
  if (!listEl) return;
  if (!items.length) {
    listEl.innerHTML = `<div class="notif-empty">Belum ada notifikasi baru.</div>`;
    return;
  }

  listEl.innerHTML = items.map((it) => {
    const isUnread = !seen.has(it.id);
    return `
      <button type="button" class="notif-item${isUnread ? " unread" : ""}" data-notif-id="${esc(it.id)}" data-notif-type="${esc(it.type)}" data-dep-id="${esc(it.depositId || "")}" data-dep-seq="${it.seq || 1}">
        <span class="notif-dot${isUnread ? "" : " read"}"></span>
        <span class="notif-body">
          <div class="notif-title">${esc(it.title)}</div>
          <div class="notif-desc">${esc(it.desc)}</div>
          <div class="notif-time">${esc(it.time)}</div>
        </span>
      </button>
    `;
  }).join("");

  listEl.querySelectorAll(".notif-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.notifId;
      const type = btn.dataset.notifType;
      const depId = btn.dataset.depId;
      const seq = Number(btn.dataset.depSeq || 1);
      const s = getSeenNotifSet();
      s.add(id);
      saveSeenNotifSet(s);
      el("notifDropdown")?.classList.add("hidden");
      el("notifBellBtn")?.setAttribute("aria-expanded", "false");
      renderNotifBell();

      if (type === "pendaftar" || type === "verifikasi") {
        state.adminTab = "A";
        showView("admin");
      } else if (type === "profil") {
        if (typeof window.openProfileDataModal === "function") window.openProfileDataModal();
      } else if (type === "realisasi") {
        state.realizationOpen = true;
        showView("laporan");
      } else if (type === "validasi") {
        showView("tabungan-anda");
      } else if (type === "kwitansi" && depId) {
        showView("tabungan-anda");
        setTimeout(() => { window.openReceipt(depId, seq); }, 180);
      }
    });
  });
}

let _notifBellReady = false;
function initNotifBell() {
  if (_notifBellReady) return;
  const bell = el("notifBellBtn");
  const dd = el("notifDropdown");
  const markBtn = el("notifMarkReadBtn");
  if (!bell || !dd) return;
  _notifBellReady = true;

  // Auto-refresh antrean notifikasi Admin/Master Admin tiap 60 detik saat tab aktif
  setInterval(() => {
    if (document.hidden || !state.token || !state.user) return;
    if (state.user.role !== "admin" && state.user.role !== "master_admin") return;
    if (state._admQueueFetching) return;
    state._admQueueFetching = true;
    apiPost("admin.queue")
      .then((qRes) => {
        state.adminQueueCache = qRes;
        if (state.adminDataCache) state.adminDataCache.q = qRes;
        renderNotifBell();
      })
      .catch(() => {})
      .finally(() => { state._admQueueFetching = false; });
  }, 60000);

  bell.addEventListener("click", (e) => {
    e.stopPropagation();
    el("profileDropdown")?.classList.add("hidden");
    el("navUserBadge")?.setAttribute("aria-expanded", "false");
    const willOpen = dd.classList.contains("hidden");
    dd.classList.toggle("hidden", !willOpen);
    bell.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      renderNotifBell();
      const isAdmNow = state.user && (state.user.role === "admin" || state.user.role === "master_admin");
      if (isAdmNow && !state._admQueueFetching) {
        state._admQueueFetching = true;
        apiPost("admin.queue")
          .then((qRes) => {
            state.adminQueueCache = qRes;
            if (state.adminDataCache) state.adminDataCache.q = qRes;
            renderNotifBell();
          })
          .catch(() => {})
          .finally(() => { state._admQueueFetching = false; });
      } else {
        scheduleBackgroundPrefetch();
      }
    }
  });

  markBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const s = getSeenNotifSet();
    buildNotificationsList().forEach((it) => s.add(it.id));
    saveSeenNotifSet(s);
    renderNotifBell();
  });

  document.addEventListener("click", (e) => {
    if (!el("notifWrap")?.contains(e.target)) {
      dd.classList.add("hidden");
      bell.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      dd.classList.add("hidden");
      bell.setAttribute("aria-expanded", "false");
    }
  });
}

function syncBottomNavRole() {
  document.body.classList.toggle("auth-locked", !state.user);
  const btn = el("bottomNavActionBtn");
  const lbl = el("bottomNavActionLabel");
  if (!btn || !lbl) return;
  const isAdm = state.user && (state.user.role === "admin" || state.user.role === "master_admin");
  btn.dataset.view = isAdm ? "admin" : "tabungan-anda";
  lbl.textContent = isAdm ? "Panel" : "Tabungan";
  btn.classList.toggle("active", state.activeView === btn.dataset.view);
  renderNotifBell();
}

function showView(view) {
  state.activeView = view;
  const map = {
    beranda: "viewBeranda",
    "daftar-program": "viewDaftarProgram",
    "tabungan-anda": "viewTabunganAnda",
    "pembayaran-setoran": "viewPembayaranSetoran",
    laporan: "viewLaporan",
    admin: "viewAdmin"
  };
  Object.keys(map).forEach((k) => {
    el(map[k]).classList.toggle("hidden", k !== view);
  });

  document.querySelectorAll(".top-link").forEach((b) => {
    const isProgramSub = view === "tabungan-anda" || view === "pembayaran-setoran" || (Boolean(state.user) && view === "daftar-program");
    if (b.id === "programDropdownBtn") {
      b.classList.toggle("active", isProgramSub);
    } else {
      b.classList.toggle("active", b.dataset.view === view);
    }
  });
  document.querySelectorAll(".nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === view);
  });
  document.querySelectorAll(".bottom-nav-item[data-view]").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === view);
  });
  document.querySelector(".nav-dropdown")?.classList.remove("open");
  toggleDrawer(false);
  syncBottomNavRole();
  scheduleBackgroundPrefetch();
  renderHero();
  renderActiveView();
  scrollToHeaderTop();
  requestAnimationFrame(scrollToHeaderTop);
}

function renderHero() {
  const heroEl = el("heroBanner");
  if (heroEl) {
    const hideHero = state.activeView === "tabungan-anda" || state.activeView === "pembayaran-setoran" || state.activeView === "laporan" || state.activeView === "admin";
    heroEl.classList.toggle("hidden", hideHero);
    if (hideHero) return;
  }
  if (state.activeView === "daftar-program") {
    el("heroContent").innerHTML = `
      <div style="grid-column:1/-1;max-width:960px;margin:0 auto;width:100%;display:flex;flex-direction:column;gap:14px;">
        <div>
          <div class="hero-pill">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).daftar_hero_pill)}</div>
          <h1 class="hero-title" style="font-size:clamp(22px,3.2vw,30px);margin:8px 0 6px;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).daftar_hero_title)}</h1>
          <p class="hero-desc" style="max-width:740px;margin:0;font-size:13.5px;line-height:1.6;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).daftar_hero_desc)}</p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
          <div style="background:rgba(27,58,51,0.94);border:1px solid rgba(212,175,55,0.48);box-shadow:0 10px 24px -10px rgba(2,44,34,0.3);border-radius:14px;padding:14px 16px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;color:#f4ebd0;margin-bottom:8px;">QS. AL-KAUTSAR [108]: 1–2</div>
            <div dir="rtl" lang="ar" style="font-size:20px;line-height:1.85;color:#fffdf9;font-family:'Traditional Arabic','Scheherazade New','Amiri',serif;text-align:right;margin-bottom:6px;">
              إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝ فَصَلِّ لِرَبِّكَ وَانْحَرْ
            </div>
            <div style="font-size:12px;font-style:italic;color:rgba(244,235,208,0.92);margin-bottom:5px;">
              Innā a‘ṭainākal-kauṡar. Faṣalli lirabbika wanḥar.
            </div>
            <div style="font-size:12px;line-height:1.55;color:rgba(255,253,249,0.88);">
              “Sungguh, Kami telah memberimu (Muhammad) nikmat yang banyak. Maka laksanakanlah salat karena Tuhanmu, dan berkurbanlah.”
            </div>
          </div>

          <div style="background:rgba(27,58,51,0.94);border:1px solid rgba(212,175,55,0.48);box-shadow:0 10px 24px -10px rgba(2,44,34,0.3);border-radius:14px;padding:14px 16px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;color:#f4ebd0;margin-bottom:8px;">QS. AL-AN‘ĀM [6]: 162</div>
            <div dir="rtl" lang="ar" style="font-size:19px;line-height:1.85;color:#fffdf9;font-family:'Traditional Arabic','Scheherazade New','Amiri',serif;text-align:right;margin-bottom:6px;">
              قُلْ إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ
            </div>
            <div style="font-size:12px;font-style:italic;color:rgba(244,235,208,0.92);margin-bottom:5px;">
              Qul inna ṣalātī wa nusukī wa maḥyāya wa mamātī lillāhi rabbil-‘ālamīn.
            </div>
            <div style="font-size:12px;line-height:1.55;color:rgba(255,253,249,0.88);">
              “Katakanlah (Muhammad), ‘Sesungguhnya salatku, ibadahku (kurbanku), hidupku, dan matiku hanyalah untuk Allah, Tuhan seluruh alam.’”
            </div>
          </div>

          <div style="background:rgba(27,58,51,0.94);border:1px solid rgba(212,175,55,0.48);box-shadow:0 10px 24px -10px rgba(2,44,34,0.3);border-radius:14px;padding:14px 16px;">
            <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;color:#f4ebd0;margin-bottom:8px;">HR. BUKHARI NO. 1 &amp; MUSLIM NO. 1907</div>
            <div dir="rtl" lang="ar" style="font-size:19px;line-height:1.85;color:#fffdf9;font-family:'Traditional Arabic','Scheherazade New','Amiri',serif;text-align:right;margin-bottom:6px;">
              إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى
            </div>
            <div style="font-size:12px;font-style:italic;color:rgba(244,235,208,0.92);margin-bottom:5px;">
              Innamal-a‘mālu bin-niyyāt, wa innamā likullimri’im mā nawā.
            </div>
            <div style="font-size:12px;line-height:1.55;color:rgba(255,253,249,0.88);">
              “Sesungguhnya setiap amalan bergantung pada niatnya, dan setiap orang akan mendapatkan apa yang ia niatkan.”
            </div>
          </div>
        </div>

        <div style="font-size:12.5px;line-height:1.6;color:#2f4f48;border-top:1px solid rgba(27,58,51,0.16);padding-top:10px;">
          <strong style="color:#7a4224;">Catatan Sunnah:</strong> ${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).daftar_hero_note)}
        </div>
      </div>
    `;
    return;
  }
  const s = state.reportCache?.summary || state.publicSummaryCache?.summary;
  const bal = state.balance || { verified_balance: 0, target_amount: 0, remaining_amount: 0, progress_pct: 0 };
  const isShohibul = state.user?.role === "shohibul";
  const admParts = state.adminDataCache?.p?.participants || [];
  const admGroupCount = new Set(admParts.map((x) => String(x.group_label || "").trim()).filter(Boolean)).size;
  const heroParticipantCount = s?.participant_count ?? (admParts.length || null);
  const heroGroupCount = getGroupsFromReport(state.reportCache).length || state.publicSummaryCache?.groups?.length || admGroupCount || 0;

  if (state.token && !isShohibul && !state.reportCache && !state._reportsFetching) {
    state._reportsFetching = true;
    ensureReports()
      .then(() => {
        state._reportCacheTs = Date.now();
        renderHero();
      })
      .catch(() => {})
      .finally(() => { state._reportsFetching = false; });
  }

  let rightPanel = "";

  if (state.user && !isShohibul && s) {
    rightPanel = `
      <div class="hero-panel">
        <div class="hero-panel-label">Ringkasan Admin</div>
        <div class="hero-panel-amount">${fmtRp(s.total_verified_savings)}</div>
        <div class="hero-panel-grid">
          <div>
            <div class="hero-stat-label">Pengajuan Pending</div>
            <div class="hero-stat-val">${s.pending_count} (${fmtRp(s.total_pending)})</div>
          </div>
          <div>
            <div class="hero-stat-label">Kas Bersih Sapi</div>
            <div class="hero-stat-val">${fmtRp(s.net_cattle_cash)}</div>
          </div>
        </div>
      </div>
    `;
  }

  const todayDates = getTodayDatesWib();
  const cdInit = computeIdulAdhaCountdown();
  const pad2 = (n) => String(n).padStart(2, "0");
  const heroCountdownHtml = `
    <div id="idulAdhaCountdownCard" class="hero-countdown-card">
      <div class="hero-cd-dates">
        <span id="heroClockWib" class="hero-cd-kicker hero-cd-clock-inline" aria-live="off">${esc(new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()).replace(/\./g, ":") + " WIB")}</span>
        <div class="hero-cd-masehi">${esc(todayDates.masehi)}</div>
        <div class="hero-cd-hijri">${esc(todayDates.hijri)}</div>
      </div>
      <div class="hero-cd-target">
        <div class="hero-cd-kicker">Menuju Idul Adha 1448 H / 2027 M</div>
        <div id="cdBoxes" class="cd-boxes hero-cd-boxes">
          ${cdInit.done
            ? `<div class="cd-done">Taqabbalallahu minna wa minkum — Selamat Hari Raya Idul Adha 1448 H</div>`
            : `
              <div class="cd-box"><span id="cdDays" class="cd-num">${cdInit.days}</span><span class="cd-lbl">Hari</span></div>
              <div class="cd-box"><span id="cdHours" class="cd-num">${pad2(cdInit.hours)}</span><span class="cd-lbl">Jam</span></div>
              <div class="cd-box"><span id="cdMins" class="cd-num">${pad2(cdInit.minutes)}</span><span class="cd-lbl">Menit</span></div>
              <div class="cd-box"><span id="cdSecs" class="cd-num">${pad2(cdInit.seconds)}</span><span class="cd-lbl">Detik</span></div>
            `}
        </div>
        <div class="hero-cd-note">Perkiraan Kemenag RI: 17 Mei 2027 · KHGT Muhammadiyah: 16 Mei 2027.</div>
      </div>
    </div>
  `;

  el("heroContent").innerHTML = `
    <div class="hero-left-col">
      <p class="hero-greeting">${state.user ? `Assalamu'alaikum, ${esc(state.user.full_name)}, Ahlan wa Sahlan di layanan` : "Assalamu'alaikum, Ahlan wa Sahlan di layanan"}</p>
      <h1 class="hero-title">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).hero_title)}</h1>
      <div class="hero-intro-text" style="max-width:600px;margin:10px 0 14px;font-size:13.5px;line-height:1.65;color:var(--emerald-950,#123c31);">
        <p style="margin:0 0 8px;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).hero_p1)}</p>
        <p style="margin:0;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).hero_p2)}</p>
      </div>
      ${rightPanel ? `<div class="hero-saldo-slot">${rightPanel}</div>` : ""}

    </div>
    <div class="hero-right-col">
      ${heroCountdownHtml}
    </div>
  `;
  if (typeof startIdulAdhaCountdown === "function") startIdulAdhaCountdown();
}

async function ensurePublicSummary() {
  if (state.reportCache) {
    const groups = getGroupsFromReport(state.reportCache);
    return {
      summary: state.reportCache.summary,
      groups,
      realizations: state.reportCache.realizations || [],
      participants: state.reportCache.participants || []
    };
  }
  const res = await apiPost("public.summary");
  if (res.site_settings) applySiteSettings(res.site_settings);
  const groups = normalizeGroupList(res.groups);
  state.publicSummaryCache = { summary: res.summary, groups, realizations: res.realizations || [], participants: [], site_settings: res.site_settings || {}, broadcasts: res.broadcasts || [] };
  renderHero();
  renderNotifBell();
  return state.publicSummaryCache;
}

async function ensureReports() {
  if (!state.token) return null;
  const res = await apiPost("reports.summary");
  state.reportCache = res;
  renderHero();
  return res;
}

async function renderActiveView() {
  try {
    if (state.activeView === "beranda") await renderBeranda();
    if (state.activeView === "daftar-program") await renderDaftarProgram();
    if (state.activeView === "tabungan-anda") await renderTabunganAnda();
    if (state.activeView === "pembayaran-setoran") await renderPembayaranSetoran();
    if (state.activeView === "laporan") await renderLaporan();
    if (state.activeView === "admin") await renderAdmin();
  } catch (err) {
    const idMap = {
      beranda: "viewBeranda",
      "daftar-program": "viewDaftarProgram",
      "tabungan-anda": "viewTabunganAnda",
      "pembayaran-setoran": "viewPembayaranSetoran",
      laporan: "viewLaporan",
      admin: "viewAdmin"
    };
    el(idMap[state.activeView]).innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
  }
}

/* ---------- Kalender Hijriyah/Masehi & Hitung Mundur Idul Adha 1448 H ---------- */
const IDUL_ADHA_1448_ISO = "2027-05-17T00:00:00+07:00";
let countdownTimerId = null;

const HIJRI_MONTHS_ID = [
  "Muharram", "Safar", "Rabiul Awal", "Rabiul Akhir",
  "Jumadil Awal", "Jumadil Akhir", "Rajab", "Sya'ban",
  "Ramadhan", "Syawal", "Dzulqa'dah", "Dzulhijjah"
];

function formatHijriSafeId(dateObj) {
  const calendars = ["en-u-ca-islamic-umalqura", "en-u-ca-islamic"];
  for (const loc of calendars) {
    try {
      const parts = new Intl.DateTimeFormat(loc, {
        day: "numeric",
        month: "numeric",
        year: "numeric",
        timeZone: "Asia/Jakarta"
      }).formatToParts(dateObj);
      const day = Number(parts.find((x) => x.type === "day")?.value || 0);
      const month = Number(parts.find((x) => x.type === "month")?.value || 0);
      const year = Number(parts.find((x) => x.type === "year")?.value || 0);
      if (day >= 1 && month >= 1 && month <= 12 && year > 1400) {
        return `${day} ${HIJRI_MONTHS_ID[month - 1]} ${year} H`;
      }
    } catch (_) {}
  }
  return "1448 H";
}

function getTodayDatesWib() {
  const now = new Date();
  const masehi = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta"
  }).format(now);
  const hijri = formatHijriSafeId(now);
  return { masehi: String(masehi).replace(/^Minggu\b/, "Ahad"), hijri };
}

function computeIdulAdhaCountdown() {
  const target = new Date(IDUL_ADHA_1448_ISO).getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { done: false, days, hours, minutes, seconds };
}

function startIdulAdhaCountdown() {
  if (countdownTimerId) {
    clearInterval(countdownTimerId);
    countdownTimerId = null;
  }
  const update = () => {
    const wrap = el("idulAdhaCountdownCard");
    if (!wrap || state.activeView !== "beranda") {
      if (countdownTimerId) { clearInterval(countdownTimerId); countdownTimerId = null; }
      return;
    }
    const clockEl = el("heroClockWib");
    if (clockEl) {
      clockEl.textContent = new Intl.DateTimeFormat("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()).replace(/\./g, ":") + " WIB";
    }
    const cd = computeIdulAdhaCountdown();
    if (cd.done) {
      const box = el("cdBoxes");
      if (box) box.innerHTML = `<div class="cd-done">Taqabbalallahu minna wa minkum — Selamat Hari Raya Idul Adha 1448 H</div>`;
      if (countdownTimerId) { clearInterval(countdownTimerId); countdownTimerId = null; }
      return;
    }
    const pad2 = (n) => String(n).padStart(2, "0");
    if (el("cdDays")) el("cdDays").textContent = String(cd.days);
    if (el("cdHours")) el("cdHours").textContent = pad2(cd.hours);
    if (el("cdMins")) el("cdMins").textContent = pad2(cd.minutes);
    if (el("cdSecs")) el("cdSecs").textContent = pad2(cd.seconds);
  };
  update();
  countdownTimerId = setInterval(update, 1000);
}

async function renderBeranda() {
  let pubErr = "";
  let pub = state.publicSummaryCache;
  if (state.token && !state.reportCache) {
    if (!state._reportsFetching) {
      state._reportsFetching = true;
      ensureReports()
        .then(() => {
          renderHero();
          if (state.activeView === "beranda") renderBeranda();
        })
        .catch(() => {})
        .finally(() => { state._reportsFetching = false; });
    }
  } else if (!state.token && !pub) {
    if (!state._pubFetching) {
      state._pubFetching = true;
      ensurePublicSummary()
        .then(() => {
          renderHero();
          if (state.activeView === "beranda") renderBeranda();
        })
        .catch(() => {})
        .finally(() => { state._pubFetching = false; });
    }
  }
  const s = state.reportCache?.summary || pub?.summary;
  const groups = state.reportCache ? getGroupsFromReport(state.reportCache) : (pub?.groups || []);
  const openGroups = groups.filter((g) => !g.isFull);

  const pkgCards = CONFIG.PACKAGES.map((p) => {
    const isKambing = p.type.includes("Kambing");
    return `
    <div class="card card-interactive pkg-card" style="margin-bottom:0;">
      <div class="pkg-card-inner">
        <div class="pkg-card-copy">
          <span class="pkg-badge ${isKambing ? "pkg-badge-gold" : ""}">${esc(p.type)}</span>
          <h3 class="card-title">${esc(p.name)}</h3>
          <div class="pkg-price">${fmtRp(p.price)} <span class="row-sub" style="font-weight:600;">${esc(p.unitLabel)}</span></div>
          <p class="card-desc">${esc(p.desc)}</p>
        </div>
        ${p.image ? `<div class="pkg-mockup-wrap${isKambing ? " pkg-mockup-gold" : ""}"><img src="${esc(p.image)}" alt="${esc(p.alt || p.name)}" class="pkg-mockup-img" loading="lazy" onerror="this.closest('.pkg-mockup-wrap').style.display='none'" /></div>` : ""}
      </div>
    </div>
  `;
  }).join("");

  el("viewBeranda").innerHTML = `
    <div class="card" style="margin-bottom:26px;">
      <h3 class="card-title">Apa Saja yang Termasuk dalam Harga Paket Qurban?</h3>
      <p class="card-desc">Harga paket qurban yang ditetapkan sudah mencakup kebutuhan penyelenggaraan qurban secara menyeluruh:</p>
      <div class="grid-4">
        <div class="include-item">
          <div class="include-num">1</div>
          <div class="include-title">Pengadaan & Perawatan Hewan</div>
          <p class="include-desc">Termasuk pemeliharaan dan kebutuhan perawatan hewan hingga pelaksanaan qurban.</p>
        </div>
        <div class="include-item">
          <div class="include-num">2</div>
          <div class="include-title">Operasional Penyembelihan</div>
          <p class="include-desc">Termasuk kebutuhan pelaksanaan proses penyembelihan hewan qurban.</p>
        </div>
        <div class="include-item">
          <div class="include-num">3</div>
          <div class="include-title">Pengemasan Daging Qurban</div>
          <p class="include-desc">Termasuk proses penyiapan dan pengemasan daging qurban.</p>
        </div>
        <div class="include-item">
          <div class="include-num">4</div>
          <div class="include-title">Pendistribusian Daging</div>
          <p class="include-desc">Termasuk kebutuhan penyaluran daging kepada penerima manfaat.</p>
        </div>
      </div>
    </div>

    <div class="section-head">
      <div>
        <h2 class="section-title">Pilihan Paket Tabungan Qurban</h2>
        <p class="section-sub">Pilihan paket tabungan qurban kolektif 1/7 sapi dan qurban kambing untuk 1448 H / 2027 M.</p>
      </div>
    </div>
    <div class="grid-2" style="margin-bottom:26px;">${pkgCards}</div>

    <div class="card beranda-closing-card" style="margin-top:26px;">
      <h3 class="card-title" style="margin-bottom:8px;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).closing_title)}</h3>
      <p style="margin:0 0 10px;font-size:14px;line-height:1.6;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).closing_body)}</p>
      <p class="beranda-tagline" style="margin:0 0 16px;font-size:14.5px;font-weight:700;">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).closing_tagline)}</p>
      <div class="actions-inline">
        ${state.user
          ? (state.user.role !== "shohibul"
              ? `<button class="btn btn-gold" type="button" onclick="showView('admin')">Buka Panel Pengelola</button>`
              : `<button class="btn btn-gold" type="button" onclick="showView('tabungan-anda')">Lihat Tabungan Anda</button>`)
          : `<button class="btn btn-gold" type="button" onclick="goToRegisterForm()">Mulai Menabung Sekarang</button>`
        }
      </div>
      <div class="beranda-closing-note" style="margin-top:12px;font-size:12px;"><em>Majelis Ta’lim dan Dzikir Al Jabbar — Bersama mewujudkan qurban yang tertib, amanah, dan bermanfaat bagi sesama.</em></div>
    </div>
  `;
  startIdulAdhaCountdown();
}

async function renderDaftarProgram() {
  let groups = [];
  let pubErr = "";
  if (state.token) {
    const data = state.reportCache || await ensureReports();
    groups = getGroupsFromReport(data);
  } else {
    try {
      const pub = state.publicSummaryCache || await ensurePublicSummary();
      groups = pub.groups || [];
    } catch (err) {
      pubErr = err.message;
    }
  }
  const openGroups = groups.filter((g) => !g.isFull);

  const pkgHtml = CONFIG.PACKAGES.map((p) => {
    const isKambing = p.type.includes("Kambing");
    return `
    <div class="card card-interactive pkg-card" style="margin-bottom:0;">
      <div class="pkg-card-inner">
        <div class="pkg-card-copy">
          <span class="pkg-badge ${isKambing ? "pkg-badge-gold" : ""}">${esc(p.type)}</span>
          <h3 class="card-title">${esc(p.name)}</h3>
          <div class="pkg-price">${fmtRp(p.price)} <span class="row-sub" style="font-weight:600;">${esc(p.unitLabel)}</span></div>
          <p class="card-desc">${esc(p.desc)}</p>
          <button class="btn btn-primary btn-sm" type="button" onclick="goToRegisterForm()">Daftar Paket Ini</button>
        </div>
        ${p.image ? `<div class="pkg-mockup-wrap${isKambing ? " pkg-mockup-gold" : ""}"><img src="${esc(p.image)}" alt="${esc(p.alt || p.name)}" class="pkg-mockup-img" loading="lazy" onerror="this.closest('.pkg-mockup-wrap').style.display='none'" /></div>` : ""}
      </div>
    </div>
  `;
  }).join("");

  el("viewDaftarProgram").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">${state.user && state.user.role === "shohibul" && !isNewNwShohibul() ? "Tambah Paket Qurban" : "Daftar Tabungan Qurban"}</h2>
        <p class="section-sub">${state.user && state.user.role === "shohibul" && !isNewNwShohibul() ? "Tambahkan porsi sapi kolektif atau kambing qurban langsung ke target database Shohibul Anda." : "Tabungan qurban kolektif 1/7 sapi & kambing Rp 4.000.000 / jamaah, status kelompok, dan pendaftaran calon Shohibul."}</p>
      </div>
    </div>

    <div class="grid-2" style="margin-bottom:24px;">${pkgHtml}</div>

    <div class="card">
      <div class="section-head" style="margin-bottom:12px;">
        <div>
          <h3 class="card-title" style="margin:0;">Kelompok Qurban Kolektif Sapi ${groups.length ? "(" + groups.length + " Kelompok)" : ""}</h3>
          <p class="section-sub">${openGroups.length ? "Tersedia slot pada " + openGroups.map((g) => g.title).join(", ") + " — arahkan jamaah untuk segera mendaftar." : "Status penuh/tersedia dihitung otomatis dari database."}</p>
        </div>
        ${openGroups.length ? `<button class="btn btn-gold btn-sm" type="button" onclick="goToRegisterForm()">Daftar Slot Tersedia</button>` : ""}
      </div>
      <div class="grid-3">${renderGroupsGridHtml(groups, true, pubErr)}</div>
    </div>

    <div class="card" id="formulirPendaftaranCard">
      ${state.user && state.user.role === "shohibul" ? `
      <h3 class="card-title">${isNewNwShohibul() ? "Pilih Paket Tabungan Qurban Anda" : "Tambah Paket Qurban"}</h3>
      <p class="card-desc">${isNewNwShohibul() ? `Akun Anda (<strong>${esc(state.user.full_name)}</strong>) sudah aktif. Pilih paket qurban dan rencana setoran Anda di bawah ini — sistem akan memverifikasi dan mengaktifkan dashboard tabungan Anda secara otomatis.` : `Akun Anda (<strong>${esc(state.user.full_name)}</strong>) sudah aktif. Pilih tambahan porsi sapi atau kambing di bawah ini — target baru langsung terekap otomatis di database Shohibul.`}</p>` : `
      <h3 class="card-title">Formulir Pendaftaran Qurban Kolektif</h3>
      <p class="card-desc">Aturan: <strong>1 akun 1 nama</strong>. Pendaftaran baru menunggu persetujuan Admin sebelum dapat masuk dan menyetor.</p>`}
      <form id="inlineRegisterForm" style="max-width:540px;">
        <div style="position:absolute;left:-9999px;opacity:0;height:0;overflow:hidden;" aria-hidden="true"><label for="inRegWebsite">Jangan diisi</label><input id="inRegWebsite" name="website" type="text" tabindex="-1" autocomplete="off" /></div>
        <div class="grid-2" style="gap:12px;">
          <div class="field">
            <label for="inRegPackage">Pilihan Paket Qurban</label>
            <select id="inRegPackage" required>
              <option value="sapi">Bagian Sapi Kolektif (Rp 4.000.000 / 1/7 bagian)</option>
              <option value="kambing">Qurban Kambing (Rp 4.000.000 / ekor)</option>
            </select>
          </div>
          <div class="field">
            <label id="inRegQtyLabel" for="inRegQty">Jumlah Bagian Sapi</label>
            <select id="inRegQty" required>
              <option value="1">1/7 Bagian Sapi</option>
              <option value="2">2/7 Bagian Sapi</option>
              <option value="3">3/7 Bagian Sapi</option>
              <option value="4">4/7 Bagian Sapi</option>
              <option value="5">5/7 Bagian Sapi</option>
              <option value="6">6/7 Bagian Sapi</option>
              <option value="7">7/7 Bagian (1 Ekor Sapi)</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label for="inRegMonths">Rencana Lama Menabung (Bulan)</label>
          <select id="inRegMonths">
            ${(() => {
              const cdNow = computeIdulAdhaCountdown();
              const maxM = cdNow.done ? 1 : Math.max(1, Math.min(12, Math.floor(cdNow.days / 30)));
              return Array.from({ length: 12 }, (_, idx) => {
                const m = idx + 1;
                const locked = m > maxM;
                const sel = m === maxM ? " selected" : "";
                return `<option value="${m}"${locked ? " disabled" : ""}${sel}>${m} Bulan${locked ? " (terkunci — melewati Hari H)" : ""}</option>`;
              }).join("");
            })()}
          </select>
          <div class="row-sub" style="margin-top:4px;font-size:12px;">
            ${(() => {
              const cdNow = computeIdulAdhaCountdown();
              if (cdNow.done) return "Hari Raya Idul Adha 1448 H telah tiba.";
              const maxM = Math.max(1, Math.min(12, Math.floor(cdNow.days / 30)));
              return `Sisa waktu menuju Idul Adha 1448 H: <strong>${cdNow.days} hari</strong> (maksimal <strong>${maxM} bulan</strong>).`;
            })()}
          </div>
        </div>

        ${!state.user ? `
        <div class="grid-2" style="margin-top:4px;">
          <div class="field">
            <label for="inRegFullName">Nama Lengkap</label>
            <input id="inRegFullName" required minlength="3" placeholder="contoh: H. Ahmad Fauzi" />
          </div>
          <div class="field">
            <label for="inRegPhone">No. WhatsApp</label>
            <input id="inRegPhone" type="tel" required placeholder="contoh: 081234567890" />
          </div>
        </div>
        <div class="field">
          <label for="inRegAddress">Alamat Lengkap</label>
          <input id="inRegAddress" required placeholder="contoh: RT 05 RW 07 Pondok Kacang Timur, Pondok Aren" />
        </div>
        <div class="grid-2">
          <div class="field">
            <label for="inRegEmail">Email (untuk verifikasi akun)</label>
            <input id="inRegEmail" type="email" required placeholder="contoh: nama@email.com" />
          </div>
          <div class="field">
            <label for="inRegPassword">Password Akun (min. 6 karakter)</label>
            <input id="inRegPassword" type="password" required minlength="6" autocomplete="new-password" placeholder="Buat password login Anda" />
          </div>
        </div>
        <input id="inRegWebsite" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px;opacity:0;" aria-hidden="true" />
        ` : ""}

        <div class="calc-box">
          <div class="calc-title">Kalkulator Setoran Tabungan Qurban</div>
          <div class="calc-row">
            <span>Paket dipilih</span>
            <strong id="calcPkgText">1/7 Bagian Sapi × Rp 4.000.000</strong>
          </div>
          <div class="calc-row calc-row-total">
            <span>Total Target Qurban</span>
            <strong id="calcTotalText">Rp 4.000.000</strong>
          </div>
          <div class="calc-grid">
            <div class="calc-mini">
              <span>Estimasi / Bulan</span>
              <strong id="calcMonthlyText">Rp 666.667</strong>
            </div>
            <div class="calc-mini">
              <span>Estimasi / Minggu</span>
              <strong id="calcWeeklyText">Rp 166.667</strong>
            </div>
          </div>
        </div>

        <button class="btn btn-gold" type="submit">Kirim Pendaftaran Shohibul</button>
      </form>
      <div id="inlineRegMsg" class="hidden" style="margin-top:12px;"></div>
    </div>
  `;

  const UNIT_PRICE = 4000000;
  const populateQtyOptions = (pkg) => {
    const qtyEl = el("inRegQty");
    const lblEl = el("inRegQtyLabel");
    if (!qtyEl || !lblEl) return;
    const prev = Number(qtyEl.value || 1);
    if (pkg === "kambing") {
      lblEl.textContent = "Jumlah Ekor Kambing";
      qtyEl.innerHTML = Array.from({ length: 10 }, (_, i) => {
        const n = i + 1;
        return `<option value="${n}">${n} Ekor Kambing</option>`;
      }).join("");
      qtyEl.value = String(Math.min(prev, 10));
    } else {
      lblEl.textContent = "Jumlah Bagian Sapi";
      qtyEl.innerHTML = Array.from({ length: 7 }, (_, i) => {
        const n = i + 1;
        return `<option value="${n}">${n === 7 ? "7/7 Bagian (1 Ekor Sapi)" : n + "/7 Bagian Sapi"}</option>`;
      }).join("");
      qtyEl.value = String(Math.min(prev, 7));
    }
  };

  const updateCalc = () => {
    const pkg = el("inRegPackage")?.value || "sapi";
    const qty = Math.max(1, Number(el("inRegQty")?.value || 1));
    const cdNow = computeIdulAdhaCountdown();
    const maxM = cdNow.done ? 1 : Math.max(1, Math.min(12, Math.floor(cdNow.days / 30)));
    const months = Math.min(maxM, Math.max(1, Number(el("inRegMonths")?.value || maxM)));
    const total = qty * UNIT_PRICE;
    const monthly = Math.ceil(total / months);
    const weekly = Math.ceil(total / (months * 4));
    const pkgLabel = pkg === "kambing"
      ? `${qty} Ekor Kambing × ${fmtRp(UNIT_PRICE)}`
      : `${qty}/7 Bagian Sapi × ${fmtRp(UNIT_PRICE)}`;
    if (el("calcPkgText")) el("calcPkgText").textContent = pkgLabel;
    if (el("calcTotalText")) el("calcTotalText").textContent = fmtRp(total);
    if (el("calcMonthlyText")) el("calcMonthlyText").textContent = fmtRp(monthly);
    if (el("calcWeeklyText")) el("calcWeeklyText").textContent = fmtRp(weekly);
  };

  el("inRegPackage")?.addEventListener("change", (e) => {
    populateQtyOptions(e.target.value);
    updateCalc();
  });
  el("inRegQty")?.addEventListener("change", updateCalc);
  el("inRegMonths")?.addEventListener("change", updateCalc);
  updateCalc();

  if (state.user && state.user.role === "shohibul") {
    const subBtn = el("inlineRegisterForm")?.querySelector('button[type="submit"]');
    if (subBtn) subBtn.textContent = isNewNwShohibul(state.user) ? "Konfirmasi & Aktifkan Paket" : "+ Tambah Paket ke Database Shohibul";
  }

  el("inlineRegisterForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const box = el("inlineRegMsg");
    box.classList.add("hidden");
    const pkg = el("inRegPackage").value;
    const qty = Math.max(1, Number(el("inRegQty").value || 1));
    const targetAmount = qty * UNIT_PRICE;
    try {
      if (state.user && state.user.role === "shohibul") {
        const isAddPkg = !isNewNwShohibul(state.user);
        const selRes = await apiPost("program.select", {
          program_id: pkg === "kambing" ? "PRG-KAMBING-2027" : "PRG-LIMOSIN-2027",
          qty,
          mode: isAddPkg ? "add" : "set"
        });
        state.user = { ...(state.user || {}), ...(selRes.user || {}) };
        state.balance = selRes.balance || state.balance;
        state.myDepositsCache = null;
        state.adminDataCache = null;
        state._mineCacheTs = 0;
        syncNavState();
        renderHero();
        box.className = "alert alert-info";
        box.textContent = `${isAddPkg ? "Paket qurban berhasil ditambahkan ke database Shohibul." : selRes.message} Target terbaru: ${fmtRp(selRes.balance?.target_amount || targetAmount)}`;
        box.classList.remove("hidden");
        setTimeout(() => showView("tabungan-anda"), 800);
        return;
      }
      const subBtn = el("inlineRegisterForm")?.querySelector('button[type="submit"]');
      if (subBtn) { subBtn.disabled = true; subBtn.textContent = "Mendaftarkan akun..."; }
      try {
        const regRes = await apiPost("auth.register", {
          full_name: el("inRegFullName").value.trim(),
          phone: el("inRegPhone").value.trim(),
          address: el("inRegAddress").value.trim(),
          email: el("inRegEmail").value.trim(),
          password: el("inRegPassword").value,
          website: el("inRegWebsite")?.value || "",
          program_id: pkg === "kambing" ? "PRG-KAMBING-2027" : "PRG-LIMOSIN-2027",
          target_amount: targetAmount
        });
        box.className = "alert alert-info";
        box.innerHTML = `${esc(regRes.message)}<br /><strong>Kode Shohibul:</strong> ${esc(regRes.shohibul_code || "-")} · <strong>Username:</strong> <code>${esc(regRes.username || "-")}</code> (gunakan password yang baru Anda buat setelah Admin menyetujui akun).`;
        box.classList.remove("hidden");
        e.target.reset();
        updateCalc();
      } finally {
        if (subBtn) { subBtn.disabled = false; subBtn.textContent = "Kirim Pendaftaran Shohibul"; }
      }
    } catch (err) {
      box.className = "alert alert-err";
      box.textContent = err.message;
      box.classList.remove("hidden");
    }
  });
}

function getShohibulPackages(obj) {
  if (obj && Array.isArray(obj.packages)) return obj.packages;
  if (obj && typeof obj.packages_json === "string" && obj.packages_json.trim()) {
    try {
      const parsed = JSON.parse(obj.packages_json);
      if (Array.isArray(parsed)) return parsed;
    } catch (_) {}
  }
  const target = Number((obj && obj.target_amount) || 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL;
  const pid = String((obj && obj.program_id) || "PRG-LIMOSIN-2027").toUpperCase();
  const isKambing = pid.includes("KAMBING") || String((obj && obj.group_label) || "").toLowerCase().includes("kambing");
  const qty = Math.max(1, Math.round(target / 4000000));
  return [{
    pkg_id: "PKG-1",
    program_id: pid,
    qty,
    amount: target,
    label: isKambing ? `${qty} Ekor Kambing` : `${qty}/7 Sapi Kolektif`,
    group_label: String((obj && obj.group_label) || "").trim()
  }];
}

function computePackageSlice(packages, activeIdx, verifiedTotal) {
  const pkgs = Array.isArray(packages) && packages.length ? packages : getShohibulPackages({});
  const totalTarget = pkgs.reduce((s, p) => s + Number(p.amount || 0), 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL;
  const totalVerified = Math.max(0, Number(verifiedTotal || 0));
  if (activeIdx === "all" || pkgs.length < 2) {
    const rem = Math.max(totalTarget - totalVerified, 0);
    const pct = totalTarget > 0 ? Math.min(Math.round((totalVerified / totalTarget) * 1000) / 10, 100) : 0;
    return { label: "Semua Paket", target: totalTarget, verified: totalVerified, remaining: rem, pct, remPct: Math.max(Math.round((100 - pct) * 10) / 10, 0) };
  }
  let pool = totalVerified;
  const idx = Math.max(0, Math.min(pkgs.length - 1, Number(activeIdx)));
  let slice = null;
  pkgs.forEach((p, i) => {
    const amt = Number(p.amount || 0) || 4000000;
    const alloc = Math.min(pool, amt);
    pool = Math.max(pool - alloc, 0);
    if (i === idx) {
      const rem = Math.max(amt - alloc, 0);
      const pct = amt > 0 ? Math.min(Math.round((alloc / amt) * 1000) / 10, 100) : 0;
      slice = { label: `Paket ${i + 1}: ${p.label || (p.qty + " Bagian")}`, target: amt, verified: alloc, remaining: rem, pct, remPct: Math.max(Math.round((100 - pct) * 10) / 10, 0) };
    }
  });
  return slice;
}

function buildPackageTabsHtml(packages, activeIdx, onclickFn) {
  if (!Array.isArray(packages) || packages.length < 2) return "";
  const tabBtn = (val, text, isActive) =>
    `<button type="button" class="btn btn-sm ${isActive ? "btn-primary" : "btn-outline"}" style="width:auto;" onclick="${onclickFn}('${val}')">${esc(text)}</button>`;
  return `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
      ${tabBtn("all", `Semua Paket (${packages.length})`, activeIdx === "all")}
      ${packages.map((p, i) => tabBtn(i, `Paket ${i + 1}: ${p.label || "Qurban"}`, String(activeIdx) === String(i))).join("")}
    </div>
  `;
}

window.setMyPackageTab = (val) => {
  state.activePkgIdx = val === "all" ? "all" : Number(val);
  renderTabunganAnda();
};

function getActiveShohibulId() {
  if (!state.user || state.user.role !== "shohibul") return "";
  return state.activeShohibulId || state.user.shohibul_id || "";
}

async function renderTabunganAnda() {
  if (!state.user) {
    el("viewTabunganAnda").innerHTML = `
      <div class="card">
        <h2 class="card-title">Tabungan Qurban Anda</h2>
        <p class="card-desc">Silakan masuk menggunakan <strong>Nama Lengkap / Nama Shohibul</strong> dan <strong>Nomor WhatsApp</strong> untuk melihat saldo, riwayat setoran, dan mengunduh kwitansi.</p>
        <button class="btn btn-primary btn-sm" type="button" onclick="openAuthModal('shohibul')">Masuk Sekarang</button>
      </div>
    `;
    return;
  }

  const nowTs = Date.now();
  const hasCache = Boolean(state.myDepositsCache);
  if (!hasCache) {
    el("viewTabunganAnda").innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">Memuat data tabungan Anda...</p></div>`;
  }
  const fetchFreshMine = () => {
    if (state._mineFetching) return;
    state._mineFetching = true;
    const _activeSid = getActiveShohibulId();
    apiPost("deposits.mine", _activeSid ? { shohibul_id: _activeSid } : {})
      .then((fresh) => {
        state.myDepositsCache = fresh;
        state._mineCacheTs = Date.now();
        state.balance = fresh.balance;
        renderHero();
        if (state.activeView === "tabungan-anda" && !hasCache) {
          renderTabunganAnda(true);
        }
      })
      .catch(() => {})
      .finally(() => { state._mineFetching = false; });
  };
  let data = state.myDepositsCache;
  if (!data) {
    try {
      data = await apiPost("deposits.mine", getActiveShohibulId() ? { shohibul_id: getActiveShohibulId() } : {});
      state.myDepositsCache = data;
      state._mineCacheTs = Date.now();
    } catch (err) {
      el("viewTabunganAnda").innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
      return;
    }
  } else if (nowTs - (state._mineCacheTs || 0) > 30000) {
    fetchFreshMine();
  }
  state.balance = data.balance;
  renderHero();
  const bal = data.balance;
  const myPackages = getShohibulPackages(bal);
  const activePkgIdx = state.activePkgIdx !== undefined ? state.activePkgIdx : "all";
  const slice = computePackageSlice(myPackages, activePkgIdx, bal.verified_balance);
  const effTarget = slice.target;
  const effVerified = slice.verified;
  const effRemaining = slice.remaining;
  const pctPaid = slice.pct;
  const pctRem = slice.remPct;
  const pkgTabsHtml = buildPackageTabsHtml(myPackages, activePkgIdx, "setMyPackageTab");
  const isShohibul = state.user.role === "shohibul";

  const isNewShohibul = isNewNwShohibul(state.user, data.deposits);
  const emptySavingsBanner = isNewShohibul ? `
    <div class="card" style="background:linear-gradient(135deg,#f7f3e8 0%,#eef5f1 100%);border:1px solid #d5c599;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
      <div>
        <h3 class="card-title" style="margin:0 0 4px;color:#123c31;">Anda belum memiliki tabungan qurban</h3>
        <p class="card-desc" style="margin:0;">Silakan pilih paket tabungan qurban Anda terlebih dahulu untuk memulai setoran bersama Majelis Ta'lim Al Jabbar.</p>
      </div>
      <button class="btn btn-primary btn-sm" type="button" onclick="showView('daftar-program')">Pilih Paket Tabungan Qurban</button>
    </div>
  ` : "";

  const isKambingPkg = (p) => String((p && p.program_id) || "").toUpperCase().includes("KAMBING") || String((p && p.label) || "").toLowerCase().includes("kambing");
  const buildAnimalMockupHtml = (pkgs) => {
    const list = Array.isArray(pkgs) ? pkgs : [];
    if (!list.length) return "";
    const hasKambing = list.some(isKambingPkg);
    const hasSapi = list.some((p) => !isKambingPkg(p));
    if (hasSapi && hasKambing) {
      return `
        <div class="pkg-mockup-wrap" style="display:flex;align-items:flex-end;justify-content:flex-end;">
          <img src="assets/sapi.png" alt="Mockup qurban sapi" class="pkg-mockup-img" loading="lazy" decoding="async" style="width:55%;height:100%;" />
          <img src="assets/kambing.png" alt="Mockup qurban kambing" class="pkg-mockup-img" loading="lazy" decoding="async" style="width:45%;height:88%;margin-left:-12%;" />
        </div>`;
    }
    if (hasKambing) {
      return `<div class="pkg-mockup-wrap pkg-mockup-gold"><img src="assets/kambing.png" alt="Mockup qurban kambing" class="pkg-mockup-img" loading="lazy" decoding="async" /></div>`;
    }
    return `<div class="pkg-mockup-wrap"><img src="assets/sapi.png" alt="Mockup qurban sapi" class="pkg-mockup-img" loading="lazy" decoding="async" /></div>`;
  };
  const buildProfileCardHtml = (info, pkgs, isLunas, isLoaded, groupLabel) => {
    const list = Array.isArray(pkgs) ? pkgs : [];
    const gl = groupLabel !== undefined ? groupLabel : (info && info.group_label);
    return `
      <div class="card card-interactive pkg-card" style="margin:0;min-height:0;height:100%;">
        <div class="pkg-card-inner">
          <div class="pkg-card-copy">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="pkg-badge ${isLunas && isLoaded ? "" : "pkg-badge-gold"}">${isLoaded ? (isLunas ? "Lunas" : "Berjalan") : "Memuat..."}</span>
              <span class="row-sub" style="font-weight:700;">${esc((info && info.shohibul_code) || "-")}${gl ? " · " + esc(gl) : ""}</span>
            </div>
            <h3 class="card-title" style="margin:0 0 4px;font-size:17px;">${esc((info && info.full_name) || "-")}</h3>
            ${(info && info.qurban_name) ? `<div class="row-sub" style="margin:0 0 6px;font-weight:600;color:var(--emerald-800);">Atas nama: ${esc(info.qurban_name)}</div>` : ""}
            <div style="display:flex;gap:5px;flex-wrap:wrap;">
              ${list.map((p, pi) => {
                const isK = isKambingPkg(p);
                return `<span class="badge ${isK ? "b-pending" : "b-verified"}">P${pi + 1}: ${esc(p.label || (isK ? "Kambing" : "Sapi"))}</span>`;
              }).join("")}
            </div>
          </div>
          ${buildAnimalMockupHtml(list)}
        </div>
      </div>`;
  };

  const managedList = (state.user && Array.isArray(state.user.managed_shohibuls)) ? state.user.managed_shohibuls : [];
  let multiRowsHtml = "";
  if (managedList.length >= 2) {
    if (!state._managedBalancesMap) state._managedBalancesMap = {};
    const missing = managedList.filter((m) => !state._managedBalancesMap[m.shohibul_id]);
    if (missing.length > 0 && !state._managedBalFetching) {
      state._managedBalFetching = true;
      Promise.all(missing.map((m) =>
        apiPost("deposits.mine", { shohibul_id: m.shohibul_id })
          .then((r) => { if (r && r.balance) state._managedBalancesMap[m.shohibul_id] = r.balance; })
          .catch(() => {})
      )).finally(() => {
        state._managedBalFetching = false;
        if (state.activeView === "tabungan-anda") renderTabunganAnda();
      });
    }
    state._managedBalancesMap[getActiveShohibulId()] = bal;
    multiRowsHtml = `
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:18px;">
        ${managedList.map((m) => {
          const mb = state._managedBalancesMap[m.shohibul_id] || null;
          const mTarget = mb ? (Number(mb.target_amount || 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL) : (Number(m.target_amount || 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL);
          const mValid = mb ? Number(mb.verified_balance || 0) : 0;
          const mRem = Math.max(mTarget - mValid, 0);
          const mPct = mTarget > 0 ? Math.min(Math.round((mValid / mTarget) * 1000) / 10, 100) : 0;
          const mRemPct = Math.max(Math.round((100 - mPct) * 10) / 10, 0);
          const mPkgs = mb ? getShohibulPackages(mb) : getShohibulPackages(m);
          return `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;align-items:stretch;">
            ${buildProfileCardHtml(m, mPkgs, mRem === 0, Boolean(mb), m.group_label)}
            <div class="hero-panel" style="margin:0;">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <div class="hero-panel-label" style="margin:0;">Saldo Tervalidasi Anda (${mb ? mPct + "%" : "—"})</div>
                <span style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:#f4ebd0;background:rgba(255,255,255,0.12);border:1px solid rgba(244,235,208,0.35);padding:2px 8px;border-radius:999px;flex-shrink:0;">${esc(m.shohibul_code || "-")}</span>
              </div>
              <div class="hero-panel-amount">${mb ? fmtRp(mValid) : "Memuat..."}</div>
              <div class="progress-track"><div class="progress-fill" style="width:${mb ? mPct : 0}%"></div></div>
              <div class="hero-panel-grid">
                <div>
                  <div class="hero-stat-label">Target Tabungan</div>
                  <div class="hero-stat-val">${fmtRp(mTarget)}</div>
                </div>
                <div>
                  <div class="hero-stat-label">Kekurangan (${mb ? mRemPct + "%" : "—"})</div>
                  <div class="hero-stat-val">${mb ? fmtRp(mRem) : "—"}</div>
                </div>
              </div>
            </div>
          </div>`;
        }).join("")}
      </div>
    `;
  }

  const singleDisplayPkgs = (activePkgIdx !== "all" && myPackages[activePkgIdx]) ? [myPackages[activePkgIdx]] : myPackages;
  const singleGroupLabel = (bal && bal.group_label) || (state.user && state.user.group_label) || "";

  el("viewTabunganAnda").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">Tabungan Qurban Anda</h2>
        <p class="section-sub">Ringkasan saldo tervalidasi, kekurangan dana, dan progres tabungan qurban Anda.</p>
      </div>
    </div>

    ${emptySavingsBanner}
    ${(() => {
      const cfgMsg = state.siteSettings || DEFAULT_SITE_SETTINGS;
      const depsArr = Array.isArray(data.deposits) ? data.deposits.filter((d) => !d.deleted_at) : [];
      const hasPending = depsArr.some((d) => d.status === "pending");
      const verifiedCount = depsArr.filter((d) => d.status === "verified").length;
      if (effTarget > 0 && effRemaining === 0 && effVerified > 0) {
        return `<div class="card" style="background:var(--emerald-50);border:1px solid var(--mint-badge-border);margin-bottom:14px;padding:12px 16px;color:var(--emerald-950);font-size:13.5px;line-height:1.55;">${esc(cfgMsg.msg_lunas)}</div>`;
      }
      if (verifiedCount === 1) {
        return `<div class="card" style="background:var(--sand-soft);border:1px solid var(--sand-border);margin-bottom:14px;padding:12px 16px;color:var(--emerald-950);font-size:13.5px;line-height:1.55;">${esc(cfgMsg.msg_first_deposit)}</div>`;
      }
      if (hasPending) {
        return `<div class="card" style="background:var(--sand-soft);border:1px solid var(--sand-border);margin-bottom:14px;padding:12px 16px;color:var(--emerald-950);font-size:13.5px;line-height:1.55;">${esc(cfgMsg.msg_pending)}</div>`;
      }
      return "";
    })()}
    ${multiRowsHtml ? multiRowsHtml : `
    ${pkgTabsHtml}
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:14px;align-items:stretch;margin-bottom:16px;">
      ${buildProfileCardHtml(state.user, singleDisplayPkgs, effRemaining === 0 && effTarget > 0, true, singleGroupLabel)}
      <div class="hero-panel" style="margin:0;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div class="hero-panel-label" style="margin:0;">${esc(slice.label)} · Tervalidasi (${pctPaid}%)</div>
          <span style="font-size:11px;font-weight:700;letter-spacing:0.06em;color:#f4ebd0;background:rgba(255,255,255,0.12);border:1px solid rgba(244,235,208,0.35);padding:2px 8px;border-radius:999px;flex-shrink:0;">${esc(state.user.shohibul_code || "-")}</span>
        </div>
        <div class="hero-panel-amount">${fmtRp(effVerified)}</div>
        <div class="progress-track"><div class="progress-fill" style="width:${pctPaid}%"></div></div>
        <div class="hero-panel-grid">
          <div>
            <div class="hero-stat-label">Target Tabungan</div>
            <div class="hero-stat-val">${fmtRp(effTarget)}</div>
          </div>
          <div>
            <div class="hero-stat-label">Kekurangan (${pctRem}%)</div>
            <div class="hero-stat-val">${fmtRp(effRemaining)}</div>
          </div>
        </div>
      </div>
    </div>`}

    ${(() => {
      let kv = effVerified, kr = effRemaining, kt = effTarget, kp = pctPaid, kmp = pctRem;
      let labelSuffix = "";
      if (managedList.length >= 2 && state._managedBalancesMap) {
        kt = 0; kv = 0;
        managedList.forEach((m) => {
          const mb = state._managedBalancesMap[m.shohibul_id];
          const mt = mb ? (Number(mb.target_amount || 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL) : (Number(m.target_amount || 0) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL);
          kt += mt;
          if (mb) kv += Number(mb.verified_balance || 0);
        });
        kr = Math.max(kt - kv, 0);
        kp = kt > 0 ? Math.min(Math.round((kv / kt) * 1000) / 10, 100) : 0;
        kmp = Math.max(Math.round((100 - kp) * 10) / 10, 0);
        labelSuffix = ` (${managedList.length} Profil)`;
      }
      return `
      <div class="grid-3" style="margin-bottom:16px;">
        <div class="kpi-box"><div class="kpi-label">Dana Tersetor${labelSuffix}</div><div class="kpi-val">${fmtRp(kv)}</div></div>
        <div class="kpi-box kpi-gold"><div class="kpi-label">Kekurangan Dana${labelSuffix}</div><div class="kpi-val">${fmtRp(kr)}</div></div>
        <div class="kpi-box"><div class="kpi-label">Target Tabungan (${kp}%)</div><div class="kpi-val">${fmtRp(kt)}</div></div>
      </div>
      <div class="chart-card">
        <div class="row-title">Grafik Persentase Tabungan Anda${labelSuffix}</div>
        <div class="chart-bar-track" aria-label="Grafik persentase terkumpul dan kekurangan">
          <div class="chart-seg-emerald" style="width:${kp}%;"></div>
          <div class="chart-seg-slate" style="width:${kmp}%;"></div>
        </div>
        <div class="chart-legend">
          <div class="legend-item"><span class="legend-dot dot-emerald"></span><strong>Terkumpul: ${kp}%</strong> (${fmtRp(kv)})</div>
          <div class="legend-item"><span class="legend-dot dot-slate"></span><strong>Kekurangan: ${kmp}%</strong> (${fmtRp(kr)})</div>
        </div>
      </div>`;
    })()}

    <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
      <div>
        <h3 class="card-title" style="margin:0 0 4px;">Setoran, Riwayat &amp; Kwitansi</h3>
        <p class="card-desc" style="margin:0;">Ajukan pembayaran baru (Transfer Bank, QRIS, Tunai), cek riwayat setoran, dan unduh kwitansi resmi di menu Pembayaran Setoran.</p>
      </div>
      ${isShohibul ? `<button class="btn btn-primary btn-sm" type="button" style="width:auto;" onclick="showView('pembayaran-setoran')">Buka Pembayaran Setoran →</button>` : ""}
    </div>

  `;
  if (isShohibul) {
    initNotifBell();
    syncBottomNavRole();
  }
}

function buildDepositFormHtml() {
  const managed = (state.user && Array.isArray(state.user.managed_shohibuls)) ? state.user.managed_shohibuls : [];
  const activeId = getActiveShohibulId();
  const shbSelectHtml = managed.length >= 2 ? `
      <div class="field">
        <label for="depShohibul">Pilih Nama Shohibul</label>
        <select id="depShohibul" required>
          ${managed.map((m) => `<option value="${esc(m.shohibul_id)}"${m.shohibul_id === activeId ? " selected" : ""}>${esc(m.full_name)} (${esc(m.shohibul_code)})</option>`).join("")}
        </select>
      </div>` : "";
  return `
    <form id="depositForm">
      ${shbSelectHtml}
      <div class="field">
        <label for="depMethod">Metode Pembayaran</label>
        <select id="depMethod" required>
          <option value="transfer">Transfer Bank (BSI / BCA)</option>
          <option value="qris">QRIS Statis (Scan &amp; Upload Bukti)</option>
          <option value="cash">Tunai (diserahkan ke panitia)</option>
        </select>
      </div>
      <div id="bankWrap">
        <div id="bankPreviewRow" class="bank-preview-row">
          ${renderBankCardsHtml()}
        </div>
        <div class="field">
          <label for="depBank">Rekening Tujuan</label>
          <select id="depBank">
            ${renderBankOptionsHtml()}
          </select>
        </div>
      </div>
      <div id="qrisWrap" class="hidden" style="margin-bottom:12px;">
        <div style="background:#faf8f2;border:1px solid #e2dccd;border-radius:14px;padding:14px;text-align:center;">
          <div style="font-size:13px;font-weight:700;color:var(--emerald-900,#123c31);margin-bottom:2px;">QRIS Resmi Tabungan Qurban</div>
          <div class="row-sub" style="font-size:11.5px;margin-bottom:10px;">Majelis Ta'lim Al Jabbar · a.n. Iskandar Balad</div>
          <div style="display:inline-block;background:#ffffff;border:1px solid #e5e1d6;border-radius:12px;padding:10px;max-width:260px;width:100%;">
            <img id="qrisImg" src="assets/qris.png" alt="QRIS Tabungan Qurban Al Jabbar" decoding="async" style="width:100%;height:auto;display:block;border-radius:6px;" />
            <div id="qrisFallback" class="hidden" style="padding:18px 10px;font-size:12px;color:#66726c;line-height:1.55;">
              Gambar QRIS belum diunggah.<br />Silakan unggah file QRIS resmi sebagai <code>assets/qris.png</code>.
            </div>
          </div>
          <div id="qrisDownloadWrap" style="margin-top:10px;">
            <a href="assets/qris.png" download="qris-tabungan-qurban-aljabbar.png" class="btn btn-outline btn-sm" style="width:auto;display:inline-flex;align-items:center;text-decoration:none;">Unduh Gambar QRIS</a>
          </div>
          <div class="row-sub" style="font-size:11.5px;text-align:left;margin-top:10px;line-height:1.55;">
            1. Buka aplikasi m-banking / e-wallet (DANA, GoPay, OVO, dll), pilih <strong>Scan QRIS</strong>.<br />
            2. Masukkan nominal setoran Anda, lalu selesaikan pembayaran.<br />
            3. Screenshot &amp; unggah bukti bayar di kolom bawah.
          </div>
        </div>
      </div>
      <div id="proofWrap">
        <div class="field">
          <label for="depProof">Bukti Pembayaran (JPG/PNG)</label>
          <input id="depProof" type="file" accept="image/jpeg,image/png" />
        </div>
      </div>
      <div class="field">
        <label for="depAmount">Nominal (Rp)</label>
        <input id="depAmount" type="number" min="1000" step="1000" required placeholder="contoh: 500000" />
      </div>
      <div class="field">
        <label for="depNotes">Catatan (opsional)</label>
        <input id="depNotes" placeholder="contoh: Setoran bulan Desember" />
      </div>
      <button id="depositSubmitBtn" class="btn btn-primary" type="submit">Kirim Pembayaran Setoran</button>
    </form>
    <div id="depositMsg" class="hidden" style="margin-top:12px;"></div>
  `;
}

function bindDepositForm() {
  const methodEl = el("depMethod");
  const formEl = el("depositForm");
  if (!methodEl || !formEl) return;
  const syncMethodUi = (m) => {
    el("bankWrap")?.classList.toggle("hidden", m !== "transfer");
    el("qrisWrap")?.classList.toggle("hidden", m !== "qris");
    el("proofWrap")?.classList.toggle("hidden", m !== "transfer" && m !== "qris");
    if (m === "transfer") ensureBanksLoaded();
  };
  const qrisImg = el("qrisImg");
  if (qrisImg) {
    qrisImg.addEventListener("error", () => {
      qrisImg.classList.add("hidden");
      el("qrisFallback")?.classList.remove("hidden");
      el("qrisDownloadWrap")?.classList.add("hidden");
    }, { once: true });
  }
  const depShbEl = el("depShohibul");
  if (depShbEl) {
    depShbEl.addEventListener("change", (e) => { state.activeShohibulId = e.target.value; });
  }
  syncMethodUi(methodEl.value);
  methodEl.addEventListener("change", (e) => syncMethodUi(e.target.value));
  formEl.addEventListener("submit", submitDepositHandler);
}

function buildDepositHistoryRowsHtml(deposits, isShohibul, showOwnerName = false) {
  const byShb = new Map();
  deposits.forEach((d) => {
    const k = d.shohibul_id || "_";
    if (!byShb.has(k)) byShb.set(k, []);
    byShb.get(k).push(d);
  });
  const seqMap = new Map();
  byShb.forEach((list) => {
    computeDepositSeqMap(list).forEach((v, id) => seqMap.set(id, v));
  });
  return deposits.map((d) => {
    const badgeClass = d.status === "verified" ? "badge-verified" : d.status === "rejected" ? "badge-rejected" : "badge-pending";
    const canDeletePending = isShohibul && ["pending", "menunggu_pembayaran"].includes(d.status);
    const seqNum = seqMap.get(d.deposit_id) || 1;
    const btn = d.status === "verified"
      ? `<button class="btn btn-outline btn-sm" type="button" onclick="openReceipt('${esc(d.deposit_id)}', ${seqNum})">Unduh Kwitansi</button>`
      : canDeletePending
        ? `<button class="btn btn-danger btn-sm" type="button" onclick="deleteMyPending('${esc(d.deposit_id)}')">Hapus</button>`
        : "—";
    const methodLabel = d.payment_method === "unknown_legacy"
      ? "Pencatatan Awal"
      : `${d.payment_method || "-"}${d.destination_bank ? " " + d.destination_bank : ""}`;
    const ownerTag = showOwnerName && (d.full_name || d.shohibul_code)
      ? `<div class="row-sub" style="color:#123c31;font-weight:700;margin-top:2px;">${esc(d.shohibul_code || "")}${d.full_name ? " · " + esc(d.full_name) : ""}</div>`
      : "";
    return `
      <tr class="history-card-row">
        <td data-label="ID / Tanggal" class="cell-head"><strong>${esc(d.deposit_id)}</strong>${ownerTag}<div class="row-sub">Diunggah: ${esc(formatWibTimestamp(d.server_submitted_at || d.client_submitted_at, d.tx_date))}</div>${d.verified_at ? `<div class="row-sub">Disahkan: ${esc(formatWibTimestamp(d.verified_at, d.tx_date))}</div>` : ""}</td>
        <td data-label="Metode">${esc(methodLabel)}</td>
        <td data-label="Status"><span class="badge ${badgeClass}">${esc(formatStatusLabel(d.status))}</span>${d.rejection_reason ? `<div class="row-sub" style="color:#b91c1c;">${esc(d.rejection_reason)}</div>` : ""}</td>
        <td data-label="Nominal" class="num">${fmtRp(d.amount)}</td>
        <td data-label="Kwitansi / Aksi" class="cell-action">${btn}</td>
      </tr>
    `;
  }).join("");
}

async function renderPembayaranSetoran() {
  const container = el("viewPembayaranSetoran");
  if (!container) return;
  if (!state.user) {
    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">Pembayaran Setoran</h2>
        <p class="card-desc">Silakan masuk menggunakan akun Shohibul Anda untuk melakukan pembayaran setoran via Transfer Bank, QRIS Statis, atau Tunai.</p>
        <button class="btn btn-primary btn-sm" type="button" onclick="openAuthModal('shohibul')">Masuk Sekarang</button>
      </div>
    `;
    return;
  }
  if (state.user.role !== "shohibul") {
    container.innerHTML = `
      <div class="card">
        <h2 class="card-title">Pembayaran Setoran</h2>
        <p class="card-desc">Fitur pembayaran mandiri ini khusus untuk akun Shohibul. Untuk input setoran jamaah, silakan gunakan Panel Admin.</p>
        <button class="btn btn-primary btn-sm" type="button" onclick="showView('admin')">Buka Panel Admin</button>
      </div>
    `;
    return;
  }

  let data = state.myDepositsCache;
  if (!data) {
    container.innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">Memuat formulir pembayaran setoran...</p></div>`;
    try {
      data = await apiPost("deposits.mine", getActiveShohibulId() ? { shohibul_id: getActiveShohibulId() } : {});
      state.myDepositsCache = data;
      state._mineCacheTs = Date.now();
    } catch (err) {
      container.innerHTML = `<div class="alert alert-err">${esc(err.message)}</div>`;
      return;
    }
  }
  state.balance = data.balance;
  const managedList = (state.user && Array.isArray(state.user.managed_shohibuls)) ? state.user.managed_shohibuls : [];
  let combinedDeposits = data.deposits || [];
  let showOwnerInHist = false;
  if (managedList.length >= 2) {
    showOwnerInHist = true;
    if (!state._managedDepositsAll) {
      try {
        const allRes = await Promise.all(managedList.map((m) =>
          apiPost("deposits.mine", { shohibul_id: m.shohibul_id })
            .then((r) => (r.deposits || []).map((d) => ({ ...d, full_name: d.full_name || m.full_name, shohibul_code: d.shohibul_code || m.shohibul_code })))
            .catch(() => [])
        ));
        const seen = new Set();
        state._managedDepositsAll = allRes.flat()
          .filter((d) => { if (!d || seen.has(d.deposit_id)) return false; seen.add(d.deposit_id); return true; })
          .sort((a, b) => new Date(b.server_submitted_at || b.client_submitted_at || b.tx_date || 0) - new Date(a.server_submitted_at || a.client_submitted_at || a.tx_date || 0));
      } catch (_) {
        state._managedDepositsAll = combinedDeposits;
      }
    }
    combinedDeposits = state._managedDepositsAll;
  }
  const historyRows = buildDepositHistoryRowsHtml(combinedDeposits, true, showOwnerInHist);

  container.innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">Pembayaran Setoran</h2>
        <p class="section-sub">Kirim setoran baru (Transfer Bank, QRIS, Tunai), pantau riwayat transaksi, dan unduh kwitansi resmi.</p>
      </div>
      <button class="btn btn-outline btn-sm" type="button" style="width:auto;" onclick="showView('tabungan-anda')">← Lihat Saldo Tervalidasi</button>
    </div>

    <div id="receiptArea" class="hidden"></div>

    <div class="grid-2">
      <div class="card">
        <h3 class="card-title">Ajukan Setoran Baru</h3>
        <p class="card-desc" style="margin-top:-4px;">Setiap pengajuan langsung terekap di database panitia untuk diverifikasi.</p>
        ${buildDepositFormHtml()}
      </div>
      <div class="card">
        <h3 class="card-title">Riwayat Penyetoran &amp; Kwitansi</h3>
        <div class="table-wrap">
          <table class="data-table mobile-stack-table">
            <thead>
              <tr><th>ID / Tanggal</th><th>Metode</th><th>Status</th><th style="text-align:right;">Nominal</th><th>Kwitansi</th></tr>
            </thead>
            <tbody>${historyRows || '<tr><td colspan="5" class="row-sub">${esc((state.siteSettings || DEFAULT_SITE_SETTINGS).msg_empty_history)}</td></tr>'}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  ensureBanksLoaded();
  ensurePublicSummary().catch(() => {});
  bindDepositForm();
}

function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Gagal membaca file bukti transfer."));
    reader.readAsDataURL(file);
  });
}

async function submitDepositHandler(e) {
  e.preventDefault();
  const msg = el("depositMsg");
  const submitBtn = el("depositSubmitBtn") || e.target.querySelector('button[type="submit"]');
  msg.classList.add("hidden");
  const method = el("depMethod").value;
  const amount = Number(el("depAmount").value || 0);
  const payload = {
    payment_method: method,
    amount,
    destination_bank: method === "transfer" ? el("depBank").value : (method === "qris" ? "QRIS" : ""),
    notes: el("depNotes").value.trim(),
    client_submitted_at: new Date().toISOString(),
    shohibul_id: el("depShohibul")?.value || getActiveShohibulId(),
    idempotency_key: "ui-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8)
  };
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Menyimpan ke database...";
  }
  try {
    if (method === "transfer" || method === "qris") {
      const file = el("depProof").files[0];
      if (!file) throw new Error("Bukti pembayaran JPG/PNG wajib dipilih.");
      payload.proof_mime = file.type;
      payload.proof_base64 = await readFileAsBase64(file);
    }
    const res = await apiPost("deposits.submit", payload);
    state.myDepositsCache = null;
    state._managedBalancesMap = null;
    state._managedDepositsAll = null;
    state.adminDataCache = null;
    const fresh = await apiPost("deposits.mine", getActiveShohibulId() ? { shohibul_id: getActiveShohibulId() } : {}).catch(() => null);
    if (fresh) {
      state.myDepositsCache = fresh;
      state.balance = fresh.balance;
      state._mineCacheTs = Date.now();
    }
    const statusLabel = res.deposit.status === "menunggu_pembayaran" ? "Menunggu Pembayaran Tunai" : "Menunggu Verifikasi";
    const waText = encodeURIComponent(
      `Assalamu'alaikum Admin, saya ${state.user.full_name} (${state.user.shohibul_code}) mengajukan setoran ${method.toUpperCase()} sebesar ${fmtRp(amount)} (${res.deposit.deposit_id}).`
    );
    if (state.activeView === "pembayaran-setoran" && fresh) {
      await renderPembayaranSetoran();
    }
    const liveMsg = el("depositMsg") || msg;
    liveMsg.className = "alert alert-info";
    liveMsg.innerHTML = `Setoran <strong>${esc(res.deposit.deposit_id)}</strong> langsung terekap di database dengan status <em>${statusLabel}</em>. <a href="https://wa.me/${CONFIG.ADMIN_WA}?text=${waText}" target="_blank" rel="noopener noreferrer">Konfirmasi via WhatsApp Admin</a>`;
    liveMsg.classList.remove("hidden");
  } catch (err) {
    msg.className = "alert alert-err";
    msg.textContent = err.message;
    msg.classList.remove("hidden");
  } finally {
    const btn = el("depositSubmitBtn") || submitBtn;
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Kirim Pembayaran Setoran";
    }
  }
}

window.closeReceiptModal = () => {
  const modal = el("receiptModal");
  if (modal) modal.classList.add("hidden");
  document.body.classList.remove("receipt-modal-open");
};

const _receiptCache = new Map();

function buildReceiptHtml(r, receiptFileName, seqNum = 1) {
  return `
      <div class="receipt-box receipt-box-modal" data-filename="${esc(receiptFileName)}">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <img src="assets/logo-aljabbar.png" alt="Logo Al Jabbar" class="receipt-logo-img" decoding="async" />
          <div>
            <h3 id="receiptModalTitle" class="card-title" style="margin:0;">KWITANSI PENYETORAN QURBAN</h3>
            <div class="row-sub">${esc(CONFIG.ORG_NAME)}</div>
          </div>
        </div>
        <div class="receipt-row"><span>Nomor Kwitansi</span><strong>${esc(r.receipt_number)}</strong></div>
        <div class="receipt-row"><span>Keterangan</span><strong>Setoran ke-${Math.max(1, Number(seqNum) || 1)}</strong></div>
        <div class="receipt-row"><span>Shohibul</span><strong>${esc(r.full_name)} (${esc(r.shohibul_code)})</strong></div>
        <div class="receipt-row"><span>Nominal</span><strong>${fmtRp(r.amount)}</strong></div>
        <div class="receipt-row"><span>Terbilang</span><em>${esc(r.amount_words_id || terbilang(r.amount) + " Rupiah")}</em></div>
        <div class="receipt-row"><span>Metode</span><span>${esc(r.payment_method)}</span></div>
        <div class="receipt-row"><span>Waktu Sah (WIB)</span><span>${esc(formatWibTimestamp(r.issued_at, ""))}</span></div>
        <div class="receipt-row"><span>Verifikator</span><span>${esc(r.verified_by_name)}</span></div>
        <div class="receipt-sign-wrap">
          <div class="receipt-sign-box">
            <div class="receipt-sign-role">Petugas Pencatatan,</div>
            <div class="receipt-sign-media">
              <img src="assets/cap.png" alt="Cap Majelis Ta'lim Al Jabbar" class="receipt-cap-img" decoding="async" />
              <img src="assets/ttd_balad.png" alt="Tanda tangan Iskandar Balad" class="receipt-sign-img" decoding="async" />
            </div>
            <div class="receipt-sign-name">Iskandar Balad</div>
          </div>
        </div>
        <div class="actions-inline no-print receipt-modal-actions">
          <button class="btn btn-primary btn-sm" type="button" onclick="printReceiptOnly('receiptModalBody')">Cetak / Unduh Kwitansi</button>
          <button class="btn btn-outline btn-sm" type="button" onclick="closeReceiptModal()">Tutup</button>
        </div>
      </div>
    `;
}

async function openReceiptInto(depositId, _areaId, seqNum = 1) {
  const modal = el("receiptModal");
  const body = el("receiptModalBody");
  if (!modal || !body) return;

  // Tampilkan instan dari cache jika kwitansi ini sudah pernah dibuka
  if (_receiptCache.has(depositId)) {
    const r = _receiptCache.get(depositId);
    body.innerHTML = buildReceiptHtml(r, buildReceiptFilename(r, seqNum), seqNum);
    modal.classList.remove("hidden");
    document.body.classList.add("receipt-modal-open");
    return;
  }

  // Buka pop-up langsung agar responsif saat mengambil data resmi dari server
  body.innerHTML = `
    <div class="receipt-box receipt-box-modal" style="text-align:center;padding:28px 16px;">
      <h3 id="receiptModalTitle" class="card-title" style="margin:0 0 6px;">Memuat Kwitansi Resmi...</h3>
      <p class="row-sub" style="margin:0;">Mohon tunggu sebentar.</p>
    </div>
  `;
  modal.classList.remove("hidden");
  document.body.classList.add("receipt-modal-open");

  try {
    const res = await apiPost("receipts.get", { deposit_id: depositId });
    const r = res.receipt;
    _receiptCache.set(depositId, r);
    body.innerHTML = buildReceiptHtml(r, buildReceiptFilename(r, seqNum), seqNum);
  } catch (err) {
    window.closeReceiptModal();
    alert(err.message);
  }
}

window.openReceipt = (depositId, seqNum = 1) => openReceiptInto(depositId, "receiptModalBody", seqNum);
window.openAdminReceipt = (depositId, seqNum = 1) => openReceiptInto(depositId, "receiptModalBody", seqNum);

// Close receipt modal on backdrop click or Escape key
document.addEventListener("click", (e) => {
  if (e.target && e.target.id === "receiptModal") window.closeReceiptModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !el("receiptModal")?.classList.contains("hidden")) {
    window.closeReceiptModal();
  }
});

function computeDepositSeqMap(deposits) {
  const sorted = (deposits || [])
    .filter((d) => d && d.status === "verified" && !d.deleted_at)
    .slice()
    .sort((a, b) => {
      const ta = new Date(a.verified_at || a.server_submitted_at || a.client_submitted_at || a.tx_date || 0).getTime() || 0;
      const tb = new Date(b.verified_at || b.server_submitted_at || b.client_submitted_at || b.tx_date || 0).getTime() || 0;
      if (ta !== tb) return ta - tb;
      return String(a.deposit_id || "").localeCompare(String(b.deposit_id || ""), "id", { numeric: true });
    });
  const map = new Map();
  sorted.forEach((d, idx) => map.set(d.deposit_id, idx + 1));
  return map;
}

function buildReceiptFilename(r, seqNum = 1) {
  let dateStr = "";
  const rawDate = r && r.issued_at ? new Date(r.issued_at) : new Date();
  const d = Number.isNaN(rawDate.getTime()) ? new Date() : rawDate;
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(d);
  const y = parts.find((p) => p.type === "year")?.value || "2026";
  const m = parts.find((p) => p.type === "month")?.value || "01";
  const day = parts.find((p) => p.type === "day")?.value || "01";
  dateStr = `${y}-${m}-${day}`;

  const safeName = String((r && r.full_name) || "shohibul")
    .trim()
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "") || "shohibul";

  const seq = Number(seqNum) > 0 ? Math.floor(Number(seqNum)) : 1;
  return `${seq}_${dateStr}_${safeName}_qurbanaljabbar1448`;
}

window.printReceiptOnly = (areaId) => {
  const box = el(areaId)?.querySelector(".receipt-box");
  if (!box) { window.print(); return; }
  const prevTitle = document.title;
  const targetTitle = box.dataset.filename || "";
  if (targetTitle) document.title = targetTitle;

  let mount = el("printReceiptMount");
  if (mount) mount.remove();
  mount = document.createElement("div");
  mount.id = "printReceiptMount";
  mount.appendChild(box.cloneNode(true));
  document.body.appendChild(mount);
  document.body.classList.add("printing-receipt");

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    document.body.classList.remove("printing-receipt");
    el("printReceiptMount")?.remove();
    document.title = prevTitle;
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
  setTimeout(cleanup, 1500);
};

function buildRadialSectorPath(pct, cx = 70, cy = 70, r = 61) {
  const clamped = Math.max(0, Math.min(Number(pct) || 0, 100));
  if (clamped <= 0) return "";
  if (clamped >= 100) {
    return `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  }
  const rad = ((clamped / 100) * 360 - 90) * (Math.PI / 180);
  const x = cx + r * Math.cos(rad);
  const y = cy + r * Math.sin(rad);
  const largeArc = clamped > 50 ? 1 : 0;
  return `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;
}

function buildRadialCard(opts) {
  const pct = Math.max(0, Math.min(Number(opts.pct) || 0, 100));
  const safeId = String(opts.id || "item").replace(/[^a-zA-Z0-9_-]/g, "");
  const gradId = "rg_" + safeId;
  const shadowId = "rs_" + safeId;
  const trackGradId = "rt_" + safeId;
  return `
    <div class="radial-card">
      <div class="radial-svg-wrap">
        <svg viewBox="0 0 140 140" class="radial-svg" aria-label="${esc(opts.label)}: ${pct}%">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="${opts.colorStart}" />
              <stop offset="100%" stop-color="${opts.colorEnd}" />
            </linearGradient>
            <linearGradient id="${trackGradId}" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#dfe6e4" />
              <stop offset="100%" stop-color="#eef3f1" />
            </linearGradient>
            <filter id="${shadowId}" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="0.18" />
            </filter>
          </defs>
          <circle cx="70" cy="70" r="49" fill="none" stroke="url(#${trackGradId})" stroke-width="14" />
          <circle cx="70" cy="70" r="55.5" fill="none" stroke="rgba(15,23,42,0.06)" stroke-width="1" />
          <circle cx="70" cy="70" r="42.5" fill="none" stroke="rgba(15,23,42,0.09)" stroke-width="1" />
          <path class="radial-sector" d="" fill="url(#${gradId})" data-target-pct="${pct}" />
          <circle class="radial-core" cx="70" cy="70" r="43" fill="url(#${gradId})" filter="url(#${shadowId})" />
        </svg>
        <div class="radial-center">
          <span class="radial-pct" data-target-pct="${pct}">0%</span>
        </div>
      </div>
      <div class="radial-meta">
        <div class="radial-label">${esc(opts.label)}</div>
        <div class="radial-amount">${esc(opts.amount)}</div>
        <div class="radial-sub">${esc(opts.sub)}</div>
      </div>
    </div>
  `;
}

async function renderLaporan() {
  let data = state.user ? state.reportCache : state.publicSummaryCache;
  const lapTs = state.user ? (state._reportCacheTs || 0) : (state._pubCacheTs || 0);
  const lapStale = Date.now() - lapTs > 120000;
  try {
    if (!data) {
      el("viewLaporan").innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">Memuat laporan transparansi...</p></div>`;
      data = state.user ? await ensureReports() : await ensurePublicSummary();
      if (state.user) state._reportCacheTs = Date.now();
      else state._pubCacheTs = Date.now();
    } else if (lapStale && !state._lapFetching) {
      state._lapFetching = true;
      (state.user ? ensureReports() : ensurePublicSummary())
        .then(() => {
          if (state.user) state._reportCacheTs = Date.now();
          else state._pubCacheTs = Date.now();
          renderNotifBell();
          if (state.activeView === "laporan") renderLaporan();
        })
        .catch(() => {})
        .finally(() => { state._lapFetching = false; });
    }
  } catch (err) {
    el("viewLaporan").innerHTML = `
      <div class="card">
        <h2 class="card-title">Laporan Tabungan & Realisasi Dana</h2>
        <div class="alert alert-err">Gagal memuat laporan: ${esc(err.message)}</div>
      </div>
    `;
    return;
  }

  const s = data.summary || {};
  const participants = data.participants || [];
  const realizations = data.realizations || [];
  const groupsRaw = data.groups || [];
  const groupSet = new Set(participants.length ? participants.map((p) => p.group_label || "Tanpa Kelompok") : groupsRaw.map((g) => g.label));
  const groups = Array.from(groupSet).sort();
  const cattleGroups = groups.filter((g) => String(g).toLowerCase().includes("sapi")).length;

  const participantCount = Number(s.participant_count || 0);
  const totalTargetAll = Math.max(Number(s.total_target || participantCount * CONFIG.DEFAULT_TARGET_PER_SHOHIBUL), 1);
  const collected = Number(s.total_verified_savings || 0);
  const realized = Number(s.total_realized_cattle || 0);
  const saldoAmanah = Number(s.net_cattle_cash !== undefined ? s.net_cattle_cash : (collected - realized));
  const shortfall = Number(s.total_shortfall !== undefined ? s.total_shortfall : Math.max(totalTargetAll - collected, 0));
  const operationalBalance = Number(s.operational_balance || 0);

  const pctCollected = Math.min(Math.round((collected / totalTargetAll) * 1000) / 10, 100);
  const pctShortfall = Math.max(Math.round((shortfall / totalTargetAll) * 1000) / 10, 0);
  const pctRealizedOfTarget = Math.min(Math.round((realized / totalTargetAll) * 1000) / 10, 100);
  const pctRealizedOfCollected = collected > 0 ? Math.min(Math.round((realized / collected) * 1000) / 10, 100) : 0;
  const pctAmanahOfCollected = collected > 0 ? Math.max(Math.min(Math.round((saldoAmanah / collected) * 1000) / 10, 100), 0) : 0;
  const pctAmanahOfTarget = Math.max(Math.min(Math.round((saldoAmanah / totalTargetAll) * 1000) / 10, 100), 0);

  const isPrivileged = state.user && (state.user.role === "admin" || state.user.role === "master_admin");
  const md = data.meat_distribution || {};
  const cm = data.committee || {};
  const mdMst = Number(md.total_mustahiq || 0);
  const mdMstPkt = Number(md.total_mustahiq_packets || 0);
  const mdDone = Number(md.distributed_mustahiq || 0);
  const mdDonePkt = Number(md.distributed_packets || 0);
  const mdRemPkt = Number(md.remaining_packets !== undefined ? md.remaining_packets : Math.max(mdMstPkt - mdDonePkt, 0));
  const mdAllPkt = Number(md.total_all_packets !== undefined ? md.total_all_packets : (mdMstPkt + Number(cm.total_panitia_packets || 0)));
  const mdCats = Array.isArray(md.by_category) ? md.by_category : [];
  const cmTotal = Number(cm.total_panitia || 0);
  const cmPresent = Number(cm.present_panitia || 0);
  const cmPkt = Number(cm.total_panitia_packets || 0);
  const cmMembers = Array.isArray(cm.members) ? cm.members : [];

  const filteredParticipants = state.reportGroupFilter === "ALL"
    ? participants
    : participants.filter((p) => (p.group_label || "Tanpa Kelompok") === state.reportGroupFilter);

  const realCats = {
    sapi_madura: "Setoran Kandang (Sapi Madura)",
    sapi_limosin: "Setoran Kandang (Sapi Limosin)",
    inventaris: "Inventaris",
    operasional: "Operasional (Konsumsi/Penyembelihan/Distribusi)",
    lainnya: "Lainnya"
  };

  const filteredReals = state.realizationCatFilter === "ALL"
    ? realizations
    : realizations.filter((r) => r.category === state.realizationCatFilter);

  const participantRows = filteredParticipants.map((p, idx) => {
    const tgt = Number(p.target_amount) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL;
    const paid = Number(p.verified_total || 0);
    const rem = Math.max(tgt - paid, 0);
    const pPct = Math.min(Math.round((paid / tgt) * 1000) / 10, 100);
    const rPct = Math.max(Math.round((100 - pPct) * 10) / 10, 0);
    return `
      <tr>
        <td>${idx + 1}</td>
        <td><strong>${esc(p.full_name)}</strong><div class="row-sub">${esc(p.shohibul_code)}</div></td>
        <td>${esc(p.group_label || "—")}</td>
        <td class="num">${fmtRp(paid)}<div class="row-sub" style="font-weight:400;">Kurang: ${fmtRp(rem)}</div></td>
        <td class="table-progress">
          <div class="table-progress-meta"><span>Terkumpul ${pPct}%</span><span>Kurang ${rPct}%</span></div>
          <div class="mini-track" style="display:flex;">
            <div class="chart-seg-emerald" style="width:${pPct}%;"></div>
            <div class="chart-seg-slate" style="width:${rPct}%;"></div>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  const formatShortDateId = (val) => {
    const raw = String(val || "").trim();
    if (!raw) return "—";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return raw;
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric", timeZone: "Asia/Jakarta" });
  };
  const filteredRealTotal = filteredReals.reduce((sum, r) => sum + Number(r.amount || 0), 0);

  const realRows = filteredReals.map((r) => `
    <tr>
      <td>${esc(formatShortDateId(r.tx_date))}<div class="row-sub">Diunggah: ${esc(formatWibTimestamp(r.created_at, r.tx_date))}</div></td>
      <td><strong>${esc(r.description)}</strong><div class="row-sub">${esc(r.vendor_name || "—")}</div></td>
      <td>${esc(realCats[r.category] || r.category)}</td>
      <td class="num">${fmtRp(r.amount)}</td>
    </tr>
  `).join("");

  el("viewLaporan").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">Laporan Tabungan & Realisasi Dana</h2>
        <p class="section-sub">Terbuka untuk publik sebagai wujud transparansi & akuntabilitas Majelis Ta'lim Al Jabbar. Hak ubah data khusus Admin & Master Admin.</p>
      </div>
      ${isPrivileged ? `<span class="badge badge-verified">Mode Kelola (Admin)</span>` : ""}
    </div>

    <div class="grid-4" style="margin-bottom:22px;">
      <div class="kpi-box">
        <div class="kpi-label">1. Rekap Tabungan Terkumpul</div>
        <div class="kpi-val">${fmtRp(collected)}</div>
        <div class="kpi-note">${pctCollected}% dari target ${fmtRp(totalTargetAll)}</div>
      </div>
      <div class="kpi-box kpi-gold">
        <div class="kpi-label">2. Rekap Realisasi Dana</div>
        <div class="kpi-val">${fmtRp(realized)}</div>
        <div class="kpi-note">${pctRealizedOfTarget}% dari target · ${pctRealizedOfCollected}% dari terkumpul</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">3. Saldo Tabungan Amanah</div>
        <div class="kpi-val">${fmtRp(saldoAmanah)}</div>
        <div class="kpi-note">${pctAmanahOfCollected}% dari terkumpul · Ops: ${fmtRp(operationalBalance)}</div>
      </div>
      <div class="kpi-box kpi-gold">
        <div class="kpi-label">4. Kekurangan Dana</div>
        <div class="kpi-val">${fmtRp(shortfall)}</div>
        <div class="kpi-note">${pctShortfall}% dari ${participantCount} Shohibul (${cattleGroups} Kelompok)</div>
      </div>
    </div>

    <div class="card">
      <div class="section-head" style="margin-bottom:6px;flex-wrap:wrap;gap:8px;">
        <div>
          <h3 class="card-title" style="margin:0;">Persentase Dana Tabungan Qurban</h3>
          <p class="row-sub" style="margin:4px 0 0;">Basis akumulasi target: <strong>${participantCount} Shohibul</strong> × ${fmtRp(CONFIG.DEFAULT_TARGET_PER_SHOHIBUL)} = <strong>${fmtRp(totalTargetAll)}</strong></p>
        </div>
      </div>
      <div class="radial-grid">
        ${buildRadialCard({
          id: "collected",
          label: "Tabungan Terkumpul",
          amount: fmtRp(collected),
          pct: pctCollected,
          sub: "dari total target Shohibul",
          colorStart: "#047857",
          colorEnd: "#10b981",
          textColor: "#065f46"
        })}
        ${buildRadialCard({
          id: "realized",
          label: "Rekap Realisasi",
          amount: fmtRp(realized),
          pct: pctRealizedOfCollected,
          sub: `${pctRealizedOfTarget}% dari target · ${pctRealizedOfCollected}% dari terkumpul`,
          colorStart: "#b45309",
          colorEnd: "#f59e0b",
          textColor: "#92400e"
        })}
        ${buildRadialCard({
          id: "amanah",
          label: "Saldo Tabungan Amanah",
          amount: fmtRp(saldoAmanah),
          pct: pctAmanahOfCollected,
          sub: `${pctAmanahOfTarget}% dari target · sisa dana kas`,
          colorStart: "#0f766e",
          colorEnd: "#14b8a6",
          textColor: "#ffffff"
        })}
        ${buildRadialCard({
          id: "shortfall",
          label: "Kekurangan Dana",
          amount: fmtRp(shortfall),
          pct: pctShortfall,
          sub: "akumulasi sisa target Shohibul",
          colorStart: "#475569",
          colorEnd: "#64748b",
          textColor: "#ffffff"
        })}
      </div>
    </div>

    <div class="card" style="padding:0;overflow:hidden;">
      <button type="button" id="toggleRealDropdownBtn" aria-expanded="${state.realizationOpen ? "true" : "false"}" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px;border:0;background:transparent;cursor:pointer;text-align:left;font-family:inherit;color:inherit;">
        <div style="min-width:0;">
          <h3 class="card-title" style="margin:0;font-size:16px;">Realisasi Dana Tabungan Qurban</h3>
          <div class="row-sub" style="margin-top:3px;font-size:12.5px;">${filteredReals.length} transaksi · <strong style="color:var(--emerald-900);">${fmtRp(filteredRealTotal)}</strong></div>
        </div>
        <span style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;padding:6px 12px;border-radius:999px;background:var(--slate-100);border:1px solid var(--slate-200);font-size:12px;font-weight:600;color:var(--emerald-900);">
          <span>${state.realizationOpen ? "Tutup" : "Lihat Rincian"}</span>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="transition:transform 0.16s ease;transform:rotate(${state.realizationOpen ? "180deg" : "0deg"});" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </button>
      <div id="realDropdownBody" class="${state.realizationOpen ? "" : "hidden"}" style="padding:0 20px 20px;border-top:1px solid var(--slate-200);">
        <div class="section-head" style="margin:14px 0 12px;">
          <span class="row-sub" style="font-size:12.5px;">Filter berdasarkan kategori realisasi</span>
          <select id="filterRealCat" class="filter-select">
            <option value="ALL">Kategori: Semua</option>
            <option value="sapi_madura" ${state.realizationCatFilter === "sapi_madura" ? "selected" : ""}>Setoran Kandang (Sapi Madura)</option>
            <option value="sapi_limosin" ${state.realizationCatFilter === "sapi_limosin" ? "selected" : ""}>Setoran Kandang (Sapi Limosin)</option>
            <option value="inventaris" ${state.realizationCatFilter === "inventaris" ? "selected" : ""}>Inventaris</option>
            <option value="operasional" ${state.realizationCatFilter === "operasional" ? "selected" : ""}>Operasional</option>
            <option value="lainnya" ${state.realizationCatFilter === "lainnya" ? "selected" : ""}>Lainnya</option>
          </select>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tanggal</th><th>Uraian / Mitra</th><th>Kategori</th><th style="text-align:right;">Nominal</th></tr></thead>
            <tbody>${realRows || '<tr><td colspan="4" class="row-sub">Belum ada data realisasi pada kategori ini.</td></tr>'}</tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="card" style="padding:0;overflow:hidden;margin-top:14px;">
      <button type="button" id="toggleDistDropdownBtn" aria-expanded="${state.distSectionOpen ? "true" : "false"}" style="width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px;border:0;background:transparent;cursor:pointer;text-align:left;font-family:inherit;color:inherit;">
        <div style="min-width:0;">
          <h3 class="card-title" style="margin:0;font-size:16px;">Penyaluran Daging, Mustahiq &amp; Panitia</h3>
          <div class="row-sub" style="margin-top:3px;font-size:12.5px;"><strong style="color:var(--emerald-900);">${mdAllPkt} kantong</strong> · ${mdMst} mustahiq · ${cmTotal} panitia</div>
        </div>
        <span style="display:inline-flex;align-items:center;gap:6px;flex-shrink:0;padding:6px 12px;border-radius:999px;background:var(--slate-100);border:1px solid var(--slate-200);font-size:12px;font-weight:600;color:var(--emerald-900);">
          <span>${state.distSectionOpen ? "Tutup" : "Lihat Rincian"}</span>
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="transition:transform 0.16s ease;transform:rotate(${state.distSectionOpen ? "180deg" : "0deg"});" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </button>
      <div class="${state.distSectionOpen ? "" : "hidden"}" style="padding:16px 20px 20px;border-top:1px solid var(--slate-200);">
        <p class="row-sub" style="margin:0 0 12px;font-size:12.5px;">Diperbarui otomatis dari input dashboard Admin &amp; Master Admin (data pribadi mustahiq &amp; nomor kontak panitia dilindungi).</p>
        <div class="grid-3" style="margin-bottom:16px;gap:10px;">
          <div class="kpi-box kpi-gold">
            <div class="kpi-label">1. Rekap Penerimaan Daging</div>
            <div class="kpi-val">${mdAllPkt} kantong</div>
            <div class="kpi-note">Mustahiq: ${mdMstPkt} · Panitia: ${cmPkt} · Tersalur: ${mdDonePkt} · Sisa: ${mdRemPkt}</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">2. Jumlah Mustahiq</div>
            <div class="kpi-val">${mdMst} penerima</div>
            <div class="kpi-note">${mdDone} sudah menerima · ${Math.max(mdMst - mdDone, 0)} belum</div>
          </div>
          <div class="kpi-box">
            <div class="kpi-label">3. Panitia Pelaksana</div>
            <div class="kpi-val">${cmTotal} orang</div>
            <div class="kpi-note">${cmPresent} hadir / aktif · ${cmPkt} kantong jatah</div>
          </div>
        </div>
        <h4 style="margin:0 0 8px;font-size:14px;">Rincian Penerimaan Daging per Kategori</h4>
        <div class="table-wrap" style="margin-bottom:16px;">
          <table class="data-table">
            <thead><tr><th>Kategori Mustahiq</th><th style="text-align:right;">Jumlah Penerima</th><th style="text-align:right;">Total Kantong</th></tr></thead>
            <tbody>${mdCats.length ? mdCats.map((c) => `<tr><td><strong>${esc(c.category)}</strong></td><td class="num">${Number(c.count || 0)}</td><td class="num">${Number(c.packets || 0)}</td></tr>`).join("") : `<tr><td colspan="3" class="row-sub">Belum ada data mustahiq yang diinput Admin.</td></tr>`}</tbody>
          </table>
        </div>
        <h4 style="margin:0 0 8px;font-size:14px;">Daftar Panitia Pelaksana</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:48px;">No</th><th>Nama Panitia</th><th>Tugas / Seksi</th><th>Status</th></tr></thead>
            <tbody>${cmMembers.length ? cmMembers.map((m, i) => `<tr><td>${i + 1}</td><td><strong>${esc(m.full_name)}</strong></td><td>${esc(m.role_title || "Anggota")}</td><td><span class="badge ${m.status === "hadir" ? "b-verified" : "b-pending"}">${m.status === "hadir" ? "Hadir" : "Terjadwal"}</span></td></tr>`).join("") : `<tr><td colspan="4" class="row-sub">Belum ada data panitia yang diinput Admin.</td></tr>`}</tbody>
          </table>
        </div>
      </div>
    </div>

    ${!isPrivileged ? `` : `
    <div class="card">
      <div class="section-head" style="margin-bottom:12px;">
        <h3 class="card-title" style="margin:0;">Rekap Shohibul Terdaftar (${filteredParticipants.length})</h3>
        <select id="filterGroup" class="filter-select">
          <option value="ALL">Kelompok: Semua</option>
          ${groups.map((g) => `<option value="${esc(g)}" ${state.reportGroupFilter === g ? "selected" : ""}>${esc(g)}</option>`).join("")}
        </select>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th style="width:48px;">No</th><th>Nama Shohibul</th><th>Kelompok</th><th style="text-align:right;">Terkumpul / Kurang</th><th>Grafik (%)</th></tr></thead>
          <tbody>${participantRows || '<tr><td colspan="5" class="row-sub">Belum ada peserta.</td></tr>'}</tbody>
        </table>
      </div>
    </div>`}
  `;

  el("toggleRealDropdownBtn")?.addEventListener("click", () => {
    state.realizationOpen = !state.realizationOpen;
    renderLaporan();
  });
  el("toggleDistDropdownBtn")?.addEventListener("click", () => {
    state.distSectionOpen = !state.distSectionOpen;
    renderLaporan();
  });
  el("filterRealCat")?.addEventListener("change", (e) => {
    state.realizationCatFilter = e.target.value;
    state.realizationOpen = true;
    renderLaporan();
  });
  el("filterGroup")?.addEventListener("change", (e) => {
    state.reportGroupFilter = e.target.value;
    renderLaporan();
  });

  animateRadialCharts();
}

function animateRadialCharts(root = document) {
  const cards = root.querySelectorAll(".radial-card");
  if (!cards.length) return;

  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    cards.forEach((card) => {
      const sector = card.querySelector(".radial-sector");
      const num = card.querySelector(".radial-pct");
      const raw = (num && num.dataset.targetPct) || (sector && sector.dataset.targetPct) || "0";
      if (sector) sector.setAttribute("d", buildRadialSectorPath(Number(raw)));
      if (num) num.textContent = raw + "%";
    });
    return;
  }

  const duration = 1050;
  cards.forEach((card, idx) => {
    const sector = card.querySelector(".radial-sector");
    const num = card.querySelector(".radial-pct");
    const raw = (num && num.dataset.targetPct) || (sector && sector.dataset.targetPct) || "0";
    const target = Number(raw);
    const hasDecimal = raw.includes(".");
    const startTime = performance.now() + idx * 90;

    const tick = (now) => {
      if (now < startTime) {
        requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      if (sector) sector.setAttribute("d", buildRadialSectorPath(progress < 1 ? val : target));
      if (num) num.textContent = (progress < 1 ? (hasDecimal ? val.toFixed(1) : Math.round(val)) : raw) + "%";
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

let adminCache = { participants: [], realizations: [] };

async function renderAdmin(forceFresh = false) {
  const isMaster = state.user.role === "master_admin";
  if (!isMaster && (state.adminTab === "B" || state.adminTab === "D")) state.adminTab = "A";

  let cached = (!forceFresh && state.adminDataCache) ? state.adminDataCache : null;
  if (!cached) {
    if (!state.adminDataCache) {
      el("viewAdmin").innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">Memuat Panel Admin...</p></div>`;
    }
    const [q, p, allRes, realRes] = await Promise.all([
      apiPost("admin.queue"),
      apiPost("admin.participants"),
      apiPost("admin.all_deposits"),
      apiPost("admin.list_realizations")
    ]);
    cached = { q, p, allRes, realRes, ts: Date.now() };
    state.adminDataCache = cached;
    state.adminQueueCache = q;
    renderNotifBell();
  } else if (Date.now() - cached.ts > 120000 && !state._adminFetching) {
    state._adminFetching = true;
    Promise.all([
      apiPost("admin.queue"),
      apiPost("admin.participants"),
      apiPost("admin.all_deposits"),
      apiPost("admin.list_realizations")
    ]).then(([q, p, allRes, realRes]) => {
      state.adminDataCache = { q, p, allRes, realRes, ts: Date.now() };
      if (state.activeView === "admin") renderAdmin(false);
    }).catch(() => {}).finally(() => { state._adminFetching = false; });
  }
  const { q, p, allRes, realRes } = cached;
  renderHero();

  const participants = p.participants || [];
  const allDeps = allRes.deposits || [];
  const realizations = realRes.realizations || [];
  adminCache = { participants, realizations };

  const realCats = {
    sapi_madura: "Setoran Kandang (Sapi Madura)",
    sapi_limosin: "Setoran Kandang (Sapi Limosin)",
    inventaris: "Inventaris",
    operasional: "Operasional (Konsumsi/Penyembelihan/Distribusi)",
    lainnya: "Lainnya"
  };

  // --- Shared helpers: Paket & Urut/Kelompok ---
  const profileByUserId = new Map();
  participants.forEach((x) => {
    if (x.user_id) profileByUserId.set(x.user_id, x);
  });

  const getPkgType = (item) => {
    if (item.role && item.role !== "shohibul") return "admin";
    const pid = String(item.program_id || "").toUpperCase();
    const grp = String(item.group_label || "").toLowerCase();
    if (pid.includes("KAMBING") || grp.includes("kambing")) return "kambing";
    return "sapi";
  };
  const getPkgLabel = (pkg) => (pkg === "kambing" ? "Kambing" : pkg === "admin" ? "Admin" : "Sapi");
  const pkgRank = { sapi: 0, kambing: 1, admin: 2 };

  const sortAdminItems = (list, mode) => {
    const arr = [...list];
    arr.sort((a, b) => {
      const nameA = String(a.full_name || "");
      const nameB = String(b.full_name || "");
      const grpA = String(a.group_label || "").trim();
      const grpB = String(b.group_label || "").trim();
      if (mode === "za") return nameB.localeCompare(nameA, "id");
      if (mode === "group") {
        if (!grpA && grpB) return 1;
        if (grpA && !grpB) return -1;
        const gCmp = grpA.localeCompare(grpB, "id", { numeric: true });
        if (gCmp !== 0) return gCmp;
        return nameA.localeCompare(nameB, "id");
      }
      if (mode === "pkg") {
        const pCmp = (pkgRank[a._pkg] ?? 9) - (pkgRank[b._pkg] ?? 9);
        if (pCmp !== 0) return pCmp;
        if (grpA && grpB) {
          const gCmp = grpA.localeCompare(grpB, "id", { numeric: true });
          if (gCmp !== 0) return gCmp;
        }
        return nameA.localeCompare(nameB, "id");
      }
      return nameA.localeCompare(nameB, "id");
    });
    return arr;
  };

  const buildGroupedRows = (items, mode, colSpan, renderRow) => {
    if (mode !== "group" && mode !== "pkg") {
      return items.map((x, idx) => renderRow(x, idx)).join("");
    }
    const counts = new Map();
    const getKey = (x) => {
      if (mode === "group") {
        return String(x.group_label || "").trim() || (x._pkg === "admin" ? "Admin / Panitia" : "Belum Masuk Kelompok");
      }
      return x._pkg === "kambing" ? "Paket Kambing" : x._pkg === "admin" ? "Akun Admin / Panitia" : "Paket Sapi";
    };
    items.forEach((x) => {
      const k = getKey(x);
      counts.set(k, (counts.get(k) || 0) + 1);
    });
    let lastKey = null;
    let out = "";
    items.forEach((x, idx) => {
      const k = getKey(x);
      if (k !== lastKey) {
        out += `<tr class="group-divider-row"><td colspan="${colSpan}" style="background:var(--surface-soft,#f2efe6);font-weight:700;color:#123c31;padding:8px 12px;font-size:12.5px;letter-spacing:0.02em;">${esc(k)} <span style="font-weight:500;color:#5c6862;">(${counts.get(k)})</span></td></tr>`;
        lastKey = k;
      }
      out += renderRow(x, idx);
    });
    return out;
  };

  // --- A: Tabel Daftar Shohibul ---
  const enrichedParticipants = participants
    .map((x) => ({ ...x, _pkg: getPkgType(x) }))
    .filter((x) => state.shbPkgFilter === "ALL" || x._pkg === state.shbPkgFilter);
  const sortedParticipants = sortAdminItems(enrichedParticipants, state.shbSort);
  const allDepsForPkg = state.adminDataCache?.allRes?.deposits || [];
  const shbTableRows = buildGroupedRows(sortedParticipants, state.shbSort, 6, (x, idx) => {
    const missingData = !String(x.email || "").trim() || !String(x.address || "").trim();
    const pkgs = getShohibulPackages(x);
    const verifiedSum = allDepsForPkg
      .filter((d) => d && d.shohibul_id === x.shohibul_id && d.status === "verified" && !d.deleted_at)
      .reduce((sum, d) => sum + Number(d.amount || 0), 0);
    const expanded = Boolean(state._expandedShbPkgs && state._expandedShbPkgs.has(x.shohibul_id));
    const pkgSubRows = pkgs.map((p, pi) => {
      const isK = String(p.program_id || "").toUpperCase().includes("KAMBING");
      const sl = computePackageSlice(pkgs, pi, verifiedSum);
      const grpTxt = p.group_label ? ` · ${esc(p.group_label)}` : "";
      const canDelPkg = true;
      return `
      <tr class="shb-pkg-subrow${expanded ? "" : " hidden"}" data-parent-shb="${esc(x.shohibul_id)}" style="background:#faf8f2;">
        <td></td>
        <td colspan="2" style="padding:8px 12px 8px 24px;font-size:12.5px;">
          <strong style="color:#123c31;">Paket ${pi + 1}:</strong> ${isK ? "Kambing" : "Qurban Kolektif Sapi"}
          <span class="badge ${isK ? "b-pending" : "b-verified"}" style="margin-left:6px;">${esc(p.label || (isK ? "1 Ekor Kambing" : "1/7 Sapi Kolektif"))}</span>${grpTxt}
          <div class="row-sub">Terisi: <strong>${fmtRp(sl.verified)}</strong> (${sl.pct}%) · Kekurangan: ${fmtRp(sl.remaining)}</div>
        </td>
        <td style="font-size:12px;">
          <span class="badge ${sl.remaining === 0 ? "b-verified" : "b-pending"}">${sl.remaining === 0 ? "Lunas" : "Berjalan"}</span>
        </td>
        <td class="num" style="font-size:12.5px;">${fmtRp(sl.target)}</td>
        <td style="white-space:nowrap;">
          <button class="btn btn-outline btn-sm" type="button" onclick="openShohibulDetail('${esc(x.shohibul_id)}', ${pi})">Detail</button>
          ${canDelPkg ? `<button class="btn btn-danger btn-sm" type="button" onclick="deleteShohibulPackage('${esc(x.shohibul_id)}', '${esc(p.pkg_id || ("PKG-" + (pi + 1)))}', '${esc(p.label || "Paket")}')">Hapus</button>` : ""}
        </td>
      </tr>`;
    }).join("");
    return `
    <tr class="shb-row" data-search="${esc(((x.full_name || "") + " " + (x.shohibul_code || "") + " " + (x.group_label || "") + " " + (x.username || "") + " " + (x.email || "") + " " + (x.address || "") + " " + getPkgLabel(x._pkg)).toLowerCase())}">
      <td>${idx + 1}</td>
      <td>
        <button type="button" onclick="openShohibulDetail('${esc(x.shohibul_id)}')" style="background:none;border:0;padding:0;margin:0;text-align:left;cursor:pointer;color:#123c31;font:inherit;font-weight:700;text-decoration:underline;text-decoration-color:rgba(18,60,49,0.28);text-underline-offset:3px;" title="Lihat rincian data diri">${esc(x.full_name)}</button>
        <div class="row-sub">${esc(x.shohibul_code)} · @${esc(x.username || "-")}${x.owner_username && x.owner_username !== x.username ? ` · <span class="badge b-info" style="font-size:10.5px;">Dikelola: @${esc(x.owner_username)}</span>` : ""}</div>
        <button type="button" class="btn btn-outline btn-sm" style="width:auto;margin-top:5px;padding:2px 8px;font-size:11.5px;" onclick="toggleShbPkgDropdown('${esc(x.shohibul_id)}')">${expanded ? "▴ Sembunyikan" : "▾ Lihat"} ${pkgs.length} Paket</button>
      </td>
      <td>
        <div>${esc(x.phone || "—")}</div>
        ${x.email ? `<div class="row-sub">${esc(x.email)}</div>` : ""}
        ${x.address ? `<div class="row-sub" style="max-width:220px;">${esc(x.address)}</div>` : ""}
        ${missingData ? `<span class="badge b-pending" style="margin-top:3px;">Data Belum Lengkap</span>` : ""}
      </td>
      <td>${esc(x.group_label || "—")}<div class="row-sub" style="display:flex;gap:4px;flex-wrap:wrap;margin-top:3px;">${pkgs.map((p, i) => {
        const isK = String(p.program_id || "").toUpperCase().includes("KAMBING");
        return `<span class="badge ${isK ? "b-pending" : "b-verified"}">P${i + 1}: ${esc(p.label || getPkgLabel(isK ? "kambing" : "sapi"))}</span>`;
      }).join("")}</div></td>
      <td class="num">${fmtRp(Number(x.target_amount) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL)}</td>
      <td style="white-space:nowrap;">
        <button class="btn btn-outline btn-sm" type="button" onclick="openEditShohibul('${esc(x.shohibul_id)}')">Ubah</button>
        <button class="btn btn-danger btn-sm" type="button" onclick="deleteShohibul('${esc(x.shohibul_id)}')">Hapus</button>
      </td>
    </tr>
    ${pkgSubRows}
  `;
  });

  // --- A.1: Antrean Persetujuan Akun ---
  const userRows = q.pending_users.map((u) => `
    <div class="row-item">
      <div class="row-main">
        <div class="row-title"><button type="button" onclick="openPendingUserDetail('${esc(u.user_id)}')" style="background:none;border:0;padding:0;margin:0;text-align:left;cursor:pointer;color:#123c31;font:inherit;font-weight:700;text-decoration:underline;text-decoration-color:rgba(18,60,49,0.28);text-underline-offset:3px;" title="Lihat rincian data pendaftar">${esc(u.full_name)}</button></div>
        <div class="row-sub">WA: ${esc(u.phone)}${u.email ? ` · Email: ${esc(u.email)}` : ""}</div>
        <div class="actions-inline">
          <button class="btn btn-primary btn-sm" type="button" onclick="approveUser('${esc(u.user_id)}')">Terima</button>
          <button class="btn btn-outline btn-sm" type="button" onclick="rejectUser('${esc(u.user_id)}')">Tolak</button>
          <button class="btn btn-danger btn-sm" type="button" onclick="deletePendingUser('${esc(u.user_id)}')">Hapus</button>
        </div>
      </div>
    </div>
  `).join("");

  // --- A.2: Antrean Verifikasi Setoran ---
  const depRows = q.pending_deposits.map((d) => {
    const hasProof = String(d.proof_file_id || "").trim().length >= 10;
    const isTransfer = ["transfer", "qris"].includes(String(d.payment_method || "").toLowerCase());
    const metaInfo = `${d.full_name || ""} (${d.shohibul_code || ""}) · ${d.deposit_id || ""} · ${fmtRp(d.amount)}`;
    return `
    <div class="row-item">
      <div class="row-main">
        <div class="row-title"><button type="button" onclick="openShohibulDetail('${esc(d.shohibul_id)}')" style="background:none;border:0;padding:0;margin:0;text-align:left;cursor:pointer;color:#123c31;font:inherit;font-weight:700;text-decoration:underline;text-decoration-color:rgba(18,60,49,0.28);text-underline-offset:3px;" title="Lihat rincian data diri Shohibul">${esc(d.full_name)}</button> <span class="row-sub" style="font-weight:500;">(${esc(d.shohibul_code)})</span></div>
        <div class="row-sub">${esc(d.deposit_id)} · ${esc(d.payment_method)} ${esc(d.destination_bank || "")} · Diunggah: ${esc(formatWibTimestamp(d.server_submitted_at || d.client_submitted_at, d.tx_date))}</div>
        ${d.notes ? `<div class="row-sub" style="margin-top:2px;">Catatan: ${esc(d.notes)}</div>` : ""}
        <div class="actions-inline" style="flex-wrap:wrap;margin-top:8px;">
          ${hasProof ? `<button class="btn btn-outline btn-sm" type="button" style="border-color:var(--emerald-600,#059669);color:var(--emerald-700,#047857);" onclick="window.viewProofModal('${esc(d.proof_file_id)}', '${esc(metaInfo)}')">Lihat Bukti</button>` : (isTransfer ? `<span class="row-sub" style="font-size:11px;color:#b45309;align-self:center;">Tanpa file bukti</span>` : `<span class="row-sub" style="font-size:11px;align-self:center;">Setoran tunai</span>`)}
          <button class="btn btn-primary btn-sm" type="button" onclick="approveDep('${esc(d.deposit_id)}')">Terima</button>
          <button class="btn btn-outline btn-sm" type="button" onclick="rejectDep('${esc(d.deposit_id)}')">Tolak</button>
          <button class="btn btn-danger btn-sm" type="button" onclick="deletePending('${esc(d.deposit_id)}')">Hapus</button>
        </div>
      </div>
      <div class="row-amount">${fmtRp(d.amount)}</div>
    </div>
  `;
  }).join("");

  // --- A.3: Input Setoran atas Nama Shohibul ---
  const optParticipants = participants.map((x) => `<option value="${esc(x.shohibul_id)}">${esc(x.shohibul_code)} — ${esc(x.full_name)}</option>`).join("");

  // --- A.4: Daftar Realisasi (Edit & Hapus) ---
  const realRows = realizations.map((r) => `
    <tr>
      <td>${esc(r.tx_date || "—")}<div class="row-sub">Diunggah: ${esc(formatWibTimestamp(r.created_at, r.tx_date))}</div></td>
      <td><strong>${esc(r.description)}</strong><div class="row-sub">${esc(r.vendor_name || "—")}</div></td>
      <td>${esc(realCats[r.category] || r.category)}</td>
      <td class="num">${fmtRp(r.amount)}</td>
      <td style="white-space:nowrap;">
        <button class="btn btn-outline btn-sm" type="button" onclick="openEditReal('${esc(r.realization_id)}')">Edit</button>
        <button class="btn btn-danger btn-sm" type="button" onclick="deleteRealization('${esc(r.realization_id)}')">Hapus</button>
      </td>
    </tr>
  `).join("");

  // --- A.5: Riwayat Setoran per Jamaah (seluruh Shohibul terverifikasi) ---
  const groupedMap = new Map();
  participants
    .filter((x) => {
      const regOk = !x.registration_status || String(x.registration_status).toLowerCase() === "approved";
      const accOk = !x.account_status || String(x.account_status).toLowerCase() === "active";
      return regOk && accOk;
    })
    .forEach((x) => {
      const key = x.shohibul_id || x.shohibul_code || x.full_name || "unknown";
      groupedMap.set(key, {
        key,
        shohibul_code: x.shohibul_code || "-",
        full_name: x.full_name || "Tanpa Nama",
        verified_total: 0,
        pending_count: 0,
        deposits: []
      });
    });

  allDeps.forEach((d) => {
    const key = d.shohibul_id || d.shohibul_code || d.full_name || "unknown";
    if (!groupedMap.has(key)) {
      groupedMap.set(key, {
        key,
        shohibul_code: d.shohibul_code || "-",
        full_name: d.full_name || "Tanpa Nama",
        verified_total: 0,
        pending_count: 0,
        deposits: []
      });
    }
    const grp = groupedMap.get(key);
    grp.deposits.push(d);
    if (d.status === "verified") grp.verified_total += Number(d.amount || 0);
    if (d.status === "pending" || d.status === "menunggu_pembayaran") grp.pending_count += 1;
  });

  const groupedList = Array.from(groupedMap.values()).sort((a, b) =>
    String(a.shohibul_code).localeCompare(String(b.shohibul_code), "id", { numeric: true })
  );

  const groupedDepHtml = groupedList.map((g) => {
    const gSeqMap = computeDepositSeqMap(g.deposits);
    const rows = g.deposits.map((d) => {
      const bc = d.status === "verified" ? "badge-verified" : d.status === "rejected" ? "badge-rejected" : "badge-pending";
      const seqNum = gSeqMap.get(d.deposit_id) || 1;
      const printBtn = d.status === "verified"
        ? `<button class="btn btn-outline btn-sm" type="button" onclick="openAdminReceipt('${esc(d.deposit_id)}', ${seqNum})">Cetak Kwitansi</button>`
        : "";
      return `
        <tr>
          <td>
            <strong>${esc(d.deposit_id)}</strong>
            <div class="row-sub">Diunggah: ${esc(formatWibTimestamp(d.server_submitted_at || d.client_submitted_at, d.tx_date))}</div>
            ${d.verified_at ? `<div class="row-sub">Disahkan: ${esc(formatWibTimestamp(d.verified_at, d.tx_date))}</div>` : ""}
          </td>
          <td>${esc(d.payment_method || "-")} ${esc(d.destination_bank || "")}</td>
          <td><span class="badge ${bc}">${esc(formatStatusLabel(d.status))}</span></td>
          <td class="num">${fmtRp(d.amount)}</td>
          <td style="white-space:nowrap;">${printBtn} <button class="btn btn-danger btn-sm" type="button" onclick="deleteAnyDeposit('${esc(d.deposit_id)}', '${esc(d.status)}')">Hapus</button></td>
        </tr>
      `;
    }).join("");

    return `
      <details class="jamaah-group" data-search="${esc((g.full_name + " " + g.shohibul_code).toLowerCase())}">
        <summary class="jamaah-group-head">
          <div class="jamaah-group-info">
            <span class="jamaah-group-name">${esc(g.full_name)}</span>
            <span class="row-sub">${esc(g.shohibul_code)} · ${g.deposits.length} setoran${g.pending_count ? ` · <strong style="color:#b45309;">${g.pending_count} pending</strong>` : ""}</span>
          </div>
          <div class="jamaah-group-total">${fmtRp(g.verified_total)}</div>
        </summary>
        <div class="table-wrap jamaah-group-body">
          <table class="data-table">
            <thead><tr><th>ID / Waktu</th><th>Metode</th><th>Status</th><th style="text-align:right;">Nominal</th><th>Aksi</th></tr></thead>
            <tbody>${rows || '<tr><td colspan="5" class="row-sub">Belum ada riwayat setoran.</td></tr>'}</tbody>
          </table>
        </div>
      </details>
    `;
  }).join("");

  let bodyHtml = "";

  if (state.adminTab === "A") {
    let subHtml = "";
    if (state.adminSubTab === "0") {
      subHtml = `
        <div class="section-head" style="margin-bottom:10px;gap:10px;flex-wrap:wrap;align-items:center;">
          <h3 class="card-title" style="margin:0;">Daftar Shohibul Qurban (${sortedParticipants.length}${state.shbPkgFilter !== "ALL" ? ` dari ${participants.length}` : ""})</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="shbSortSelect" class="filter-select" aria-label="Urutkan atau kelompokkan Shohibul">
              <option value="az" ${state.shbSort === "az" ? "selected" : ""}>Urutkan: A–Z</option>
              <option value="za" ${state.shbSort === "za" ? "selected" : ""}>Urutkan: Z–A</option>
              <option value="group" ${state.shbSort === "group" ? "selected" : ""}>Kelompokkan: Kelompok Sapi</option>
              <option value="pkg" ${state.shbSort === "pkg" ? "selected" : ""}>Kelompokkan: Paket Sapi / Kambing</option>
            </select>
            <select id="shbPkgSelect" class="filter-select" aria-label="Filter jenis paket qurban">
              <option value="ALL" ${state.shbPkgFilter === "ALL" ? "selected" : ""}>Semua Paket</option>
              <option value="sapi" ${state.shbPkgFilter === "sapi" ? "selected" : ""}>Paket Sapi</option>
              <option value="kambing" ${state.shbPkgFilter === "kambing" ? "selected" : ""}>Paket Kambing</option>
            </select>
            <input id="filterShbSearch" class="filter-select" type="search" placeholder="Cari nama / kode / kelompok..." style="min-width:200px;" />
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th style="width:44px;">No</th><th>Nama / Akun</th><th>Kontak &amp; Alamat</th><th>Kelompok</th><th style="text-align:right;">Target</th><th>Aksi</th></tr></thead>
            <tbody id="shbTableBody">${shbTableRows || '<tr><td colspan="6" class="row-sub">Belum ada data Shohibul.</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (state.adminSubTab === "1") {
      subHtml = `
        <h3 class="card-title">1. Antrean Persetujuan Akun (${q.pending_users.length})</h3>
        <div class="row-list">${userRows || '<div class="row-sub">Tidak ada akun menunggu persetujuan.</div>'}</div>
      `;
    } else if (state.adminSubTab === "2") {
      subHtml = `
        <h3 class="card-title">2. Antrean Verifikasi Setoran (${q.pending_deposits.length})</h3>
        <div class="row-list">${depRows || '<div class="row-sub">Tidak ada setoran menunggu verifikasi.</div>'}</div>
      `;
    } else if (state.adminSubTab === "3") {
      subHtml = `
        <h3 class="card-title">3. Input Setoran atas Nama Shohibul</h3>
        <p class="card-desc">Pilih <strong>Tunai</strong> untuk verifikasi langsung &amp; terbit kwitansi, atau <strong>Transfer / QRIS</strong> (unggah bukti opsional) untuk masuk antrean cek mutasi.</p>
        <form id="adminCashForm" style="max-width:520px;">
          <div class="field">
            <label for="admShohibul">Pilih Shohibul</label>
            <select id="admShohibul" required>${optParticipants}</select>
          </div>
          <div class="field">
            <label for="admMethod">Metode Setoran</label>
            <select id="admMethod" required>
              <option value="cash">Tunai (Verifikasi Langsung)</option>
              <option value="transfer">Transfer Bank (BSI / BCA)</option>
              <option value="qris">QRIS Statis</option>
            </select>
          </div>
          <div id="admTransferFields" class="hidden">
            <div class="field" id="admBankWrap">
              <label for="admBank">Pilih Bank Tujuan</label>
              <select id="admBank">
                <option value="BSI">Bank BSI</option>
                <option value="BCA">Bank BCA</option>
              </select>
            </div>
            <div class="field">
              <label for="admProof">Unggah Bukti Pembayaran (JPG / PNG, opsional)</label>
              <input id="admProof" type="file" accept="image/jpeg,image/png" />
            </div>
          </div>
          <div class="field">
            <label for="admAmount">Nominal (Rp)</label>
            <input id="admAmount" type="number" min="1000" step="1000" required />
          </div>
          <div class="field">
            <label for="admNotes">Catatan</label>
            <input id="admNotes" value="Setoran diterima oleh Admin" />
          </div>
          <button class="btn btn-gold" type="submit">Simpan Setoran</button>
        </form>
      `;
    } else if (state.adminSubTab === "4") {
      subHtml = `
        <h3 class="card-title">4. Catat & Edit Realisasi Dana</h3>
        <form id="adminRealForm" style="max-width:520px;margin-bottom:22px;">
          <div class="field">
            <label for="realCat">Kategori Realisasi</label>
            <select id="realCat" required>
              <option value="sapi_limosin">Setoran Kandang (Sapi Limosin)</option>
              <option value="sapi_madura">Setoran Kandang (Sapi Madura)</option>
              <option value="inventaris">Inventaris</option>
              <option value="operasional">Operasional (Konsumsi/Penyembelihan/Distribusi)</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>
          <div class="field">
            <label for="realDesc">Uraian Pengeluaran</label>
            <input id="realDesc" required placeholder="contoh: Pembelian konsumsi panitia" />
          </div>
          <div class="field">
            <label for="realVendor">Vendor / Penerima</label>
            <input id="realVendor" placeholder="contoh: Kandang H. Saidi" />
          </div>
          <div class="field">
            <label for="realAmount">Nominal (Rp)</label>
            <input id="realAmount" type="number" min="1000" step="1000" required />
          </div>
          <button class="btn btn-primary" type="submit">Simpan Realisasi Baru</button>
        </form>

        <h4 style="margin:0 0 10px;font-size:14px;">Daftar Realisasi Dana (${realizations.length})</h4>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Tanggal</th><th>Uraian / Mitra</th><th>Kategori</th><th style="text-align:right;">Nominal</th><th>Aksi</th></tr></thead>
            <tbody>${realRows || '<tr><td colspan="5" class="row-sub">Belum ada data realisasi.</td></tr>'}</tbody>
          </table>
        </div>
      `;
    } else if (state.adminSubTab === "5") {
      subHtml = `
        <div class="section-head" style="margin-bottom:8px;gap:12px;flex-wrap:wrap;">
          <div>
            <h3 class="card-title" style="margin:0;">5. Riwayat Setoran Tabungan per Jamaah (${groupedList.length} Jamaah · ${allDeps.length} Setoran)</h3>
            <p class="card-desc" style="margin:4px 0 0;">Klik nama jamaah untuk melihat rincian setoran. Penghapusan menggunakan <em>soft delete</em> & tercatat di audit log.</p>
          </div>
          <input id="filterAllDepJamaah" class="filter-select" type="search" placeholder="Cari nama / kode..." style="min-width:210px;" />
        </div>
        <div id="adminReceiptArea" class="hidden" style="margin:12px 0;"></div>
        <div id="jamaahGroupList" class="jamaah-group-list">
          ${groupedDepHtml || '<div class="row-sub">Belum ada riwayat setoran.</div>'}
        </div>
      `;
    }

    bodyHtml = `
      <div class="card">
        ${subHtml}
      </div>
    `;
  } else if (state.adminTab === "B" && isMaster) {
    bodyHtml = `
      <div class="card">
        <h3 class="card-title">B. Buat / Tambahkan Akun Username dan Password Admin</h3>
        <p class="card-desc">Khusus Master Admin: buat akun Admin Panitia baru yang langsung aktif.</p>
        <form id="createAdminForm" style="max-width:480px;">
          <div class="field">
            <label for="newAdminName">Nama Lengkap Admin</label>
            <input id="newAdminName" required placeholder="contoh: Bendahara Qurban" />
          </div>
          <div class="field">
            <label for="newAdminUsername">Username Admin</label>
            <input id="newAdminUsername" required placeholder="contoh: admin.bendahara" />
          </div>
          <div class="field">
            <label for="newAdminPhone">Nomor WhatsApp (opsional)</label>
            <input id="newAdminPhone" type="tel" placeholder="08xxxxxxxxxx" />
          </div>
          <div class="field">
            <label for="newAdminPassword">Password Admin (min. 8 karakter)</label>
            <input id="newAdminPassword" type="password" minlength="8" required placeholder="Minimal 8 karakter" />
          </div>
          <button class="btn btn-primary btn-sm" type="submit">Buat Akun Admin</button>
        </form>
        <div id="createAdminMsg" class="hidden" style="margin-top:10px;"></div>
      </div>
    `;
  } else if (state.adminTab === "D" && isMaster) {
    const cfg = state.siteSettings || DEFAULT_SITE_SETTINGS;
    const presetCards = Object.entries(THEME_PRESETS).map(([k, p]) => {
      const act = cfg.theme_preset === k;
      return `<button type="button" class="btn btn-sm ${act ? "btn-primary" : "btn-outline"}" data-theme-preset="${k}" style="width:auto;display:inline-flex;align-items:center;gap:8px;">
        <span style="width:14px;height:14px;border-radius:50%;background:${p.vars["--emerald-800"]};border:2px solid ${p.vars["--mint-hero-start"]};display:inline-block;"></span>
        <span>${esc(p.label)}</span>
      </button>`;
    }).join("");
    bodyHtml = `
      <div class="card">
        <h3 class="card-title">Pengaturan Website & Tampilan</h3>
        <p class="card-desc">Ubah identitas, teks Beranda, kontak, rekening, harga paket, dan preset warna langsung dari dashboard tanpa menyentuh kode.</p>
        <form id="siteSettingsForm">
          <div style="margin-bottom:16px;">
            <label style="display:block;font-weight:700;font-size:13px;margin-bottom:8px;">Preset Warna Tema</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;" id="themePresetGroup">${presetCards}</div>
            <input type="hidden" id="set_theme_preset" value="${esc(cfg.theme_preset)}" />
          </div>
          <div style="margin-bottom:16px;padding:12px 14px;background:var(--emerald-50);border:1px solid var(--slate-200);border-radius:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--emerald-950);margin-bottom:10px;">Input Warna Kustom (Opsional)</div>
            <div class="grid-3" style="gap:10px;">
              <div class="field" style="margin:0;">
                <label for="set_color_primary">Warna Primer (Header/Tombol)</label>
                <div style="display:flex;gap:6px;align-items:center;">
                  <input id="pick_color_primary" type="color" value="${/^#[0-9a-fA-F]{6}$/.test(cfg.color_primary) ? esc(cfg.color_primary) : esc((THEME_PRESETS[cfg.theme_preset] || THEME_PRESETS.mint_sand).vars["--emerald-800"])}" style="width:40px;height:36px;padding:2px;border:1px solid var(--slate-200);border-radius:6px;background:#fff;cursor:pointer;" />
                  <input id="set_color_primary" type="text" placeholder="#1b3a33" maxlength="7" value="${esc(cfg.color_primary)}" style="flex:1;" />
                </div>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_color_secondary">Warna Sekunder (Aksen/Progres)</label>
                <div style="display:flex;gap:6px;align-items:center;">
                  <input id="pick_color_secondary" type="color" value="${/^#[0-9a-fA-F]{6}$/.test(cfg.color_secondary) ? esc(cfg.color_secondary) : esc((THEME_PRESETS[cfg.theme_preset] || THEME_PRESETS.mint_sand).vars["--emerald-600"])}" style="width:40px;height:36px;padding:2px;border:1px solid var(--slate-200);border-radius:6px;background:#fff;cursor:pointer;" />
                  <input id="set_color_secondary" type="text" placeholder="#3e8375" maxlength="7" value="${esc(cfg.color_secondary)}" style="flex:1;" />
                </div>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_color_bg">Warna Latar Halaman</label>
                <div style="display:flex;gap:6px;align-items:center;">
                  <input id="pick_color_bg" type="color" value="${/^#[0-9a-fA-F]{6}$/.test(cfg.color_bg) ? esc(cfg.color_bg) : esc((THEME_PRESETS[cfg.theme_preset] || THEME_PRESETS.mint_sand).vars["--bg"])}" style="width:40px;height:36px;padding:2px;border:1px solid var(--slate-200);border-radius:6px;background:#fff;cursor:pointer;" />
                  <input id="set_color_bg" type="text" placeholder="#f3f8f6" maxlength="7" value="${esc(cfg.color_bg)}" style="flex:1;" />
                </div>
              </div>
            </div>
            <div class="alert alert-info" style="margin:10px 0 0;font-size:12px;line-height:1.55;">
              <strong>Ketentuan Input Preset Warna:</strong>
              <ul style="margin:4px 0 0 18px;padding:0;">
                <li>Format wajib kode hex <strong>6 digit</strong> diawali <code>#</code> (contoh: <code>#1b3a33</code>).</li>
                <li>Pastikan kontras teks terhadap latar nyaman dibaca (disarankan minimal <strong>4.5:1</strong>, hindari teks terang di atas latar terang).</li>
                <li><strong>Primer:</strong> tombol utama &amp; judul · <strong>Sekunder:</strong> progres &amp; aksen · <strong>Latar:</strong> canvas halaman.</li>
                <li>Kosongkan kolom untuk memakai warna bawaan dari preset yang dipilih.</li>
              </ul>
            </div>
          </div>
          <div style="margin-bottom:16px;padding:12px 14px;background:var(--sand-soft);border:1px solid var(--sand-border);border-radius:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--emerald-950);margin-bottom:10px;">Tipografi (Jenis, Warna &amp; Style Font)</div>
            <div class="grid-2" style="gap:10px;">
              <div class="field" style="margin:0;">
                <label for="set_font_family">Jenis Font</label>
                <select id="set_font_family">
                  ${FONT_OPTIONS.map((f) => `<option value="${esc(f.value)}" ${cfg.font_family === f.value ? "selected" : ""}>${esc(f.label)}</option>`).join("")}
                </select>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_font_color">Warna Font Utama</label>
                <div style="display:flex;gap:6px;align-items:center;">
                  <input id="pick_font_color" type="color" value="${/^#[0-9a-fA-F]{6}$/.test(cfg.font_color) ? esc(cfg.font_color) : "#1d2d29"}" style="width:40px;height:36px;padding:2px;border:1px solid var(--slate-200);border-radius:6px;background:#fff;cursor:pointer;" />
                  <input id="set_font_color" type="text" placeholder="#1d2d29" maxlength="7" value="${esc(cfg.font_color)}" style="flex:1;" />
                </div>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_font_style">Style Font</label>
                <select id="set_font_style">
                  <option value="normal" ${cfg.font_style !== "italic" ? "selected" : ""}>Normal (Tegak)</option>
                  <option value="italic" ${cfg.font_style === "italic" ? "selected" : ""}>Italic (Miring)</option>
                </select>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_font_weight">Ketebalan Font</label>
                <select id="set_font_weight">
                  <option value="400" ${cfg.font_weight === "400" ? "selected" : ""}>Regular (400)</option>
                  <option value="500" ${cfg.font_weight === "500" ? "selected" : ""}>Medium (500)</option>
                  <option value="600" ${cfg.font_weight === "600" ? "selected" : ""}>Semi-Bold (600)</option>
                  <option value="700" ${cfg.font_weight === "700" ? "selected" : ""}>Bold (700)</option>
                </select>
              </div>
            </div>
          </div>
          <div style="margin-bottom:16px;padding:12px 14px;background:var(--emerald-50);border:1px solid var(--slate-200);border-radius:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--emerald-950);margin-bottom:10px;">Ornamen Header (islamic-pattern.png)</div>
            <div class="grid-2" style="gap:10px;">
              <div class="field" style="margin:0;">
                <label for="set_header_pattern_enabled">Tampilkan Ornamen Header</label>
                <select id="set_header_pattern_enabled">
                  <option value="yes" ${cfg.header_pattern_enabled !== "no" ? "selected" : ""}>Aktif (Tampilkan)</option>
                  <option value="no" ${cfg.header_pattern_enabled === "no" ? "selected" : ""}>Nonaktif (Sembunyikan)</option>
                </select>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_header_pattern_blend">Mode Paduan Warna</label>
                <select id="set_header_pattern_blend">
                  <option value="multiply" ${cfg.header_pattern_blend === "multiply" ? "selected" : ""}>Multiply (Tegas di Latar Terang)</option>
                  <option value="normal" ${cfg.header_pattern_blend === "normal" ? "selected" : ""}>Normal (Asli)</option>
                  <option value="soft-light" ${cfg.header_pattern_blend === "soft-light" ? "selected" : ""}>Soft Light (Halus)</option>
                  <option value="overlay" ${cfg.header_pattern_blend === "overlay" ? "selected" : ""}>Overlay (Kontras)</option>
                </select>
              </div>
              <div class="field" style="margin:0;">
                <label for="set_header_pattern_opacity">Transparansi: <span id="lblPatOp">${esc(cfg.header_pattern_opacity)}</span></label>
                <input id="set_header_pattern_opacity" type="range" min="0" max="1" step="0.02" value="${esc(cfg.header_pattern_opacity)}" />
              </div>
              <div class="field" style="margin:0;">
                <label for="set_header_pattern_size">Ukuran Motif: <span id="lblPatSz">${esc(cfg.header_pattern_size)}px</span></label>
                <input id="set_header_pattern_size" type="range" min="60" max="320" step="5" value="${esc(cfg.header_pattern_size)}" />
              </div>
            </div>
          </div>
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="set_site_name">Nama Majelis / Lembaga</label><input id="set_site_name" type="text" value="${esc(cfg.site_name)}" required /></div>
            <div class="field"><label for="set_site_subtitle">Subjudul Header</label><input id="set_site_subtitle" type="text" value="${esc(cfg.site_subtitle)}" required /></div>
          </div>
          <div class="field"><label for="set_hero_title">Judul Hero Beranda</label><input id="set_hero_title" type="text" value="${esc(cfg.hero_title)}" required /></div>
          <div class="field"><label for="set_hero_p1">Paragraf Pembuka 1</label><textarea id="set_hero_p1" rows="3">${esc(cfg.hero_p1)}</textarea></div>
          <div class="field"><label for="set_hero_p2">Paragraf Pembuka 2</label><textarea id="set_hero_p2" rows="3">${esc(cfg.hero_p2)}</textarea></div>
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="set_closing_title">Judul Penutup Beranda</label><input id="set_closing_title" type="text" value="${esc(cfg.closing_title)}" /></div>
            <div class="field"><label for="set_closing_tagline">Tagline Penutup</label><input id="set_closing_tagline" type="text" value="${esc(cfg.closing_tagline)}" /></div>
          </div>
          <div style="margin:14px 0;padding:12px 14px;background:var(--emerald-50);border:1px solid var(--slate-200);border-radius:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--emerald-950);margin-bottom:10px;">Hero Halaman Daftar Tabungan Qurban (Publik)</div>
            <div class="grid-2" style="gap:10px;">
              <div class="field" style="margin:0;"><label for="set_daftar_hero_pill">Label Atas (Pill)</label><input id="set_daftar_hero_pill" type="text" value="${esc(cfg.daftar_hero_pill)}" /></div>
              <div class="field" style="margin:0;"><label for="set_daftar_hero_title">Judul Hero Daftar Program</label><input id="set_daftar_hero_title" type="text" value="${esc(cfg.daftar_hero_title)}" /></div>
            </div>
            <div class="field" style="margin-top:10px;"><label for="set_daftar_hero_desc">Deskripsi Hero Daftar Program</label><textarea id="set_daftar_hero_desc" rows="2">${esc(cfg.daftar_hero_desc)}</textarea></div>
            <div class="field" style="margin:0;"><label for="set_daftar_hero_note">Catatan Sunnah (Bawah Kartu Dalil)</label><textarea id="set_daftar_hero_note" rows="2">${esc(cfg.daftar_hero_note)}</textarea></div>
          </div>
          <div class="field"><label for="set_closing_body">Pesan Penutup Beranda</label><textarea id="set_closing_body" rows="3">${esc(cfg.closing_body)}</textarea></div>
          <hr style="border:0;border-top:1px solid var(--slate-200);margin:16px 0;" />
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="set_admin_wa">Nomor WhatsApp Admin (62...)</label><input id="set_admin_wa" type="text" value="${esc(cfg.admin_wa)}" /></div>
            <div class="field"><label for="set_admin_email">Email Admin</label><input id="set_admin_email" type="email" value="${esc(cfg.admin_email)}" /></div>
          </div>
          <div class="grid-3" style="gap:10px;">
            <div class="field"><label for="set_bank1_name">Bank 1</label><input id="set_bank1_name" type="text" value="${esc(cfg.bank1_name)}" /></div>
            <div class="field"><label for="set_bank1_no">No. Rekening 1</label><input id="set_bank1_no" type="text" value="${esc(cfg.bank1_no)}" /></div>
            <div class="field"><label for="set_bank1_holder">Atas Nama 1</label><input id="set_bank1_holder" type="text" value="${esc(cfg.bank1_holder)}" /></div>
          </div>
          <div class="grid-3" style="gap:10px;">
            <div class="field"><label for="set_bank2_name">Bank 2</label><input id="set_bank2_name" type="text" value="${esc(cfg.bank2_name)}" /></div>
            <div class="field"><label for="set_bank2_no">No. Rekening 2</label><input id="set_bank2_no" type="text" value="${esc(cfg.bank2_no)}" /></div>
            <div class="field"><label for="set_bank2_holder">Atas Nama 2</label><input id="set_bank2_holder" type="text" value="${esc(cfg.bank2_holder)}" /></div>
          </div>
          <hr style="border:0;border-top:1px solid var(--slate-200);margin:16px 0;" />
          <div class="field" style="max-width:280px;"><label for="set_unit_price">Harga per Paket (Rp)</label><input id="set_unit_price" type="number" min="100000" max="50000000" step="50000" value="${esc(cfg.unit_price)}" required /></div>
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="set_sapi_name">Judul Paket Sapi</label><input id="set_sapi_name" type="text" value="${esc(cfg.sapi_name)}" /></div>
            <div class="field"><label for="set_kambing_name">Judul Paket Kambing</label><input id="set_kambing_name" type="text" value="${esc(cfg.kambing_name)}" /></div>
          </div>
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="set_sapi_desc">Deskripsi Paket Sapi</label><textarea id="set_sapi_desc" rows="2">${esc(cfg.sapi_desc)}</textarea></div>
            <div class="field"><label for="set_kambing_desc">Deskripsi Paket Kambing</label><textarea id="set_kambing_desc" rows="2">${esc(cfg.kambing_desc)}</textarea></div>
          </div>
          <hr style="border:0;border-top:1px solid var(--slate-200);margin:16px 0;" />
          <div style="margin-bottom:14px;padding:12px 14px;background:var(--sand-soft);border:1px solid var(--sand-border);border-radius:10px;">
            <div style="font-weight:700;font-size:13px;color:var(--emerald-950);margin-bottom:10px;">Pesan Hangat &amp; Doa Jamaah</div>
            <div class="field"><label for="set_msg_lunas">Ucapan Saat Tabungan Lunas (100%)</label><textarea id="set_msg_lunas" rows="2">${esc(cfg.msg_lunas)}</textarea></div>
            <div class="field"><label for="set_msg_first_deposit">Ucapan Setoran Pertama</label><textarea id="set_msg_first_deposit" rows="2">${esc(cfg.msg_first_deposit)}</textarea></div>
            <div class="field"><label for="set_msg_pending">Pesan Saat Setoran Menunggu Verifikasi</label><textarea id="set_msg_pending" rows="2">${esc(cfg.msg_pending)}</textarea></div>
            <div class="grid-2" style="gap:10px;">
              <div class="field" style="margin:0;"><label for="set_msg_empty_history">Pesan Riwayat Kosong</label><textarea id="set_msg_empty_history" rows="2">${esc(cfg.msg_empty_history)}</textarea></div>
              <div class="field" style="margin:0;"><label for="set_msg_error_fallback">Pesan Gangguan Koneksi (Ramah)</label><textarea id="set_msg_error_fallback" rows="2">${esc(cfg.msg_error_fallback)}</textarea></div>
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:8px;">
            <button class="btn btn-primary" type="submit" id="saveSiteSettingsBtn" style="width:auto;">Simpan Pengaturan</button>
            <button class="btn btn-outline btn-sm" type="button" id="resetSiteSettingsBtn" style="width:auto;">Kembalikan ke Bawaan</button>
          </div>
          <div id="siteSettingsMsg" class="hidden" style="margin-top:12px;"></div>
        </form>
      </div>
    `;
  } else if (state.adminTab === "E") {
    const bList = Array.isArray(state.publicSummaryCache?.broadcasts) ? state.publicSummaryCache.broadcasts : [];
    const roleMap = { all: "Semua Akun", shohibul: "Semua Shohibul", admin: "Khusus Admin & Panitia" };
    bodyHtml = `
      <div class="card" style="margin-bottom:16px;">
        <h3 class="card-title">Kirim Pemberitahuan ke Lonceng</h3>
        <p class="card-desc">Pesan akan langsung muncul di ikon lonceng notifikasi akun tujuan dan otomatis terhitung sebagai pesan baru (belum dibaca).</p>
        <form id="broadcastForm" style="max-width:640px;">
          <div class="grid-2" style="gap:12px;">
            <div class="field"><label for="bcTitle">Judul Pemberitahuan</label><input id="bcTitle" type="text" maxlength="100" placeholder="Contoh: Jadwal Setoran Bulan Syawal" required /></div>
            <div class="field">
              <label for="bcTarget">Target Penerima</label>
              <select id="bcTarget">
                <option value="all">Semua Akun (Shohibul &amp; Admin)</option>
                <option value="shohibul">Semua Akun Shohibul</option>
                <option value="admin">Khusus Admin &amp; Panitia</option>
              </select>
            </div>
          </div>
          <div class="field"><label for="bcMessage">Isi Pesan</label><textarea id="bcMessage" rows="3" maxlength="500" placeholder="Tulis pengumuman singkat dan jelas..." required></textarea></div>
          <button class="btn btn-primary" type="submit" id="sendBroadcastBtn" style="width:auto;">Kirim ke Lonceng</button>
          <div id="broadcastMsg" class="hidden" style="margin-top:12px;"></div>
        </form>
      </div>
      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;">Riwayat Pemberitahuan Terkirim (${bList.length})</h3>
        ${bList.length ? `
        <div class="table-wrap">
          <table class="mobile-stack-table">
            <thead><tr><th>Judul &amp; Pesan</th><th>Target</th><th>Dikirim</th><th>Aksi</th></tr></thead>
            <tbody>
              ${bList.map((bc) => `
              <tr>
                <td class="cell-head"><strong>${esc(bc.title)}</strong><div class="row-sub" style="margin-top:4px;white-space:normal;">${esc(bc.message)}</div></td>
                <td><span class="badge b-verified">${esc(roleMap[bc.target_role] || "Semua Akun")}</span></td>
                <td><div class="row-sub">${esc(formatWibTimestamp(bc.created_at, ""))}</div><div class="row-sub">Oleh: ${esc(bc.created_by || "Admin")}</div></td>
                <td class="cell-action"><button type="button" class="btn btn-sm" style="background:var(--danger-bg);color:var(--danger);border:1px solid var(--danger-border);width:auto;" data-del-bc="${esc(bc.broadcast_id)}">Hapus</button></td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<p class="card-desc" style="margin:0;">Belum ada pemberitahuan siaran yang dikirim.</p>`}
      </div>
    `;
  } else if (state.adminTab === "F") {
    bodyHtml = `
      <div class="card">
        <h3 class="card-title">F. Kalkulator Daging, Tulang, Jeroan &amp; Kulit</h3>
        <p class="card-desc">Hitung estimasi hasil penyembelihan berdasarkan <strong>bobot hidup (kg)</strong> per ekor sapi atau kambing. Semua persentase rumus dapat disesuaikan sesuai kondisi ternak.</p>
        <div class="grid-3" style="gap:12px;margin-bottom:14px;">
          <div class="field" style="margin:0;">
            <label for="calcAnimal">Jenis Hewan</label>
            <select id="calcAnimal">
              <option value="sapi">Sapi</option>
              <option value="kambing">Kambing / Domba</option>
            </select>
          </div>
          <div class="field" style="margin:0;">
            <label for="calcWeight">Bobot Hidup per Ekor (kg)</label>
            <input id="calcWeight" type="number" min="10" max="1500" step="1" value="300" />
          </div>
          <div class="field" style="margin:0;">
            <label for="calcCount">Jumlah Ekor</label>
            <input id="calcCount" type="number" min="1" max="500" step="1" value="1" />
          </div>
        </div>
        <div class="grid-3" style="gap:10px;margin-bottom:14px;">
          <div class="field" style="margin:0;"><label for="pctDaging">Rumus Daging Murni (%)</label><input id="pctDaging" type="number" min="1" max="80" step="0.5" value="35" /></div>
          <div class="field" style="margin:0;"><label for="pctTulang">Rumus Tulang (%)</label><input id="pctTulang" type="number" min="1" max="50" step="0.5" value="12" /></div>
          <div class="field" style="margin:0;"><label for="pctJeroan">Rumus Jeroan (%)</label><input id="pctJeroan" type="number" min="1" max="40" step="0.5" value="10" /></div>
          <div class="field" style="margin:0;"><label for="pctKulit">Rumus Kulit (%)</label><input id="pctKulit" type="number" min="1" max="30" step="0.5" value="8" /></div>
          <div class="field" style="margin:0;"><label for="calcPackKg">Berat per Kantong (kg)</label><input id="calcPackKg" type="number" min="0.2" max="10" step="0.1" value="1.0" /></div>
          <div class="field" style="margin:0;display:flex;align-items:flex-end;">
            <button type="button" class="btn btn-outline btn-sm" id="calcResetBtn" style="width:100%;">Reset Persentase Standar</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:14px;">
          <input id="calcLabel" type="text" placeholder="Label opsional (mis: Sapi Pak Ahmad)" style="flex:1;min-width:190px;padding:9px 12px;border:1px solid var(--border);border-radius:10px;font:inherit;" />
          <button type="button" class="btn btn-primary btn-sm" id="calcAddRecapBtn" style="width:auto;">+ Tambah Sapi ke-1</button>
        </div>
        <div class="grid-3" id="calcResultsGrid" style="gap:10px;margin-bottom:14px;"></div>
        <div class="alert alert-info" style="font-size:12.5px;line-height:1.6;margin:0;" id="calcFormulaBox"></div>
      </div>
      <div class="card" style="margin-top:14px;" id="calcRecapCard">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
          <div>
            <h3 class="card-title" style="margin:0;">Rekap Total Hewan Qurban</h3>
            <p class="card-desc" style="margin:2px 0 0;">Akumulasi otomatis daging, tulang, jeroan, kulit, karkas, dan estimasi kantong dari setiap hewan yang ditambahkan.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm hidden" id="calcClearRecapBtn" style="width:auto;color:var(--danger);border-color:var(--danger-border);">Kosongkan Rekap</button>
        </div>
        <div class="grid-3" id="calcRecapKpi" style="gap:10px;margin-bottom:14px;"></div>
        <div id="calcRecapTableWrap"></div>
      </div>
    `;
  } else if (state.adminTab === "G") {
    const items = Array.isArray(state.mustahiqCache) ? state.mustahiqCache : null;
    const totalPkt = (items || []).reduce((s, x) => s + Math.max(0, Math.floor(Number(x.packets || 0))), 0);
    const doneCnt = (items || []).filter((x) => x.status === "sudah").length;
    const mstRows = [];
    let cpnSeq = 0;
    (items || []).forEach((x) => {
      const pk = Math.max(0, Math.floor(Number(x.packets || 0)));
      const start = cpnSeq + 1;
      cpnSeq += pk;
      const fmtC = (n) => "KPN-" + String(n).padStart(3, "0");
      const couponRange = pk <= 0 ? "-" : (pk === 1 ? fmtC(start) : `${fmtC(start)} s.d. ${fmtC(cpnSeq)}`);
      mstRows.push({ ...x, pk, couponRange });
    });
    bodyHtml = `
      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
          <div>
            <h3 class="card-title" style="margin:0;">G. Rekap Mustahiq</h3>
            <p class="card-desc" style="margin:2px 0 0;">Catat penerima daging qurban, pantau penyaluran, dan unduh file Excel sekaligus nomor kupon daging otomatis.</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="mstExportExcelBtn" style="width:auto;" ${!items || !items.length ? "disabled" : ""}>Unduh Excel &amp; Kupon</button>
        </div>
        <div class="grid-3" style="gap:10px;margin-bottom:14px;">
          <div class="kpi-box"><div class="kpi-label">Total Mustahiq</div><div class="kpi-val">${items ? items.length : "—"}</div></div>
          <div class="kpi-box kpi-gold"><div class="kpi-label">Total Kantong / Kupon</div><div class="kpi-val">${items ? totalPkt : "—"}</div></div>
          <div class="kpi-box"><div class="kpi-label">Sudah Disalurkan</div><div class="kpi-val">${items ? doneCnt : "—"}</div></div>
        </div>
        <form id="mustahiqForm" style="margin-bottom:14px;">
          <input type="hidden" id="mst_id" />
          <div class="grid-3" style="gap:10px;">
            <div class="field" style="margin:0;"><label for="mst_name">Nama Mustahiq</label><input id="mst_name" required placeholder="Nama lengkap / KK" /></div>
            <div class="field" style="margin:0;"><label for="mst_area">RT/RW / Wilayah</label><input id="mst_area" placeholder="Contoh: RT 05/07" /></div>
            <div class="field" style="margin:0;">
              <label for="mst_cat">Kategori</label>
              <select id="mst_cat">
                <option value="Dhuafa / Fakir Miskin">Dhuafa / Fakir Miskin</option>
                <option value="Warga Sekitar">Warga Sekitar</option>
                <option value="Lembaga / Panti">Lembaga / Panti</option>
                <option value="Yatim / Janda">Yatim / Janda</option>
              </select>
            </div>
            <div class="field" style="margin:0;"><label for="mst_packets">Jumlah Kantong</label><input id="mst_packets" type="number" min="0" max="999" value="1" /></div>
            <div class="field" style="margin:0;">
              <label for="mst_status">Status Penyaluran</label>
              <select id="mst_status">
                <option value="belum">Belum Disalurkan</option>
                <option value="sudah">Sudah Disalurkan</option>
              </select>
            </div>
            <div class="field" style="margin:0;"><label for="mst_notes">Catatan</label><input id="mst_notes" placeholder="Opsional" /></div>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button class="btn btn-primary btn-sm" type="submit" id="mstSaveBtn" style="width:auto;">Simpan Mustahiq</button>
            <button class="btn btn-outline btn-sm hidden" type="button" id="mstCancelBtn" style="width:auto;">Batal Edit</button>
          </div>
        </form>
        ${items === null ? `<p class="card-desc" style="margin:0;">Memuat data mustahiq...</p>` : (mstRows.length ? `
        <div class="table-wrap">
          <table class="mobile-stack-table">
            <thead><tr><th>No. Kupon</th><th>Nama &amp; Wilayah</th><th>Kategori</th><th>Kantong</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${mstRows.map((x) => `
              <tr>
                <td style="white-space:nowrap;"><span class="badge b-verified">${esc(x.couponRange)}</span></td>
                <td class="cell-head"><strong>${esc(x.full_name)}</strong><div class="row-sub">${esc(x.area || "-")}${x.notes ? " · " + esc(x.notes) : ""}</div></td>
                <td>${esc(x.category || "-")}</td>
                <td class="num"><strong>${x.pk}</strong></td>
                <td><span class="badge ${x.status === "sudah" ? "b-verified" : "b-pending"}">${x.status === "sudah" ? "Sudah" : "Belum"}</span></td>
                <td class="cell-action" style="white-space:nowrap;">
                  <button type="button" class="btn btn-outline btn-sm" style="width:auto;" data-edit-mst="${esc(x.mustahiq_id)}">Ubah</button>
                  <button type="button" class="btn btn-sm" style="width:auto;background:var(--danger-bg);color:var(--danger);border:1px solid var(--danger-border);" data-del-recap="mustahiq:${esc(x.mustahiq_id)}">Hapus</button>
                </td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<p class="card-desc" style="margin:0;">Belum ada data mustahiq.</p>`)}
      </div>
    `;
  } else if (state.adminTab === "H") {
    const items = Array.isArray(state.panitiaCache) ? state.panitiaCache : null;
    const totalPkt = (items || []).reduce((s, x) => s + Number(x.packets || 0), 0);
    const hadirCnt = (items || []).filter((x) => x.status === "hadir").length;
    bodyHtml = `
      <div class="card" style="margin-bottom:14px;">
        <h3 class="card-title">H. Rekap Panitia</h3>
        <p class="card-desc">Kelola susunan panitia qurban, tugas/seksi, nomor WhatsApp, jatah kantong, dan status kehadiran hari H.</p>
        <div class="grid-3" style="gap:10px;margin-bottom:14px;">
          <div class="kpi-box"><div class="kpi-label">Total Panitia</div><div class="kpi-val">${items ? items.length : "—"}</div></div>
          <div class="kpi-box kpi-gold"><div class="kpi-label">Total Kantong Panitia</div><div class="kpi-val">${items ? totalPkt : "—"}</div></div>
          <div class="kpi-box"><div class="kpi-label">Hadir / Aktif</div><div class="kpi-val">${items ? hadirCnt : "—"}</div></div>
        </div>
        <form id="panitiaForm" style="margin-bottom:14px;">
          <input type="hidden" id="pnt_id" />
          <div class="grid-3" style="gap:10px;">
            <div class="field" style="margin:0;"><label for="pnt_name">Nama Panitia</label><input id="pnt_name" required placeholder="Nama lengkap" /></div>
            <div class="field" style="margin:0;"><label for="pnt_role">Tugas / Seksi</label><input id="pnt_role" placeholder="Penyembelihan / Distribusi" /></div>
            <div class="field" style="margin:0;"><label for="pnt_phone">No. WhatsApp</label><input id="pnt_phone" type="tel" placeholder="08xxxxxxxxxx" /></div>
            <div class="field" style="margin:0;"><label for="pnt_packets">Jatah Kantong</label><input id="pnt_packets" type="number" min="0" max="999" value="1" /></div>
            <div class="field" style="margin:0;">
              <label for="pnt_status">Status Kehadiran</label>
              <select id="pnt_status">
                <option value="terjadwal">Terjadwal</option>
                <option value="hadir">Hadir</option>
              </select>
            </div>
            <div class="field" style="margin:0;"><label for="pnt_notes">Catatan</label><input id="pnt_notes" placeholder="Opsional" /></div>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button class="btn btn-primary btn-sm" type="submit" id="pntSaveBtn" style="width:auto;">Simpan Panitia</button>
            <button class="btn btn-outline btn-sm hidden" type="button" id="pntCancelBtn" style="width:auto;">Batal Edit</button>
          </div>
        </form>
        ${items === null ? `<p class="card-desc" style="margin:0;">Memuat data panitia...</p>` : (items.length ? `
        <div class="table-wrap">
          <table class="mobile-stack-table">
            <thead><tr><th>Nama &amp; Kontak</th><th>Tugas / Seksi</th><th>Kantong</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${items.map((x) => `
              <tr>
                <td class="cell-head"><strong>${esc(x.full_name)}</strong><div class="row-sub">${esc(x.phone || "-")}${x.notes ? " · " + esc(x.notes) : ""}</div></td>
                <td>${esc(x.role_title || "-")}</td>
                <td class="num"><strong>${Number(x.packets || 0)}</strong></td>
                <td><span class="badge ${x.status === "hadir" ? "b-verified" : "b-pending"}">${x.status === "hadir" ? "Hadir" : "Terjadwal"}</span></td>
                <td class="cell-action" style="white-space:nowrap;">
                  <button type="button" class="btn btn-outline btn-sm" style="width:auto;" data-edit-pnt="${esc(x.panitia_id)}">Ubah</button>
                  <button type="button" class="btn btn-sm" style="width:auto;background:var(--danger-bg);color:var(--danger);border:1px solid var(--danger-border);" data-del-recap="panitia:${esc(x.panitia_id)}">Hapus</button>
                </td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>` : `<p class="card-desc" style="margin:0;">Belum ada data panitia.</p>`)}
      </div>
    `;
  } else if (state.adminTab === "C") {
    const enrichedUsers = (p.users || [])
      .map((u) => {
        const prof = profileByUserId.get(u.user_id) || {};
        const merged = {
          ...u,
          group_label: u.group_label || prof.group_label || "",
          program_id: u.program_id || prof.program_id || ""
        };
        merged._pkg = getPkgType(merged);
        return merged;
      })
      .filter((u) => state.accPkgFilter === "ALL" || u._pkg === state.accPkgFilter);
    const sortedUsers = sortAdminItems(enrichedUsers, state.accSort);

    const accountRows = buildGroupedRows(sortedUsers, state.accSort, 5, (u) => {
      const roleLabel = u.role === "master_admin" ? "Master Admin" : u.role === "admin" ? "Admin" : "Shohibul";
      const roleCls = u.role === "shohibul" ? "b-verified" : "b-info";
      const st = u.account_status || "active";
      const stLabel = st === "active" ? "Aktif"
        : st === "awaiting_email_verification" ? "Verifikasi Email"
        : st === "pending" ? "Pending"
        : st === "rejected" ? "Ditolak" : st;
      const stCls = st === "active" ? "b-verified" : st === "rejected" ? "b-rejected" : "b-pending";
      const canReset = u.can_reset !== undefined ? u.can_reset : (isMaster || u.role === "shohibul");
      const metaParts = [];
      if (u.group_label) metaParts.push(esc(u.group_label));
      if (u.role === "shohibul") metaParts.push(esc(getPkgLabel(u._pkg)));
      if (u.email) metaParts.push(esc(u.email));
      const searchStr = `${u.full_name || ""} ${u.username || ""} ${u.role || ""} ${u.email || ""} ${u.group_label || ""} ${getPkgLabel(u._pkg)}`.toLowerCase();
      return `
        <tr class="acc-row" data-search="${esc(searchStr)}">
          <td>
            <strong>${esc(u.full_name)}</strong>
            <div class="table-sub"><span class="badge ${roleCls}">${esc(roleLabel)}</span>${metaParts.length ? ` · ${metaParts.join(" · ")}` : ""}</div>
          </td>
          <td><code>${esc(u.username)}</code></td>
          <td><span class="badge b-info" title="Disimpan sebagai one-way salted hash (strict security)">Terenkripsi</span></td>
          <td><span class="badge ${stCls}">${esc(stLabel)}</span></td>
          <td>
            ${canReset
              ? `<button class="btn btn-danger btn-sm" type="button" onclick="quickResetAccountPassword('${esc(u.user_id)}', '${esc(u.username)}', '${esc(String(u.full_name || "").replace(/'/g, ""))}')">Reset Password</button>`
              : `<span class="table-sub">Khusus Master Admin</span>`
            }
          </td>
        </tr>
      `;
    });

    bodyHtml = `
      <div class="card">
        <div class="card-head-row" style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <h3 class="card-title" style="margin:0;">C. Daftar Akun</h3>
            <p class="card-desc" style="margin:4px 0 0;">Rekap seluruh akun Admin dan Shohibul (${sortedUsers.length}${state.accPkgFilter !== "ALL" ? ` dari ${(p.users || []).length}` : ""} akun). Gunakan aksi <strong>Reset Password</strong> untuk mengganti password.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="accSortSelect" class="filter-select" aria-label="Urutkan atau kelompokkan akun">
              <option value="az" ${state.accSort === "az" ? "selected" : ""}>Urutkan: A–Z</option>
              <option value="za" ${state.accSort === "za" ? "selected" : ""}>Urutkan: Z–A</option>
              <option value="group" ${state.accSort === "group" ? "selected" : ""}>Kelompokkan: Kelompok Sapi</option>
              <option value="pkg" ${state.accSort === "pkg" ? "selected" : ""}>Kelompokkan: Paket Sapi / Kambing</option>
            </select>
            <select id="accPkgSelect" class="filter-select" aria-label="Filter paket atau peran akun">
              <option value="ALL" ${state.accPkgFilter === "ALL" ? "selected" : ""}>Semua Paket</option>
              <option value="sapi" ${state.accPkgFilter === "sapi" ? "selected" : ""}>Paket Sapi</option>
              <option value="kambing" ${state.accPkgFilter === "kambing" ? "selected" : ""}>Paket Kambing</option>
              <option value="admin" ${state.accPkgFilter === "admin" ? "selected" : ""}>Admin / Panitia</option>
            </select>
            <input id="filterAccountSearch" class="filter-select" type="search" placeholder="Cari nama, username, kelompok..." style="min-width:200px;" />
          </div>
        </div>
        <div id="resetPwMsg" class="hidden" style="margin-bottom:12px;"></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Nama &amp; Peran</th>
                <th>Username</th>
                <th>Password</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody id="accountTableBody">
              ${accountRows || `<tr><td colspan="5" class="muted">Belum ada akun terdaftar.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  const admParticipantCount = participants.length;
  const admTargetSum = participants.reduce((sum, x) => sum + (Number(x.target_amount) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL), 0);
  const admTargetAll = Math.max(admTargetSum, CONFIG.DEFAULT_TARGET_PER_SHOHIBUL);
  const repSummary = state.reportCache?.summary || state.publicSummaryCache?.summary || null;
  const depCollectedRaw = (allRes?.deposits || [])
    .filter((d) => d && d.status === "verified" && !d.deleted_at)
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const admCollected = repSummary && Number(repSummary.total_verified_savings) >= 0
    ? Number(repSummary.total_verified_savings)
    : depCollectedRaw;
  const admRealized = (realizations || [])
    .filter((r) => r && !r.deleted_at && r.direction === "credit_out" && r.category !== "operasional")
    .reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const admOperational = (realizations || [])
    .filter((r) => r && !r.deleted_at && r.category === "operasional")
    .reduce((sum, r) => sum + (r.direction === "debit_in" ? Number(r.amount || 0) : -Number(r.amount || 0)), 0);
  const admAmanah = Math.max(admCollected - admRealized, 0);
  const admShortfall = Math.max(admTargetAll - admCollected, 0);
  const admPctCollected = Math.min(Math.round((admCollected / admTargetAll) * 1000) / 10, 100);
  const admPctRealOfCol = admCollected > 0 ? Math.min(Math.round((admRealized / admCollected) * 1000) / 10, 100) : 0;
  const admPctAmanah = admCollected > 0 ? Math.max(Math.min(Math.round((admAmanah / admCollected) * 1000) / 10, 100), 0) : 0;
  const admPctShortfall = Math.max(Math.round((100 - admPctCollected) * 10) / 10, 0);

  el("viewAdmin").innerHTML = `
    <div class="section-head">
      <div>
        <h2 class="section-title">${isMaster ? "Dashboard Panel Master Admin" : "Dashboard Panel Admin"}</h2>
        <p class="section-sub">Kelola Shohibul Qurban, antrean persetujuan/verifikasi, setoran, realisasi dana, akun admin, dan reset password.</p>
      </div>
    </div>

    <div class="grid-4" style="margin-bottom:20px;">
      <div class="kpi-box">
        <div class="kpi-label">1. Total Tabungan Terkumpul</div>
        <div class="kpi-val">${fmtRp(admCollected)}</div>
        <div class="kpi-note">${admPctCollected}% dari target ${fmtRp(admTargetAll)}</div>
      </div>
      <div class="kpi-box kpi-gold">
        <div class="kpi-label">2. Total Realisasi Dana</div>
        <div class="kpi-val">${fmtRp(admRealized)}</div>
        <div class="kpi-note">${admPctRealOfCol}% dari dana terkumpul${admOperational > 0 ? ` · Ops: ${fmtRp(admOperational)}` : ""}</div>
      </div>
      <div class="kpi-box">
        <div class="kpi-label">3. Saldo Tabungan Amanah</div>
        <div class="kpi-val">${fmtRp(admAmanah)}</div>
        <div class="kpi-note">${admPctAmanah}% dari dana terkumpul</div>
      </div>
      <div class="kpi-box kpi-gold">
        <div class="kpi-label">4. Kekurangan Dana</div>
        <div class="kpi-val">${fmtRp(admShortfall)}</div>
        <div class="kpi-note">${admPctShortfall}% dari ${admParticipantCount} Shohibul</div>
      </div>
    </div>

    <div class="admin-layout">
      <aside class="admin-sidebar" aria-label="Menu Panel Admin">
        <div class="admin-sidebar-title">Menu ${isMaster ? "Master Admin" : "Admin"}</div>
        <div class="admin-tabs">
          <button class="admin-tab ${state.adminTab === "A" ? "active" : ""}" type="button" onclick="setAdminTab('A')">A. Daftar Shohibul Qurban</button>
          <div class="admin-subtabs ${state.adminTab === "A" ? "" : "hidden"}">
            <button class="admin-subtab ${state.adminSubTab === "0" ? "active" : ""}" type="button" onclick="setAdminSubTab('0')">Daftar Shohibul (${participants.length})</button>
            <button class="admin-subtab ${state.adminSubTab === "1" ? "active" : ""}" type="button" onclick="setAdminSubTab('1')">1. Persetujuan Akun (${q.pending_users.length})</button>
            <button class="admin-subtab ${state.adminSubTab === "2" ? "active" : ""}" type="button" onclick="setAdminSubTab('2')">2. Verifikasi Setoran (${q.pending_deposits.length})</button>
            <button class="admin-subtab ${state.adminSubTab === "3" ? "active" : ""}" type="button" onclick="setAdminSubTab('3')">3. Input Setoran</button>
            <button class="admin-subtab ${state.adminSubTab === "4" ? "active" : ""}" type="button" onclick="setAdminSubTab('4')">4. Realisasi Dana (${realizations.length})</button>
            <button class="admin-subtab ${state.adminSubTab === "5" ? "active" : ""}" type="button" onclick="setAdminSubTab('5')">5. Riwayat per Jamaah</button>
          </div>
          ${isMaster ? `<button class="admin-tab ${state.adminTab === "B" ? "active" : ""}" type="button" onclick="setAdminTab('B')">B. Tambah Akun Admin</button>` : ""}
          <button class="admin-tab ${state.adminTab === "C" ? "active" : ""}" type="button" onclick="setAdminTab('C')">C. Daftar Akun</button>
          ${isMaster ? `<button class="admin-tab ${state.adminTab === "D" ? "active" : ""}" type="button" onclick="setAdminTab('D')">D. Pengaturan Website</button>` : ""}
          <button class="admin-tab ${state.adminTab === "E" ? "active" : ""}" type="button" onclick="setAdminTab('E')">E. Kirim Pemberitahuan</button>
          <button class="admin-tab ${state.adminTab === "F" ? "active" : ""}" type="button" onclick="setAdminTab('F')">F. Kalkulator Daging</button>
          <button class="admin-tab ${state.adminTab === "G" ? "active" : ""}" type="button" onclick="setAdminTab('G')">G. Rekap Mustahiq</button>
          <button class="admin-tab ${state.adminTab === "H" ? "active" : ""}" type="button" onclick="setAdminTab('H')">H. Rekap Panitia</button>
        </div>
      </aside>
      <div class="admin-main">
        ${bodyHtml}
      </div>
    </div>
  `;

  el("shbSortSelect")?.addEventListener("change", (e) => {
    state.shbSort = e.target.value;
    renderAdmin(false);
  });
  el("shbPkgSelect")?.addEventListener("change", (e) => {
    state.shbPkgFilter = e.target.value;
    renderAdmin(false);
  });
  el("accSortSelect")?.addEventListener("change", (e) => {
    state.accSort = e.target.value;
    renderAdmin(false);
  });
  el("themePresetGroup")?.querySelectorAll("[data-theme-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-theme-preset");
      if (el("set_theme_preset")) el("set_theme_preset").value = k;
      ["color_primary", "color_secondary", "color_bg"].forEach((ck) => {
        if (el("set_" + ck)) el("set_" + ck).value = "";
      });
      const pv = (THEME_PRESETS[k] || THEME_PRESETS.mint_sand).vars;
      if (el("pick_color_primary")) el("pick_color_primary").value = pv["--emerald-800"];
      if (el("pick_color_secondary")) el("pick_color_secondary").value = pv["--emerald-600"];
      if (el("pick_color_bg")) el("pick_color_bg").value = pv["--bg"];
      applyThemePreset(k);
      applyTypographyAndColors({
        ...(state.siteSettings || DEFAULT_SITE_SETTINGS),
        theme_preset: k, color_primary: "", color_secondary: "", color_bg: "",
        font_family: el("set_font_family")?.value || "system",
        font_color: el("set_font_color")?.value || "",
        font_style: el("set_font_style")?.value || "normal",
        font_weight: el("set_font_weight")?.value || "400"
      });
      el("themePresetGroup").querySelectorAll("[data-theme-preset]").forEach((b) => {
        b.className = "btn btn-sm " + (b === btn ? "btn-primary" : "btn-outline");
      });
    });
  });
  const livePreviewStyle = () => {
    applyThemePreset(el("set_theme_preset")?.value || "mint_sand");
    applyTypographyAndColors({
      color_primary: el("set_color_primary")?.value.trim() || "",
      color_secondary: el("set_color_secondary")?.value.trim() || "",
      color_bg: el("set_color_bg")?.value.trim() || "",
      font_family: el("set_font_family")?.value || "system",
      font_color: el("set_font_color")?.value.trim() || "",
      font_style: el("set_font_style")?.value || "normal",
      font_weight: el("set_font_weight")?.value || "400",
      header_pattern_enabled: el("set_header_pattern_enabled")?.value || "yes",
      header_pattern_opacity: el("set_header_pattern_opacity")?.value || "0.30",
      header_pattern_size: el("set_header_pattern_size")?.value || "140",
      header_pattern_blend: el("set_header_pattern_blend")?.value || "multiply"
    });
    if (el("lblPatOp")) el("lblPatOp").textContent = el("set_header_pattern_opacity")?.value || "0.30";
    if (el("lblPatSz")) el("lblPatSz").textContent = (el("set_header_pattern_size")?.value || "140") + "px";
  };
  ["color_primary", "color_secondary", "color_bg", "font_color"].forEach((ck) => {
    const picker = el("pick_" + ck);
    const txt = el("set_" + ck);
    picker?.addEventListener("input", () => {
      if (txt) txt.value = picker.value;
      livePreviewStyle();
    });
    txt?.addEventListener("input", () => {
      const v = txt.value.trim();
      if (/^#[0-9a-fA-F]{6}$/.test(v) && picker) picker.value = v;
      livePreviewStyle();
    });
  });
  ["set_font_family", "set_font_style", "set_font_weight", "set_header_pattern_enabled", "set_header_pattern_blend", "set_header_pattern_opacity", "set_header_pattern_size"].forEach((id) => {
    el(id)?.addEventListener("input", livePreviewStyle);
    el(id)?.addEventListener("change", livePreviewStyle);
  });
  el("resetSiteSettingsBtn")?.addEventListener("click", () => {
    applySiteSettings(DEFAULT_SITE_SETTINGS);
    renderHero();
    renderAdmin(false);
  });
  // Tab F: Kalkulator Daging, Tulang, Jeroan, Kulit + Rekap Hewan ke-n
  if (state.adminTab === "F" && el("calcAnimal")) {
    const RECAP_KEY = "tq_meat_calc_recap";
    const std = {
      sapi: { w: 300, d: 35, t: 12, j: 10, k: 8 },
      kambing: { w: 30, d: 30, t: 12, j: 8, k: 7 }
    };
    const fmtKg = (v) => v.toFixed(1).replace(".", ",") + " kg";
    const loadRecap = () => {
      try {
        const raw = JSON.parse(localStorage.getItem(RECAP_KEY) || "[]");
        return Array.isArray(raw) ? raw : [];
      } catch (_) { return []; }
    };
    const saveRecap = (list) => {
      state.meatCalcList = list;
      try { localStorage.setItem(RECAP_KEY, JSON.stringify(list)); } catch (_) {}
    };
    const computeItem = (jenis, w, cnt, pd, pt, pj, pk, packKg) => {
      const totalW = w * cnt;
      const daging = totalW * (pd / 100);
      const tulang = totalW * (pt / 100);
      const jeroan = totalW * (pj / 100);
      const kulit = totalW * (pk / 100);
      const karkas = daging + tulang;
      const totalEdible = daging + tulang + jeroan;
      const kantongDaging = Math.floor(daging / packKg);
      const kantongCampur = Math.floor(totalEdible / packKg);
      return { jenis, w, cnt, pd, pt, pj, pk, packKg, totalW, daging, tulang, jeroan, kulit, karkas, totalEdible, kantongDaging, kantongCampur };
    };
    const getInputs = () => computeItem(
      el("calcAnimal").value,
      Math.max(0, Number(el("calcWeight").value || 0)),
      Math.max(1, Math.floor(Number(el("calcCount").value || 1))),
      Math.max(0, Number(el("pctDaging").value || 0)),
      Math.max(0, Number(el("pctTulang").value || 0)),
      Math.max(0, Number(el("pctJeroan").value || 0)),
      Math.max(0, Number(el("pctKulit").value || 0)),
      Math.max(0.1, Number(el("calcPackKg").value || 1))
    );
    const updateAddBtnLabel = (list) => {
      const btn = el("calcAddRecapBtn");
      if (!btn) return;
      const jenis = el("calcAnimal").value;
      const sameCnt = list.filter((x) => x.jenis === jenis).length;
      const nama = jenis === "sapi" ? "Sapi" : "Kambing";
      btn.textContent = `+ Tambah ${nama} ke-${sameCnt + 1}`;
    };
    const renderRecap = () => {
      const list = Array.isArray(state.meatCalcList) ? state.meatCalcList : loadRecap();
      state.meatCalcList = list;
      updateAddBtnLabel(list);
      const clearBtn = el("calcClearRecapBtn");
      if (clearBtn) clearBtn.classList.toggle("hidden", list.length === 0);
      const kpiWrap = el("calcRecapKpi");
      const tblWrap = el("calcRecapTableWrap");
      if (!kpiWrap || !tblWrap) return;
      if (!list.length) {
        kpiWrap.innerHTML = "";
        tblWrap.innerHTML = `<p class="card-desc" style="margin:0;">Belum ada hewan yang dimasukkan ke rekap. Atur bobot di atas lalu klik <strong>+ Tambah Sapi ke-1</strong> (atau Kambing) untuk mulai merekap.</p>`;
        return;
      }
      const tot = list.reduce((a, x) => ({
        cnt: a.cnt + x.cnt,
        totalW: a.totalW + x.totalW,
        daging: a.daging + x.daging,
        tulang: a.tulang + x.tulang,
        jeroan: a.jeroan + x.jeroan,
        kulit: a.kulit + x.kulit,
        karkas: a.karkas + x.karkas,
        totalEdible: a.totalEdible + x.totalEdible,
        kantongDaging: a.kantongDaging + x.kantongDaging,
        kantongCampur: a.kantongCampur + x.kantongCampur
      }), { cnt: 0, totalW: 0, daging: 0, tulang: 0, jeroan: 0, kulit: 0, karkas: 0, totalEdible: 0, kantongDaging: 0, kantongCampur: 0 });
      const sapiCnt = list.filter((x) => x.jenis === "sapi").reduce((s, x) => s + x.cnt, 0);
      const kmbCnt = list.filter((x) => x.jenis === "kambing").reduce((s, x) => s + x.cnt, 0);
      const ringkasEkor = [sapiCnt ? `${sapiCnt} sapi` : "", kmbCnt ? `${kmbCnt} kambing` : ""].filter(Boolean).join(" · ");
      kpiWrap.innerHTML = `
        <div class="kpi-box"><div class="kpi-label">Total Daging Murni</div><div class="kpi-val">${fmtKg(tot.daging)}</div><div class="kpi-note">${esc(ringkasEkor)} · Bobot ${fmtKg(tot.totalW)}</div></div>
        <div class="kpi-box"><div class="kpi-label">Total Tulang</div><div class="kpi-val">${fmtKg(tot.tulang)}</div><div class="kpi-note">Total Karkas: ${fmtKg(tot.karkas)}</div></div>
        <div class="kpi-box"><div class="kpi-label">Total Jeroan</div><div class="kpi-val">${fmtKg(tot.jeroan)}</div><div class="kpi-note">Siap bagi: ${fmtKg(tot.totalEdible)}</div></div>
        <div class="kpi-box kpi-gold"><div class="kpi-label">Total Kulit</div><div class="kpi-val">${fmtKg(tot.kulit)}</div><div class="kpi-note">${list.length} baris rekap (${tot.cnt} ekor)</div></div>
        <div class="kpi-box kpi-gold"><div class="kpi-label">Total Kantong Campur</div><div class="kpi-val">${tot.kantongCampur} kantong</div><div class="kpi-note">Khusus daging murni: ${tot.kantongDaging} kantong</div></div>
      `;
      tblWrap.innerHTML = `
        <div class="table-wrap">
          <table class="mobile-stack-table">
            <thead>
              <tr>
                <th>Hewan</th>
                <th class="num">Bobot Hidup</th>
                <th class="num">Daging</th>
                <th class="num">Tulang</th>
                <th class="num">Jeroan</th>
                <th class="num">Kulit</th>
                <th class="num">Kantong</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${list.map((x) => `
              <tr>
                <td class="cell-head"><strong>${esc(x.label)}</strong><div class="row-sub">${x.cnt} ekor · ${x.w} kg/ekor · (${x.pd}/${x.pt}/${x.pj}/${x.pk}%)</div></td>
                <td class="num">${fmtKg(x.totalW)}</td>
                <td class="num"><strong>${fmtKg(x.daging)}</strong></td>
                <td class="num">${fmtKg(x.tulang)}</td>
                <td class="num">${fmtKg(x.jeroan)}</td>
                <td class="num">${fmtKg(x.kulit)}</td>
                <td class="num">${x.kantongCampur}<div class="row-sub">Murni: ${x.kantongDaging}</div></td>
                <td class="cell-action"><button type="button" class="btn btn-sm" style="width:auto;background:var(--danger-bg);color:var(--danger);border:1px solid var(--danger-border);" data-del-calc-item="${esc(x.id)}">Hapus</button></td>
              </tr>`).join("")}
            </tbody>
            <tfoot>
              <tr style="background:var(--surface-soft);font-weight:700;">
                <td>TOTAL (${tot.cnt} ekor)</td>
                <td class="num">${fmtKg(tot.totalW)}</td>
                <td class="num">${fmtKg(tot.daging)}</td>
                <td class="num">${fmtKg(tot.tulang)}</td>
                <td class="num">${fmtKg(tot.jeroan)}</td>
                <td class="num">${fmtKg(tot.kulit)}</td>
                <td class="num">${tot.kantongCampur}<div class="row-sub" style="font-weight:400;">Murni: ${tot.kantongDaging}</div></td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>`;
      tblWrap.querySelectorAll("[data-del-calc-item]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-del-calc-item");
          saveRecap((state.meatCalcList || []).filter((x) => x.id !== id));
          renderRecap();
        });
      });
    };
    const runCalc = () => {
      const c = getInputs();
      if (el("calcResultsGrid")) {
        el("calcResultsGrid").innerHTML = `
          <div class="kpi-box"><div class="kpi-label">Daging Murni (${c.pd}%)</div><div class="kpi-val">${fmtKg(c.daging)}</div><div class="kpi-note">${fmtKg(c.daging / c.cnt)} / ekor</div></div>
          <div class="kpi-box"><div class="kpi-label">Tulang (${c.pt}%)</div><div class="kpi-val">${fmtKg(c.tulang)}</div><div class="kpi-note">${fmtKg(c.tulang / c.cnt)} / ekor</div></div>
          <div class="kpi-box"><div class="kpi-label">Jeroan (${c.pj}%)</div><div class="kpi-val">${fmtKg(c.jeroan)}</div><div class="kpi-note">${fmtKg(c.jeroan / c.cnt)} / ekor</div></div>
          <div class="kpi-box kpi-gold"><div class="kpi-label">Kulit (${c.pk}%)</div><div class="kpi-val">${fmtKg(c.kulit)}</div><div class="kpi-note">${fmtKg(c.kulit / c.cnt)} / ekor</div></div>
          <div class="kpi-box"><div class="kpi-label">Estimasi Karkas</div><div class="kpi-val">${fmtKg(c.karkas)}</div><div class="kpi-note">Daging + Tulang (${(c.pd + c.pt).toFixed(1)}%)</div></div>
          <div class="kpi-box kpi-gold"><div class="kpi-label">Estimasi Kantong (${c.packKg} kg)</div><div class="kpi-val">${c.kantongCampur} kantong</div><div class="kpi-note">Khusus daging murni: ${c.kantongDaging} kantong</div></div>
        `;
      }
      if (el("calcFormulaBox")) {
        el("calcFormulaBox").innerHTML = `
          <strong>Rumus Perhitungan (${c.jenis === "sapi" ? "Sapi" : "Kambing / Domba"}):</strong><br/>
          • <strong>Total Bobot Hidup:</strong> ${c.w} kg × ${c.cnt} ekor = <strong>${fmtKg(c.totalW)}</strong><br/>
          • <strong>Daging Murni</strong> = Total Bobot × ${c.pd}% = ${fmtKg(c.totalW)} × ${(c.pd / 100).toFixed(3)} = <strong>${fmtKg(c.daging)}</strong><br/>
          • <strong>Tulang</strong> = Total Bobot × ${c.pt}% = <strong>${fmtKg(c.tulang)}</strong> &nbsp;|&nbsp; <strong>Jeroan</strong> = Total Bobot × ${c.pj}% = <strong>${fmtKg(c.jeroan)}</strong> &nbsp;|&nbsp; <strong>Kulit</strong> = Total Bobot × ${c.pk}% = <strong>${fmtKg(c.kulit)}</strong><br/>
          • <strong>Karkas</strong> = Daging + Tulang = <strong>${fmtKg(c.karkas)}</strong> &nbsp;|&nbsp; <strong>Total Siap Bagi</strong> = Daging + Tulang + Jeroan = <strong>${fmtKg(c.totalEdible)}</strong><br/>
          • <strong>Jumlah Kantong Campur</strong> = ⌊ ${fmtKg(c.totalEdible)} ÷ ${c.packKg} kg ⌋ = <strong>${c.kantongCampur} kantong</strong>
        `;
      }
      updateAddBtnLabel(state.meatCalcList || loadRecap());
    };
    const applyStd = (jenis) => {
      const s = std[jenis] || std.sapi;
      el("calcWeight").value = s.w;
      el("pctDaging").value = s.d;
      el("pctTulang").value = s.t;
      el("pctJeroan").value = s.j;
      el("pctKulit").value = s.k;
      runCalc();
    };
    el("calcAnimal").addEventListener("change", () => applyStd(el("calcAnimal").value));
    el("calcResetBtn")?.addEventListener("click", () => applyStd(el("calcAnimal").value));
    el("calcAddRecapBtn")?.addEventListener("click", () => {
      const c = getInputs();
      if (c.w <= 0) { alert("Masukkan bobot hidup lebih dari 0 kg."); return; }
      const list = Array.isArray(state.meatCalcList) ? state.meatCalcList.slice() : loadRecap();
      const sameCnt = list.filter((x) => x.jenis === c.jenis).length;
      const defaultLbl = `${c.jenis === "sapi" ? "Sapi" : "Kambing"} ke-${sameCnt + 1}`;
      const customLbl = (el("calcLabel")?.value || "").trim();
      list.push({ id: "mc_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6), label: customLbl || defaultLbl, ...c });
      saveRecap(list);
      if (el("calcLabel")) el("calcLabel").value = "";
      renderRecap();
    });
    el("calcClearRecapBtn")?.addEventListener("click", () => {
      saveRecap([]);
      renderRecap();
    });
    ["calcWeight", "calcCount", "pctDaging", "pctTulang", "pctJeroan", "pctKulit", "calcPackKg"].forEach((id) => {
      el(id)?.addEventListener("input", runCalc);
    });
    state.meatCalcList = loadRecap();
    runCalc();
    renderRecap();
  }

  // Tab G & H: Auto-load & CRUD Mustahiq / Panitia
  if (state.adminTab === "G" && !Array.isArray(state.mustahiqCache) && !state._mstFetching) {
    state._mstFetching = true;
    apiPost("admin.list_recap", { type: "mustahiq" })
      .then((r) => { state.mustahiqCache = r.items || []; })
      .catch(() => { state.mustahiqCache = []; })
      .finally(() => { state._mstFetching = false; if (state.activeView === "admin" && state.adminTab === "G") renderAdmin(false); });
  }
  if (state.adminTab === "H" && !Array.isArray(state.panitiaCache) && !state._pntFetching) {
    state._pntFetching = true;
    apiPost("admin.list_recap", { type: "panitia" })
      .then((r) => { state.panitiaCache = r.items || []; })
      .catch(() => { state.panitiaCache = []; })
      .finally(() => { state._pntFetching = false; if (state.activeView === "admin" && state.adminTab === "H") renderAdmin(false); });
  }
  el("mustahiqForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = el("mstSaveBtn");
    if (btn) btn.disabled = true;
    try {
      const r = await apiPost("admin.save_recap", {
        type: "mustahiq",
        item: {
          mustahiq_id: el("mst_id")?.value || "",
          full_name: el("mst_name").value.trim(),
          area: el("mst_area").value.trim(),
          category: el("mst_cat").value,
          packets: Number(el("mst_packets").value || 0),
          status: el("mst_status").value,
          notes: el("mst_notes").value.trim()
        }
      });
      state.mustahiqCache = r.items || [];
      renderAdmin(false);
    } catch (err) { alert(err.message); }
    finally { if (btn) btn.disabled = false; }
  });
  el("mstExportExcelBtn")?.addEventListener("click", () => {
    const items = Array.isArray(state.mustahiqCache) ? state.mustahiqCache : [];
    if (!items.length) { alert("Belum ada data mustahiq untuk diunduh."); return; }
    const xmlEsc = (v) => {
      let s = String(v == null ? "" : v);
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
    };
    const cellStr = (v, sty) => `<Cell${sty ? ` ss:StyleID="${sty}"` : ""}><Data ss:Type="String">${xmlEsc(v)}</Data></Cell>`;
    const cellNum = (v, sty) => `<Cell${sty ? ` ss:StyleID="${sty}"` : ""}><Data ss:Type="Number">${Number(v || 0)}</Data></Cell>`;
    const fmtC = (n) => "KPN-" + String(n).padStart(3, "0");
    let seq = 0;
    let totalPkt = 0;
    const recapRows = [];
    const couponRows = [];
    items.forEach((x, idx) => {
      const pk = Math.max(0, Math.floor(Number(x.packets || 0)));
      const start = seq + 1;
      totalPkt += pk;
      const statusLbl = x.status === "sudah" ? "Sudah Disalurkan" : "Belum Disalurkan";
      for (let i = 1; i <= pk; i++) {
        seq++;
        couponRows.push(`<Row>${cellStr(fmtC(seq))}${cellStr(x.full_name || "-")}${cellStr(x.area || "-")}${cellStr(x.category || "-")}${cellStr(statusLbl)}${cellStr(x.notes || "")}</Row>`);
      }
      const range = pk <= 0 ? "-" : (pk === 1 ? fmtC(start) : `${fmtC(start)} s.d. ${fmtC(seq)}`);
      recapRows.push(`<Row>${cellNum(idx + 1)}${cellStr(range)}${cellStr(x.full_name || "-")}${cellStr(x.area || "-")}${cellStr(x.category || "-")}${cellNum(pk)}${cellStr(statusLbl)}${cellStr(x.notes || "")}</Row>`);
    });
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Styles>
    <Style ss:ID="hdr"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0B5E42" ss:Pattern="Solid"/></Style>
    <Style ss:ID="tot"><Font ss:Bold="1"/><Interior ss:Color="#E6F4EE" ss:Pattern="Solid"/></Style>
  </Styles>
  <Worksheet ss:Name="Rekap Mustahiq">
    <Table>
      <Row>${["No", "No. Kupon", "Nama Mustahiq", "RT/RW / Wilayah", "Kategori", "Jumlah Kantong", "Status Penyaluran", "Catatan"].map((h) => cellStr(h, "hdr")).join("")}</Row>
      ${recapRows.join("\n      ")}
      <Row>${cellStr("", "tot")}${cellStr("", "tot")}${cellStr("TOTAL (" + items.length + " Mustahiq)", "tot")}${cellStr("", "tot")}${cellStr("", "tot")}${cellNum(totalPkt, "tot")}${cellStr("", "tot")}${cellStr("", "tot")}</Row>
    </Table>
  </Worksheet>
  <Worksheet ss:Name="Daftar Kupon Daging">
    <Table>
      <Row>${["No. Kupon", "Nama Mustahiq", "RT/RW / Wilayah", "Kategori", "Status Penyaluran", "Catatan"].map((h) => cellStr(h, "hdr")).join("")}</Row>
      ${couponRows.join("\n      ")}
    </Table>
  </Worksheet>
</Workbook>`;
    const blob = new Blob([xml], { type: "application/vnd.ms-excel;charset=utf-8" });
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    const today = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `Rekap_Mustahiq_Kupon_Qurban_${today}.xls`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  el("mstCancelBtn")?.addEventListener("click", () => {
    el("mustahiqForm")?.reset();
    if (el("mst_id")) el("mst_id").value = "";
    el("mstCancelBtn")?.classList.add("hidden");
  });
  document.querySelectorAll("[data-edit-mst]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-edit-mst");
      const x = (state.mustahiqCache || []).find((i) => i.mustahiq_id === id);
      if (!x) return;
      el("mst_id").value = x.mustahiq_id;
      el("mst_name").value = x.full_name || "";
      el("mst_area").value = x.area || "";
      el("mst_cat").value = x.category || "Dhuafa / Fakir Miskin";
      el("mst_packets").value = Number(x.packets || 0);
      el("mst_status").value = x.status || "belum";
      el("mst_notes").value = x.notes || "";
      el("mstCancelBtn")?.classList.remove("hidden");
    });
  });
  el("panitiaForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = el("pntSaveBtn");
    if (btn) btn.disabled = true;
    try {
      const r = await apiPost("admin.save_recap", {
        type: "panitia",
        item: {
          panitia_id: el("pnt_id")?.value || "",
          full_name: el("pnt_name").value.trim(),
          role_title: el("pnt_role").value.trim(),
          phone: el("pnt_phone").value.trim(),
          packets: Number(el("pnt_packets").value || 0),
          status: el("pnt_status").value,
          notes: el("pnt_notes").value.trim()
        }
      });
      state.panitiaCache = r.items || [];
      renderAdmin(false);
    } catch (err) { alert(err.message); }
    finally { if (btn) btn.disabled = false; }
  });
  el("pntCancelBtn")?.addEventListener("click", () => {
    el("panitiaForm")?.reset();
    if (el("pnt_id")) el("pnt_id").value = "";
    el("pntCancelBtn")?.classList.add("hidden");
  });
  document.querySelectorAll("[data-edit-pnt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-edit-pnt");
      const x = (state.panitiaCache || []).find((i) => i.panitia_id === id);
      if (!x) return;
      el("pnt_id").value = x.panitia_id;
      el("pnt_name").value = x.full_name || "";
      el("pnt_role").value = x.role_title || "";
      el("pnt_phone").value = x.phone || "";
      el("pnt_packets").value = Number(x.packets || 0);
      el("pnt_status").value = x.status || "terjadwal";
      el("pnt_notes").value = x.notes || "";
      el("pntCancelBtn")?.classList.remove("hidden");
    });
  });
  document.querySelectorAll("[data-del-recap]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const [type, id] = (btn.getAttribute("data-del-recap") || "").split(":");
      if (!type || !id || !confirm("Hapus data ini?")) return;
      btn.disabled = true;
      try {
        const r = await apiPost("admin.delete_recap", { type, id });
        if (type === "mustahiq") state.mustahiqCache = r.items || [];
        else state.panitiaCache = r.items || [];
        renderAdmin(false);
      } catch (err) { alert(err.message); btn.disabled = false; }
    });
  });
  el("broadcastForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = el("sendBroadcastBtn");
    const msg = el("broadcastMsg");
    const title = el("bcTitle")?.value.trim() || "";
    const message = el("bcMessage")?.value.trim() || "";
    const target_role = el("bcTarget")?.value || "all";
    if (btn) { btn.disabled = true; btn.textContent = "Mengirim..."; }
    try {
      const res = await apiPost("admin.send_broadcast", { title, message, target_role });
      if (!state.publicSummaryCache) state.publicSummaryCache = {};
      state.publicSummaryCache.broadcasts = res.broadcasts || [];
      renderNotifBell();
      renderAdmin(false);
    } catch (err) {
      if (msg) {
        msg.className = "alert alert-err";
        msg.textContent = err.message || (state.siteSettings || DEFAULT_SITE_SETTINGS).msg_error_fallback;
        msg.classList.remove("hidden");
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "Kirim ke Lonceng"; }
    }
  });
  document.querySelectorAll("[data-del-bc]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-del-bc");
      if (!id || !confirm("Hapus pemberitahuan ini dari lonceng semua akun?")) return;
      btn.disabled = true;
      try {
        const res = await apiPost("admin.delete_broadcast", { broadcast_id: id });
        if (!state.publicSummaryCache) state.publicSummaryCache = {};
        state.publicSummaryCache.broadcasts = res.broadcasts || [];
        renderNotifBell();
        renderAdmin(false);
      } catch (err) {
        alert(err.message || "Gagal menghapus pemberitahuan.");
        btn.disabled = false;
      }
    });
  });
  el("siteSettingsForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = el("saveSiteSettingsBtn");
    const msg = el("siteSettingsMsg");
    const payload = {};
    Object.keys(DEFAULT_SITE_SETTINGS).forEach((k) => {
      const inp = el("set_" + k);
      if (inp) payload[k] = inp.value.trim();
    });
    if (btn) { btn.disabled = true; btn.textContent = "Menyimpan..."; }
    try {
      const res = await apiPost("master.update_settings", { settings: payload });
      applySiteSettings(res.site_settings || payload);
      state.publicSummaryCache = null;
      renderHero();
      if (msg) {
        msg.className = "alert alert-info";
        msg.textContent = res.message || "Pengaturan website berhasil disimpan.";
        msg.classList.remove("hidden");
      }
    } catch (err) {
      if (msg) {
        msg.className = "alert alert-err";
        msg.textContent = err.message || (state.siteSettings || DEFAULT_SITE_SETTINGS).msg_error_fallback;
        msg.classList.remove("hidden");
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "Simpan Pengaturan"; }
    }
  });
  el("accPkgSelect")?.addEventListener("change", (e) => {
    state.accPkgFilter = e.target.value;
    renderAdmin(false);
  });

  el("filterAccountSearch")?.addEventListener("input", (e) => {
    const qStr = e.target.value.trim().toLowerCase();
    document.querySelectorAll("#accountTableBody .acc-row").forEach((row) => {
      row.style.display = !qStr || (row.dataset.search || "").includes(qStr) ? "" : "none";
    });
  });

  el("filterShbSearch")?.addEventListener("input", (e) => {
    const qStr = e.target.value.trim().toLowerCase();
    document.querySelectorAll("#shbTableBody .shb-row").forEach((row) => {
      row.style.display = !qStr || (row.dataset.search || "").includes(qStr) ? "" : "none";
    });
  });

  el("filterAllDepJamaah")?.addEventListener("input", (e) => {
    const qStr = e.target.value.trim().toLowerCase();
    document.querySelectorAll("#jamaahGroupList .jamaah-group").forEach((node) => {
      node.style.display = !qStr || (node.dataset.search || "").includes(qStr) ? "" : "none";
    });
  });

  el("admMethod")?.addEventListener("change", (e) => {
    const m = e.target.value;
    el("admTransferFields")?.classList.toggle("hidden", m === "cash");
    el("admBankWrap")?.classList.toggle("hidden", m !== "transfer");
  });

  el("adminCashForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const method = el("admMethod").value;
      const payload = {
        shohibul_id: el("admShohibul").value,
        payment_method: method,
        amount: Number(el("admAmount").value),
        notes: el("admNotes").value
      };
      if (method === "transfer" || method === "qris") {
        payload.destination_bank = method === "qris" ? "QRIS" : el("admBank").value;
        const file = el("admProof")?.files?.[0];
        if (file) {
          if (!["image/jpeg", "image/png"].includes(file.type)) {
            alert("Format bukti pembayaran hanya JPG/JPEG atau PNG.");
            return;
          }
          payload.proof_mime = file.type;
          payload.proof_base64 = await readFileAsBase64(file);
        }
      }
      const res = await apiPost("admin.deposit_cash", payload);
      state.reportCache = null;
      state.publicSummaryCache = null;
      alert(res.receipt
        ? "Setoran tunai berhasil dicatat & terverifikasi. Kwitansi: " + res.receipt.receipt_number
        : (method === "qris"
          ? "Setoran QRIS dicatat dengan status Menunggu Verifikasi."
          : "Setoran transfer dicatat (Bank " + payload.destination_bank + ") dengan status Menunggu Verifikasi."));
      renderAdmin(true);
    } catch (err) { alert(err.message); }
  });

  el("adminRealForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiPost("admin.add_realization", {
        category: el("realCat").value,
        direction: "credit_out",
        description: el("realDesc").value,
        vendor_name: el("realVendor").value,
        amount: Number(el("realAmount").value)
      });
      alert("Realisasi dana berhasil dicatat.");
      state.reportCache = null;
      state.publicSummaryCache = null;
      renderAdmin(true);
    } catch (err) { alert(err.message); }
  });

  el("createAdminForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const box = el("createAdminMsg");
    box.classList.add("hidden");
    try {
      const payload = {
        full_name: el("newAdminName").value.trim(),
        username: el("newAdminUsername").value.trim().toLowerCase(),
        phone: el("newAdminPhone").value.trim(),
        password: el("newAdminPassword").value
      };
      await apiPost("master.create_admin", payload);
      state.adminDataCache = null;
      box.className = "alert alert-info";
      box.innerHTML = `Akun Admin <strong>${esc(payload.full_name)}</strong> (<code>${esc(payload.username)}</code>) berhasil dibuat dan langsung aktif.`;
      box.classList.remove("hidden");
      e.target.reset();
    } catch (err) {
      box.className = "alert alert-err";
      box.textContent = err.message;
      box.classList.remove("hidden");
    }
  });
}

window.setAdminTab = (tab) => {
  if (state.adminTab === tab && state.adminDataCache) return;
  state.adminTab = tab;
  renderAdmin(false);
};

window.setAdminSubTab = (sub) => {
  if (state.adminSubTab === sub && state.adminDataCache) return;
  state.adminSubTab = sub;
  renderAdmin(false);
};

window.copyResetPw = async (btn) => {
  const text = el("lastResetPwVal")?.textContent || "";
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    const orig = btn.textContent;
    btn.textContent = "Tersalin!";
    setTimeout(() => { btn.textContent = orig; }, 1600);
  } catch {
    prompt("Salin password baru ini:", text);
  }
};

window.quickResetAccountPassword = async (userId, username, fullName) => {
  const input = prompt(`Reset password untuk ${fullName} (@${username})\n\nMasukkan password baru (min. 6 karakter), atau biarkan kosong untuk generate otomatis:`, "");
  if (input === null) return;
  const customPw = input.trim();
  if (customPw && customPw.length < 6) {
    alert("Password baru minimal 6 karakter.");
    return;
  }
  const box = el("resetPwMsg");
  if (box) box.classList.add("hidden");
  try {
    const res = await apiPost("admin.reset_password", {
      target_user_id: userId,
      new_password: customPw
    });
    if (box) {
      box.className = "alert alert-info";
      box.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"><span>Password baru untuk <strong>${esc(res.full_name)}</strong> (<code>${esc(res.username)}</code>): <code id="lastResetPwVal"><strong>${esc(res.new_password)}</strong></code></span><button class="btn btn-outline btn-sm" type="button" onclick="window.copyResetPw(this)">Salin Password</button></div><div style="font-size:12px;margin-top:4px;opacity:0.85;">Ditampilkan sekali demi keamanan. Segera salin dan kirimkan ke pemilik akun.</div>`;
      box.classList.remove("hidden");
      box.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      alert(`Password baru untuk ${res.full_name} (${res.username}): ${res.new_password}`);
    }
  } catch (err) {
    if (box) {
      box.className = "alert alert-err";
      box.textContent = err.message;
      box.classList.remove("hidden");
    } else {
      alert(err.message);
    }
  }
};

window.openPendingUserDetail = (userId) => {
  const q = state.adminQueueCache || state.adminDataCache?.q || {};
  const u = (q.pending_users || []).find((item) => item.user_id === userId);
  if (!u) return;
  const body = el("shbDetailBody");
  if (!body) return;

  const phoneRaw = String(u.phone || "").trim();
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const waDigits = phoneDigits.startsWith("0") ? "62" + phoneDigits.slice(1) : phoneDigits;
  const email = String(u.email || "").trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const waHtml = waDigits.length >= 9
    ? `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(phoneRaw)}</span><a href="https://wa.me/${esc(waDigits)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:12px;">Chat WA</a></div>`
    : `<span class="row-sub">Belum diisi</span>`;
  const emailHtml = emailValid
    ? `<a href="mailto:${esc(email)}" style="color:#164e3e;text-decoration:underline;">${esc(email)}</a>`
    : (email ? esc(email) : `<span class="row-sub">Belum diisi</span>`);

  const rowStyle = "display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:9px 0;border-bottom:1px solid var(--border,#e5e1d6);font-size:13.5px;";
  const lblStyle = "color:var(--muted,#5c6862);min-width:130px;flex-shrink:0;";
  const valStyle = "text-align:right;color:var(--text,#1c2421);word-break:break-word;";

  body.innerHTML = `
    <div style="background:var(--surface-soft,#f2efe6);border:1px solid var(--border,#e5e1d6);border-radius:12px;padding:14px 16px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-size:16px;font-weight:700;color:#123c31;">${esc(u.full_name)}</div>
          <div class="row-sub" style="margin-top:2px;">Pendaftar Baru · ${esc(formatWibTimestamp(u.created_at, ""))}</div>
        </div>
        <span class="badge b-pending">Menunggu Persetujuan</span>
      </div>
    </div>

    ${detailPkgTabs}
    <div>
      <div style="${rowStyle}"><span style="${lblStyle}">1. Nama Lengkap</span><strong style="${valStyle}">${esc(u.full_name || "—")}</strong></div>
      <div style="${rowStyle}"><span style="${lblStyle}">2. No. WhatsApp</span><div style="${valStyle}">${waHtml}</div></div>
      <div style="${rowStyle};border-bottom:0;"><span style="${lblStyle}">3. Email</span><div style="${valStyle}">${emailHtml}</div></div>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-top:16px;padding-top:12px;border-top:1px solid var(--border,#e5e1d6);">
      <button class="btn btn-outline btn-sm" type="button" onclick="closeShohibulDetail()">Tutup</button>
      <button class="btn btn-danger btn-sm" type="button" onclick="closeShohibulDetail(); deletePendingUser('${esc(u.user_id)}')">Hapus</button>
      <button class="btn btn-outline btn-sm" type="button" onclick="closeShohibulDetail(); rejectUser('${esc(u.user_id)}')">Tolak</button>
      <button class="btn btn-primary btn-sm" type="button" onclick="closeShohibulDetail(); approveUser('${esc(u.user_id)}')">Terima</button>
    </div>
  `;

  el("shohibulDetailModal")?.classList.remove("hidden");
};

window.closeShohibulDetail = () => {
  el("shohibulDetailModal")?.classList.add("hidden");
};

window.saveShohibulOwnerLink = async (shohibulId) => {
  const ownerUserId = el("linkOwnerSelect")?.value || "";
  try {
    const res = await apiPost("admin.link_shohibul_owner", { shohibul_id: shohibulId, owner_user_id: ownerUserId });
    alert(res.message || "Tautan akun berhasil disimpan.");
    state.adminDataCache = null;
    closeShohibulDetail();
    await renderAdmin(true);
  } catch (err) {
    alert(err.message);
  }
};

window.toggleShbPkgDropdown = (shohibulId) => {
  if (!state._expandedShbPkgs) state._expandedShbPkgs = new Set();
  const show = !state._expandedShbPkgs.has(shohibulId);
  if (show) state._expandedShbPkgs.add(shohibulId);
  else state._expandedShbPkgs.delete(shohibulId);
  document.querySelectorAll(`tr[data-parent-shb="${shohibulId}"]`).forEach((tr) => tr.classList.toggle("hidden", !show));
  const btn = document.querySelector(`button[onclick="toggleShbPkgDropdown('${shohibulId}')"]`);
  if (btn) {
    const count = document.querySelectorAll(`tr[data-parent-shb="${shohibulId}"]`).length;
    btn.textContent = `${show ? "▴ Sembunyikan" : "▾ Lihat"} ${count} Paket`;
  }
};

window.deleteShohibulPackage = async (shohibulId, pkgId, label) => {
  if (!confirm(`Hapus paket "${label}" dari Shohibul ini?\n(Target total akan otomatis disesuaikan ulang.)`)) return;
  try {
    await apiPost("admin.delete_package", { shohibul_id: shohibulId, pkg_id: pkgId });
    state.adminDataCache = null;
    await renderAdmin(true);
  } catch (err) {
    alert(err.message);
  }
};

window.setDetailPkgTab = (val) => {
  if (!state._detailShbId) return;
  window.openShohibulDetail(state._detailShbId, val === "all" ? "all" : Number(val));
};

window.openShohibulDetail = (shohibulId, activePkgIdx = "all") => {
  state._detailShbId = shohibulId;
  const x = (adminCache.participants || []).find((p) => p.shohibul_id === shohibulId);
  if (!x) return;
  const body = el("shbDetailBody");
  if (!body) return;

  const phoneRaw = String(x.phone || "").trim();
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const waDigits = phoneDigits.startsWith("0") ? "62" + phoneDigits.slice(1) : phoneDigits;
  const email = String(x.email || "").trim();
  const address = String(x.address || "").trim();
  const isComplete = Boolean(String(x.full_name || "").trim() && phoneRaw && email && address);

  const pid = String(x.program_id || "").toUpperCase();
  const grp = String(x.group_label || "").trim();
  const isKambing = pid.includes("KAMBING") || grp.toLowerCase().includes("kambing");
  const pkgLabel = isKambing ? "Paket Kambing" : "Paket Sapi";

  const st = String(x.account_status || "active").toLowerCase();
  const stLabel = st === "active" ? "Aktif"
    : st === "awaiting_email_verification" ? "Menunggu Verifikasi Email"
    : st === "pending" ? "Pending"
    : st === "rejected" ? "Ditolak" : st;
  const stCls = st === "active" ? "b-verified" : st === "rejected" ? "b-rejected" : "b-pending";

  const shbPkgs = getShohibulPackages(x);
  const allDeps = state.adminDataCache?.allRes?.deposits || [];
  const rawVerified = allDeps
    .filter((d) => d && d.shohibul_id === x.shohibul_id && d.status === "verified" && !d.deleted_at)
    .reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const pkgSlice = computePackageSlice(shbPkgs, activePkgIdx, rawVerified);
  const detailPkgTabs = buildPackageTabsHtml(shbPkgs, activePkgIdx, "setDetailPkgTab");
  const targetAmt = pkgSlice.target;
  const verifiedTotal = pkgSlice.verified;
  const pct = pkgSlice.pct;

  const waHtml = waDigits.length >= 9
    ? `<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;"><span>${esc(phoneRaw)}</span><a href="https://wa.me/${esc(waDigits)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:12px;">Chat WA</a></div>`
    : `<span class="row-sub">Belum diisi</span>`;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const emailHtml = emailValid
    ? `<a href="mailto:${esc(email)}" style="color:#164e3e;text-decoration:underline;">${esc(email)}</a>`
    : (email ? esc(email) : `<span class="row-sub">Belum diisi</span>`);
  const addrHtml = address ? esc(address) : `<span class="row-sub">Belum diisi</span>`;

  const rowStyle = "display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:9px 0;border-bottom:1px solid var(--border,#e5e1d6);font-size:13.5px;";
  const lblStyle = "color:var(--muted,#5c6862);min-width:130px;flex-shrink:0;";
  const valStyle = "text-align:right;color:var(--text,#1c2421);word-break:break-word;";

  body.innerHTML = `
    <div style="background:var(--surface-soft,#f2efe6);border:1px solid var(--border,#e5e1d6);border-radius:12px;padding:14px 16px;margin-bottom:12px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
        <div>
          <div style="font-size:16px;font-weight:700;color:#123c31;">${esc(x.full_name)}</div>
          <div class="row-sub" style="margin-top:2px;">${esc(x.shohibul_code || "-")} · <code>@${esc(x.username || "-")}</code></div>
        </div>
        <span class="badge ${isComplete ? "b-verified" : "b-pending"}">${isComplete ? "Data Lengkap" : "Data Belum Lengkap"}</span>
      </div>
    </div>

    <div>
      <div style="${rowStyle}"><span style="${lblStyle}">1. Nama Lengkap</span><strong style="${valStyle}">${esc(x.full_name || "—")}</strong></div>
      <div style="${rowStyle}"><span style="${lblStyle}">2. No. WhatsApp</span><div style="${valStyle}">${waHtml}</div></div>
      <div style="${rowStyle}"><span style="${lblStyle}">3. Email</span><div style="${valStyle}">${emailHtml}</div></div>
      <div style="${rowStyle}"><span style="${lblStyle}">4. Alamat Rumah</span><div style="${valStyle}">${addrHtml}</div></div>
      <div style="${rowStyle}"><span style="${lblStyle}">Kelompok &amp; Paket</span><div style="${valStyle}">${esc(grp || "—")} · ${shbPkgs.map((p, i) => {
        const isK = String(p.program_id || "").toUpperCase().includes("KAMBING");
        return `<span class="badge ${isK ? "b-pending" : "b-verified"}" style="margin:2px 0;">P${i + 1}: ${esc(p.label || pkgLabel)}</span>`;
      }).join(" ")}</div></div>
      <div style="${rowStyle}"><span style="${lblStyle}">Status Akun</span><div style="${valStyle}"><span class="badge ${stCls}">${esc(stLabel)}</span></div></div>
      <div style="${rowStyle};border-bottom:0;"><span style="${lblStyle}">Progres Tabungan</span><div style="${valStyle}"><strong>${fmtRp(verifiedTotal)}</strong> / ${fmtRp(targetAmt)} <span class="row-sub">(${pct}%)</span></div></div>
    </div>

    <div style="margin-top:12px;padding:12px;background:#f5f9f6;border:1px solid #cce0d5;border-radius:10px;">
      <label for="linkOwnerSelect" style="display:block;font-size:12.5px;font-weight:700;color:#123c31;margin-bottom:6px;">Tautkan ke 1 Akun Pengelola (Multi-Shohibul)</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
        <select id="linkOwnerSelect" style="flex:1;min-width:200px;">
          <option value="">— Mandiri (login pakai akun sendiri) —</option>
          ${(adminCache.participants || [])
            .filter((p) => p.user_id && p.user_id !== x.user_id)
            .map((p) => `<option value="${esc(p.user_id)}"${String(x.owner_user_id || "") === String(p.user_id) ? " selected" : ""}>@${esc(p.username || "-")} — ${esc(p.full_name)}</option>`)
            .join("")}
        </select>
        <button class="btn btn-primary btn-sm" type="button" style="width:auto;" onclick="saveShohibulOwnerLink('${esc(x.shohibul_id)}')">Simpan Tautan</button>
      </div>
      <div class="row-sub" style="margin-top:4px;font-size:11.5px;">Data Shohibul, setoran, kwitansi, &amp; kuota kelompok tetap utuh dan terpisah.</div>
    </div>

    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--border,#e5e1d6);">
      <button class="btn btn-outline btn-sm" type="button" onclick="closeShohibulDetail()">Tutup</button>
      <button class="btn btn-primary btn-sm" type="button" onclick="closeShohibulDetail(); openEditShohibul('${esc(x.shohibul_id)}')">Ubah Data</button>
    </div>
  `;

  el("shohibulDetailModal")?.classList.remove("hidden");
};

window.openEditShohibul = (shohibulId) => {
  const x = (adminCache.participants || []).find((p) => p.shohibul_id === shohibulId);
  if (!x) return;
  el("editShbId").value = x.shohibul_id;
  el("editShbName").value = x.full_name || "";
  if (el("editShbQurbanName")) el("editShbQurbanName").value = x.qurban_name || "";
  el("editShbPhone").value = x.phone || "";
  el("editShbGroup").value = x.group_label || "";
  el("editShbTarget").value = Number(x.target_amount) || CONFIG.DEFAULT_TARGET_PER_SHOHIBUL;
  el("editShohibulModal").classList.remove("hidden");
};

window.deleteShohibul = async (shohibulId) => {
  const x = (adminCache.participants || []).find((p) => p.shohibul_id === shohibulId);
  const name = x ? x.full_name : shohibulId;
  const reason = prompt("Masukkan alasan penghapusan Shohibul " + name + ":");
  if (!reason) return;
  if (!confirm("Yakin hapus data Shohibul " + name + "? (Hanya berhasil jika belum memiliki riwayat setoran aktif)")) return;
  try {
    await apiPost("admin.delete_shohibul", { shohibul_id: shohibulId, reason });
    state.reportCache = null;
    state.publicSummaryCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.openEditReal = (realId) => {
  const r = (adminCache.realizations || []).find((item) => item.realization_id === realId);
  if (!r) return;
  el("editRealId").value = r.realization_id;
  el("editRealDate").value = String(r.tx_date || "").slice(0, 10);
  el("editRealCat").value = r.category || "sapi_limosin";
  el("editRealDesc").value = r.description || "";
  el("editRealVendor").value = r.vendor_name || "";
  el("editRealAmount").value = Number(r.amount || 0);
  el("editRealModal").classList.remove("hidden");
};

window.deleteRealization = async (realId) => {
  const reason = prompt("Masukkan alasan penghapusan realisasi " + realId + ":");
  if (!reason) return;
  if (!confirm("Yakin hapus data realisasi " + realId + "?")) return;
  try {
    await apiPost("admin.delete_realization", { realization_id: realId, reason });
    state.reportCache = null;
    state.publicSummaryCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.approveUser = async (userId) => {
  if (!confirm("Setujui dan aktifkan akun ini?")) return;
  try {
    const res = await apiPost("admin.approve_user", { user_id: userId });
    if (res.email_sent) {
      alert(`Akun disetujui!\nUsername: ${res.username}\nEmail verifikasi terkirim ke: ${res.email_to}`);
    } else {
      alert(`Akun disetujui (Username: ${res.username}), TETAPI email belum terkirim.\nAlasan: ${res.email_error || "Cek izin MailApp di Apps Script."}`);
    }
    renderAdmin(true);
  }
  catch (err) { alert(err.message); }
};

window.rejectUser = async (userId) => {
  const reason = prompt("Masukkan alasan penolakan pendaftaran akun ini:");
  if (!reason) return;
  if (!confirm("Tolak pendaftaran akun ini?")) return;
  try {
    await apiPost("admin.reject_user", { user_id: userId, reason });
    state.reportCache = null;
    state.publicSummaryCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.deletePendingUser = async (userId) => {
  const reason = prompt("Masukkan alasan penghapusan pendaftaran akun pending ini:");
  if (!reason) return;
  if (!confirm("Yakin hapus permanen pendaftaran akun ini dari antrean?")) return;
  try {
    await apiPost("admin.delete_user", { user_id: userId, reason });
    state.reportCache = null;
    state.publicSummaryCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.approveDep = async (depositId) => {
  if (!confirm("Setujui transaksi " + depositId + " dan terbitkan kwitansi?")) return;
  try {
    const res = await apiPost("admin.approve_deposit", { deposit_id: depositId });
    alert("Transaksi disetujui. Kwitansi: " + res.receipt.receipt_number);
    state.reportCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.rejectDep = async (depositId) => {
  const reason = prompt("Masukkan alasan penolakan:");
  if (!reason) return;
  try { await apiPost("admin.reject_deposit", { deposit_id: depositId, reason }); renderAdmin(true); }
  catch (err) { alert(err.message); }
};

window.deleteAnyDeposit = async (depositId, status) => {
  const warn = status === "verified"
    ? "PERHATIAN: Transaksi ini sudah TERVERIFIKASI. Menghapusnya akan mengurangi saldo jamaah dan membatalkan kwitansi terkait.\n\n"
    : "";
  const reason = prompt(warn + "Masukkan alasan penghapusan riwayat setoran " + depositId + ":");
  if (!reason) return;
  if (!confirm("Yakin hapus riwayat setoran " + depositId + "?")) return;
  try {
    await apiPost("admin.delete_deposit", { deposit_id: depositId, reason });
    state.reportCache = null;
    state.publicSummaryCache = null;
    renderAdmin(true);
  } catch (err) { alert(err.message); }
};

window.deleteMyPending = async (depositId) => {
  if (!confirm("Yakin hapus pengajuan setoran " + depositId + "? Pengajuan yang masih menunggu verifikasi ini akan dibatalkan.")) return;
  try {
    await apiPost("deposits.delete_mine", { deposit_id: depositId });
    state.myDepositsCache = null;
    state.reportCache = null;
    state.publicSummaryCache = null;
    await renderTabunganAnda();
  } catch (err) {
    alert(err.message);
  }
};

window.deletePending = async (depositId) => {
  const reason = prompt("Alasan penghapusan pengajuan pending (tercatat di audit log):");
  if (!reason) return;
  if (!confirm("Yakin arsipkan/hapus pengajuan pending " + depositId + "?")) return;
  try { await apiPost("admin.delete_pending", { deposit_id: depositId, reason }); renderAdmin(true); }
  catch (err) { alert(err.message); }
};

async function handleLogout() {
  try { await apiPost("auth.logout"); } catch (_) {}
  sessionStorage.removeItem("tq_token");
  state.token = "";
  state.user = null;
  state.balance = null;
  state.reportCache = null;
  state.myDepositsCache = null;
  state.adminDataCache = null;
  state._reportCacheTs = 0;
  state._pubCacheTs = 0;
  state.adminQueueCache = null;
  _proofCache.clear();
  syncNavState();
  toggleDrawer(false);
  showView("beranda");
  syncBottomNavRole();
}

function initHeroAnimalFallback() {
  document.querySelectorAll(".hero-animal-img").forEach((img) => {
    const hideContainer = () => {
      if (img.parentElement) img.parentElement.style.display = "none";
    };
    img.addEventListener("error", hideContainer, { once: true });
    if (img.complete && img.naturalWidth === 0) hideContainer();
  });
}

function init() {
  try {
    const _savedCfg = JSON.parse(localStorage.getItem("tq_site_settings") || "null");
    if (_savedCfg && typeof _savedCfg === "object") applySiteSettings(_savedCfg);
  } catch (_) {}
  initHeroAnimalFallback();
  initNotifBell();
  syncBottomNavRole();
  ensureBanksLoaded();
  el("navLoginBtn").addEventListener("click", () => openAuthModal("shohibul"));
  el("backToBerandaBtn")?.addEventListener("click", () => { closeAuthModal(); showView("beranda"); });
  el("drawerLoginBtn").addEventListener("click", () => { toggleDrawer(false); openAuthModal("shohibul"); });
  el("authModal").addEventListener("click", (e) => { if (e.target === el("authModal") && !el("authModal").classList.contains("auth-gate-mode")) closeAuthModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el("authModal").classList.contains("hidden") && !el("authModal").classList.contains("auth-gate-mode")) closeAuthModal();
  });

  el("programDropdownBtn")?.addEventListener("click", () => {
    document.querySelector(".nav-dropdown").classList.toggle("open");
  });
  document.addEventListener("click", (e) => {
    const dd = document.querySelector(".nav-dropdown");
    if (dd && !dd.contains(e.target)) dd.classList.remove("open");
  });

  el("menuBtn").addEventListener("click", () => toggleDrawer(true));
  el("bottomNavMenuBtn")?.addEventListener("click", () => toggleDrawer(true));
  el("closeDrawerBtn").addEventListener("click", () => toggleDrawer(false));
  el("drawerBackdrop").addEventListener("click", () => toggleDrawer(false));

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => showView(btn.dataset.view));
  });
  document.querySelector(".brand").addEventListener("click", (e) => {
    e.preventDefault();
    showView("beranda");
  });

  const closeProfileMenu = () => {
    el("profileDropdown")?.classList.add("hidden");
    el("navUserBadge")?.setAttribute("aria-expanded", "false");
  };

  const openChangePwModal = () => {
    if (!state.user) return;
    closeProfileMenu();
    toggleDrawer(false);
    const minLen = state.user.role === "shohibul" ? 6 : 8;
    el("cpUsername").textContent = state.user.username || state.user.full_name;
    el("cpNewLabel").textContent = `Password Baru (min. ${minLen} karakter)`;
    el("cpNew").minLength = minLen;
    el("cpConfirm").minLength = minLen;
    el("changePasswordForm").reset();
    el("changePwMsg").classList.add("hidden");
    el("changePwModal").classList.remove("hidden");
  };

  const closeChangePwModal = () => {
    el("changePwModal").classList.add("hidden");
  };

  el("navUserBadge").addEventListener("click", (e) => {
    e.stopPropagation();
    const dd = el("profileDropdown");
    const willOpen = dd.classList.contains("hidden");
    dd.classList.toggle("hidden", !willOpen);
    el("navUserBadge").setAttribute("aria-expanded", String(willOpen));
  });

  document.addEventListener("click", (e) => {
    if (!el("profileMenuWrap")?.contains(e.target)) closeProfileMenu();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProfileMenu();
      closeChangePwModal();
    }
  });

  const openProfileDataModal = () => {
    if (!state.user) return;
    el("profileDropdown")?.classList.add("hidden");
    toggleDrawer(false);
    el("pdFullName").value = state.user.full_name || "";
    el("pdPhone").value = state.user.phone || "";
    el("pdEmail").value = state.user.email || "";
    el("pdAddress").value = state.user.address || "";
    const mList = Array.isArray(state.user.managed_shohibuls) ? state.user.managed_shohibuls : [];
    const selWrap = el("pdShohibulSelectWrap");
    const selEl = el("pdShohibulSelect");
    if (mList.length >= 2 && selWrap && selEl) {
      selWrap.classList.remove("hidden");
      selEl.innerHTML = mList.map((m) => `<option value="${esc(m.shohibul_id)}">${esc(m.full_name)} (${esc(m.shohibul_code)})</option>`).join("");
      const actId = getActiveShohibulId();
      if (actId && mList.some((m) => m.shohibul_id === actId)) selEl.value = actId;
      const syncQn = () => {
        const picked = mList.find((m) => m.shohibul_id === selEl.value);
        if (el("pdQurbanName")) el("pdQurbanName").value = (picked && picked.qurban_name) || "";
      };
      syncQn();
      selEl.onchange = syncQn;
    } else {
      selWrap?.classList.add("hidden");
      if (el("pdQurbanName")) el("pdQurbanName").value = state.user.qurban_name || (state.balance && state.balance.qurban_name) || "";
    }
    const msg = el("profileDataMsg");
    if (msg) msg.classList.add("hidden");
    el("profileDataModal")?.classList.remove("hidden");
  };
  const closeProfileDataModal = () => {
    el("profileDataModal")?.classList.add("hidden");
  };
  window.openProfileDataModal = openProfileDataModal;

  el("profileDataBtn")?.addEventListener("click", openProfileDataModal);
  el("drawerProfileDataBtn")?.addEventListener("click", openProfileDataModal);
  el("closeProfileDataModalBtn")?.addEventListener("click", closeProfileDataModal);
  el("profileDataModal")?.addEventListener("click", (e) => {
    if (e.target.id === "profileDataModal") closeProfileDataModal();
  });
  el("profileDataForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const box = el("profileDataMsg");
    box.classList.add("hidden");
    try {
      const res = await apiPost("profile.update", {
        full_name: el("pdFullName").value,
        phone: el("pdPhone").value,
        email: el("pdEmail").value,
        address: el("pdAddress").value,
        qurban_name: el("pdQurbanName")?.value.trim() || "",
        shohibul_id: (el("pdShohibulSelectWrap") && !el("pdShohibulSelectWrap").classList.contains("hidden")) ? (el("pdShohibulSelect")?.value || "") : (state.user.shohibul_id || "")
      });
      state.user = { ...(state.user || {}), ...(res.user || {}) };
      if (el("profileFullName")) el("profileFullName").textContent = state.user.full_name || "";
      renderNotifBell();
      box.className = "alert alert-info";
      box.textContent = res.message || "Data diri berhasil disimpan.";
      box.classList.remove("hidden");
    } catch (err) {
      box.className = "alert alert-err";
      box.textContent = err.message;
      box.classList.remove("hidden");
    }
  });

  el("profileChangePwBtn").addEventListener("click", openChangePwModal);
  el("drawerChangePwBtn")?.addEventListener("click", openChangePwModal);
  el("closeChangePwModalBtn").addEventListener("click", closeChangePwModal);
  el("shohibulDetailModal")?.addEventListener("click", (e) => {
    if (e.target.id === "shohibulDetailModal") window.closeShohibulDetail();
  });
  el("closeEditShohibulBtn")?.addEventListener("click", () => el("editShohibulModal").classList.add("hidden"));
  el("editShohibulModal")?.addEventListener("click", (e) => {
    if (e.target.id === "editShohibulModal") el("editShohibulModal").classList.add("hidden");
  });
  el("editShohibulForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiPost("admin.update_shohibul", {
        shohibul_id: el("editShbId").value,
        full_name: el("editShbName").value.trim(),
        qurban_name: el("editShbQurbanName")?.value.trim() || "",
        phone: el("editShbPhone").value.trim(),
        group_label: el("editShbGroup").value.trim(),
        target_amount: Number(el("editShbTarget").value || 0)
      });
      el("editShohibulModal").classList.add("hidden");
      state.reportCache = null;
      state.publicSummaryCache = null;
      renderAdmin(true);
    } catch (err) { alert(err.message); }
  });

  el("closeEditRealBtn")?.addEventListener("click", () => el("editRealModal").classList.add("hidden"));
  el("editRealModal")?.addEventListener("click", (e) => {
    if (e.target.id === "editRealModal") el("editRealModal").classList.add("hidden");
  });
  el("editRealForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      await apiPost("admin.update_realization", {
        realization_id: el("editRealId").value,
        tx_date: el("editRealDate").value,
        category: el("editRealCat").value,
        description: el("editRealDesc").value.trim(),
        vendor_name: el("editRealVendor").value.trim(),
        amount: Number(el("editRealAmount").value || 0)
      });
      el("editRealModal").classList.add("hidden");
      state.reportCache = null;
      state.publicSummaryCache = null;
      renderAdmin(true);
    } catch (err) { alert(err.message); }
  });
  el("changePwModal").addEventListener("click", (e) => {
    if (e.target.id === "changePwModal") closeChangePwModal();
  });

  el("changePasswordForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const box = el("changePwMsg");
    box.classList.add("hidden");
    const oldPw = el("cpOld").value;
    const newPw = el("cpNew").value;
    const confirmPw = el("cpConfirm").value;
    if (newPw !== confirmPw) {
      box.className = "alert alert-err";
      box.textContent = "Konfirmasi password baru tidak cocok.";
      box.classList.remove("hidden");
      return;
    }
    try {
      const res = await apiPost("auth.change_password", { old_password: oldPw, new_password: newPw });
      box.className = "alert alert-info";
      box.textContent = res.message;
      box.classList.remove("hidden");
      e.target.reset();
    } catch (err) {
      box.className = "alert alert-err";
      box.textContent = err.message;
      box.classList.remove("hidden");
    }
  });

  el("navLogoutBtn").addEventListener("click", () => {
    closeProfileMenu();
    handleLogout();
  });
  el("logoutBtn").addEventListener("click", handleLogout);

  el("toggleLoginPwBtn")?.addEventListener("click", () => togglePw("loginPassword", "toggleLoginPwBtn"));
  el("toggleRegPwBtn")?.addEventListener("click", () => togglePw("regPassword", "toggleRegPwBtn"));
  el("forgotPwBtn")?.addEventListener("click", () => {
    el("forgotPwPanel")?.classList.toggle("hidden");
  });
  el("gotoRegisterLink")?.addEventListener("click", () => {
    el("forgotPwPanel")?.classList.add("hidden");
    el("authAlert")?.classList.add("hidden");
    showAuthForm("register");
  });
  el("backToLoginTopBtn")?.addEventListener("click", () => {
    el("gotoLoginLink")?.click();
  });
  el("gotoLoginLink")?.addEventListener("click", () => {
    el("authAlert")?.classList.add("hidden");
    showAuthForm("shohibul");
  });

  el("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const origText = submitBtn ? submitBtn.textContent : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Memverifikasi...";
    }
    el("authAlert")?.classList.add("hidden");
    try {
      const res = await apiPost("auth.login", {
        username: el("loginUsername").value,
        password: el("loginPassword").value
      });
      state.token = res.token;
      sessionStorage.setItem("tq_token", res.token);
      const me = (res.user && res.balance !== undefined) ? { user: res.user, balance: res.balance } : await apiPost("me");
      state.user = me.user;
      state.balance = me.balance;
      el("loginUsername")?.blur();
      el("loginPassword")?.blur();
      syncNavState();
      closeAuthModal();
      resetIdleTimer();
      showView(me.user.role === "shohibul" ? "beranda" : "admin");
      scrollToHeaderTop();
      requestAnimationFrame(scrollToHeaderTop);
    } catch (err) {
      setAuthAlert(err.message, "err");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = origText || "Masuk";
      }
    }
  });

  el("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await apiPost("auth.register", {
        full_name: el("regFullName").value,
        phone: el("regPhone").value.trim(),
        email: el("regEmail")?.value.trim() || "",
        password: el("regPassword")?.value || "",
        website: el("regWebsite")?.value || ""
      });
      setAuthAlert(`${res.message} Kode: ${res.shohibul_code}`, "info");
      e.target.reset();
      const rp = el("regPassword");
      const rb = el("toggleRegPwBtn");
      if (rp) rp.type = "password";
      if (rb) { rb.textContent = "Lihat"; rb.setAttribute("aria-label", "Tampilkan password"); rb.setAttribute("aria-pressed", "false"); }
      showAuthForm("shohibul");
    } catch (err) { setAuthAlert(err.message, "err"); }
  });

  syncNavState();
  if (state.token) {
    apiPost("me")
      .then((me) => {
        state.user = me.user;
        state.balance = me.balance;
        syncNavState();
        showView(me.user.role === "shohibul" ? "beranda" : "admin");
      })
      .catch(() => {
        sessionStorage.removeItem("tq_token");
        state.token = "";
        syncNavState();
        showView("beranda");
        syncBottomNavRole();
      });
  } else {
    showView("beranda");
    syncBottomNavRole();
  }
}

init();

/* ---------- Post-Release Runtime Defenses ---------- */
const IDLE_TIMEOUT_MS = 5 * 60 * 1000;
let idleTimerId = null;
let lastActivityTs = Date.now();

function enforceFrameBusting() {
  try {
    if (window.top !== window.self) {
      document.documentElement.style.display = "none";
      window.top.location = window.self.location;
    }
  } catch (_) {
    document.documentElement.style.display = "none";
  }
}

async function triggerIdleLogout() {
  if (!state.token) return;
  if (idleTimerId) clearTimeout(idleTimerId);
  await handleLogout();
  setAuthAlert("Sesi berakhir otomatis karena tidak ada aktivitas selama 5 menit. Silakan masuk kembali.", "warn");
}

function resetIdleTimer() {
  lastActivityTs = Date.now();
  if (idleTimerId) clearTimeout(idleTimerId);
  if (!state.token || !state.user) return;
  idleTimerId = setTimeout(triggerIdleLogout, IDLE_TIMEOUT_MS);
}

function checkIdleElapsed() {
  if (!state.token || !state.user) return;
  if (Date.now() - lastActivityTs >= IDLE_TIMEOUT_MS) {
    triggerIdleLogout();
  }
}

function startIdleMonitor() {
  ["click", "keydown", "mousemove", "scroll", "touchstart"].forEach((evt) => {
    document.addEventListener(evt, resetIdleTimer, { passive: true });
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") checkIdleElapsed();
  });
  window.addEventListener("focus", checkIdleElapsed);
  resetIdleTimer();
}

enforceFrameBusting();
startIdleMonitor();