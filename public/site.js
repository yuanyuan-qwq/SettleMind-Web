const mail = "yuanyuanitsolution@gmail.com";
const mobile = matchMedia("(max-width: 760px)");
function preference(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}
function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Session-only in restricted browsers. */
  }
}
let zh = preference("lang", navigator.language).startsWith("zh");
let dark = preference("theme", "dark") === "dark";
let slide = mobile.matches ? 0 : 2;
mobile.addEventListener("change", render);
const t = (en, cn) => (zh ? cn : en);
const icon = (path) =>
  `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const arrow = icon("M4 12h16m-7-7 7 7-7 7");
const brand = '<a href="#" class="brand"><i></i>Settle<span>Mind</span></a>';
function render() {
  const compact = mobile.matches;
  const theme = dark ? "dark" : "light",
    lang = zh ? "zh" : "en";
  document.documentElement.lang = zh ? "zh-Hans" : "en";
  document.body.className = (compact ? "mobile" : "desktop") + " " + theme;
  document.title =
    "SettleMind · " + t("Travel expense splitter", "旅行分账助手");
  const labels = t(
    ["Trip expenses", "Spending report", "Settlement"],
    ["旅程账单", "消费报表", "结算清单"],
  );
  const step = t(
    `STEP ${String(slide + 1).padStart(2, "0")} / ${String(labels.length).padStart(2, "0")}`,
    `第 ${slide + 1} 步，共 ${labels.length} 步`,
  );
  const phone = (n) =>
    `<button class="phone ${slide === n ? "focus" : ""} p${n}" data-shot="${n}" aria-label="${t("Zoom", "放大")} · ${labels[n]}"><img width="780" height="1624" src="assets/${["trip", "report", "settle"][n]}-${lang}-${theme}.png" alt="${labels[n]}"></button>`;
  const play = `<button class="play" data-play><svg width="32" height="34" viewBox="0 0 32 34"><path fill="#42c5ff" d="M2 2V32L17 17Z"/><path fill="#47d380" d="M2 2L22 13L17 17Z"/><path fill="#ff565e" d="M2 32L22 21L17 17Z"/><path fill="#ffcb41" d="M17 17L22 13L30 17L22 21Z"/></svg><span><small>${t("COMING SOON ON", "即将上线")}</small>Google Play</span></button>`;
  const intro = t(
    "Pick who shared each dish. SettleMind splits tax and service charges by what each person spent, then shows who pays whom.",
    "每道菜选谁吃了，税费和服务费按各自消费比例分摊。旅行结束，直接看谁该转给谁、转多少。",
  );
  const title = compact
    ? t(
        "Share the trip.<br><em>Split the bill.</em>",
        "一起去旅行，<br><em>各付各的刚刚好。</em>",
      )
    : t("Six bills. <em>Two transfers.</em>", "六笔账，<em>两次转账。</em>");
  const mini = t(
    [
      "Enter each expense in its original currency. For a shared dinner, select who ate each dish and split the charges in proportion.",
      "Each person owes MYR 261. Alex paid MYR 546, including the villa and seafood dinner. The chart compares spending with payments.",
      "Maya pays Alex MYR 150 and Leo pays Alex MYR 135. Record each payment as it arrives, even if it only covers part of the balance.",
    ],
    [
      "用消费时的币种记账。一起吃饭时，每道菜单独选人，税费和服务费按消费占比分摊。",
      "每人应付 MYR 261。Alex 垫付了民宿和海鲜晚餐，共 MYR 546。图表能对比每个人的消费与垫付。",
      "Maya 转给 Alex 150 马币，Leo 转给 Alex 135 马币。分次还款也能逐笔记录，随时查看剩余欠款。",
    ],
  );
  const tabs = `<div class="switches">${labels.map((x, i) => `<button data-n="${i}" aria-pressed="${i === slide}">${x}</button>`).join("")}</div>`;
  const actions = `<div class="actions">${play}<a href="#tour">${t("Explore the app", "看看怎么用")} ${arrow}</a></div>`;
  const copy = `<div class="copy"><div class="kicker">${icon("M2 12l20-9-8 19-3-8zM11 14L22 3")} ${t("Offline travel expense splitter", "离线旅行分账助手")}</div><h1>${title}</h1><p>${!compact ? t("Alex, Maya and Leo spent MYR 783 in Penang. See how their trip turns into a simple payment list.", "Alex、Maya 和 Leo 在槟城一共花了 MYR 783。看看六笔消费如何变成一张清楚的转账清单。") : intro}</p>${!compact ? tabs : actions}</div>`;
  const features = [
    [
      t("Split by item", "逐项分账"),
      intro,
      "M4 3h16v18l-4-2-4 2-4-2-4 2zM8 8h8M8 13h6",
    ],
    [
      t("Use local currencies", "原币记账"),
      t(
        "Enter a rate per receipt or use one rate per currency at settlement. Choose the currency you want to pay in.",
        "可逐单输入历史汇率，也能结算时每种货币统一填一次。还款币种由你选。",
      ),
      "M3 7h17l-4-4M21 17H4l4 4",
    ],
    [
      t("Track repayments", "分次还款"),
      t(
        "Record partial payments and see the remaining balance. Corrections stay in the history.",
        "还一部分也能记下，随时查看剩余金额，更正记录可追溯。",
      ),
      "M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2",
    ],
    [
      t("Keep a copy", "报表与备份"),
      t(
        "Share a PDF or Excel report. To move your ledger and photos to another device, export and restore a ZIP backup.",
        "用 PDF 或 Excel 分享报表。换手机时导出 ZIP 备份，在新设备恢复账本和照片。",
      ),
      "M4 4v16h16M9 15v-4m5 4V5m5 10V8",
    ],
  ];
  document.querySelector("#site").innerHTML = `
<header><nav>${brand}<a class="nav" href="#features">${t("Features", "功能介绍")}</a><a class="nav" href="#tour">${t("App tour", "界面预览")}</a><a class="nav" href="#contact">${t("Contact us", "联系我们")}</a><div class="tools"><a class="mail" href="#contact" aria-label="${t("Contact us", "联系我们")}">${icon("M2 5h20v14H2zM2 5l10 8L22 5")}</a><button id="lang">${icon("M12 2a10 10 0 1 0 .01 0M2 12h20M12 2q-8 10 0 20 8-10 0-20")}${t("中文", "EN")}</button><button id="theme" aria-label="${t("Toggle theme", "切换明暗主题")}">${icon(dark ? "M12 7a5 5 0 1 0 .01 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" : "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z")}</button></div>${!compact ? play : ""}</nav></header>
<main><section class="hero"><div class="wrap">${copy}
${compact ? `<div class="pair">${phone(0)}${phone(1)}</div>` : `<div class="stage">${[0, 1, 2].map((i) => phone(i)).join("")}</div>`}
</div></section>
<div class="strip">${[t("No account", "无需注册"), t("Works offline", "离线可用"), t("No ads", "没有广告")].map((x) => `<span>${icon("M4 12l5 5L20 6")}${x}</span>`).join("")}</div>
<section class="tour wrap" id="tour">${phone(slide)}<div><div class="kicker">${step}</div><h2>${labels[slide]}</h2><p>${mini[slide]}</p>${tabs}${play}</div></section>
<section id="features"><div class="wrap"><h2>${t("From the first meal to the last transfer", "从第一餐到最后一笔转账")}</h2><div class="grid">${features.map(([h, p, i]) => `<div>${icon(i)}<h3>${h}</h3><p>${p}</p></div>`).join("")}</div></div></section>
<footer class="wrap" id="contact">
  <div>
    <h2>${t("Contact us", "联系我们")}</h2>
    <p>${t("Questions or feedback? Email us or reach our team through the Tech Pilot AI website. Please leave out private receipts and payment details.", "有问题或建议？欢迎发邮件或通过 Tech Pilot AI 官网联系我们。请勿附上私人账单或付款资料。")}</p>
    <div class="contact-links">
      <a href="mailto:${mail}">${mail} ↗</a>
      <a href="https://tech-pilot-ai.netlify.app/" target="_blank" rel="noopener noreferrer">${t("Tech Pilot AI website", "Tech Pilot AI 官网")} ↗</a>
      <a class="instagram" href="https://www.instagram.com/techpilotai/" target="_blank" rel="noopener noreferrer" aria-label="Instagram @techpilotai">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="6"/>
          <circle cx="12" cy="12" r="4.6"/>
          <circle cx="17.7" cy="6.3" r="1.25" fill="currentColor" stroke="none"/>
        </svg>
      </a>
    </div>
  </div>
  ${play}</footer></main>
<dialog><button class="close" aria-label="${t("Close", "关闭")}">×</button><div id="content"></div></dialog>`;
  const $ = (s) => document.querySelector(s);
  $("#theme").onclick = () => {
    dark = !dark;
    remember("theme", dark ? "dark" : "light");
    render();
    $("#theme").focus({ preventScroll: true });
  };
  $("#lang").onclick = () => {
    zh = !zh;
    remember("lang", zh ? "zh" : "en");
    render();
    $("#lang").focus({ preventScroll: true });
  };
  document.querySelectorAll("[data-n]").forEach(
    (x) =>
      (x.onclick = () => {
        const region = x.closest(".tour") ? ".tour" : ".hero";
        slide = +x.dataset.n;
        render();
        $(region + ' [data-n="' + slide + '"]').focus({ preventScroll: true });
      }),
  );
  const dialog = $("dialog");
  $(".close").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  document.querySelectorAll("[data-play],[data-shot]").forEach(
    (el) =>
      (el.onclick = () => {
        $("#content").innerHTML =
          el.dataset.shot !== undefined
            ? el.innerHTML
            : `<h3>${t("Coming soon to Google Play", "即将在 Google Play 上线")}</h3><p>${t("SettleMind is still in testing. Check back here for the download link.", "SettleMind 仍在内测中，上线后可在这里下载。")}</p><a href="mailto:${mail}">${mail}</a>`;
        dialog.setAttribute(
          "aria-label",
          el.getAttribute("aria-label") || "Google Play",
        );
        dialog.showModal();
      }),
  );
}
render();
