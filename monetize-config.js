/* ============================================================================
   DESKPICK 수익화 공용 설정 (monetize-config.js)
   ----------------------------------------------------------------------------
   이 파일 하나만 고치면 index.html · calc.html · builder.html · guides.html
   네 페이지의 광고 슬롯(data-ad-slot)과 제휴 영역이 한 번에 활성화됩니다.
   HTML은 건드릴 필요 없습니다. 아래 "값"만 채우고 저장 → GitHub에 업로드하면 끝.

   ┌ 채우는 순서 (하나만 채워도 그 수익원만 켜집니다) ──────────────────────┐
   │ 1) adsenseClient  : Google AdSense 승인 후 받은 "ca-pub-..." ID         │
   │ 2) adfitUnitId    : 카카오 애드핏 광고단위 ID ("DAN-...")                │
   │ 3) amazonTag      : 아마존 어소시에이츠 추적 ID (예: "deskpick-20")      │
   │ 4) temuInviteUrl  : 테무 어필리에이트 초대/공유 링크 (https://temu.to/…) │
   │    temuCode       : 테무 제휴 코드 (링크 옆에 함께 노출)                 │
   └────────────────────────────────────────────────────────────────────────┘

   · 애드센스와 애드핏을 둘 다 넣으면 adPreference 값("adsense" | "adfit")을
     우선해서 한 곳에만 광고를 넣습니다(광고망 약관상 한 슬롯에 이중 삽입 금지).
   · adsenseSlots 에 슬롯별 광고단위 ID를 넣으면 그 단위로 정확히 나갑니다.
     비워 두면 애드센스 "자동 광고(Auto ads)"가 페이지를 채웁니다.
   · 값이 비어 있으면 광고 자리는 지금처럼 "AD" 점선 박스로 남습니다
     (레이아웃 유지 + 승인 전 빈 광고 오류 방지).
   · 쿠팡 파트너스 링크(link.coupang.com 83개)는 이 파일과 무관합니다.
============================================================================ */
window.DESKPICK_MONETIZE = {
  /* 전체 스위치 — false 로 두면 위 값이 있어도 아무것도 켜지 않습니다 */
  enabled: true,

  /* ── 1. Google AdSense ───────────────────────────────────────────────── */
  adsenseClient: "ca-pub-7370265463415716",  // 구글 애드센스 게시자 ID (2026-12-14 가입)
  adsenseSlots: {                    // 선택: 슬롯별 광고단위 ID (비우면 자동 광고)
    // "index-bottom": "1234567890",
    // "calc-rect":    "1234567890",
    // "calc-bottom":  "1234567890",
    // "builder-rect": "1234567890",
    // "builder-bottom":"1234567890",
    // "guide-1":      "1234567890",
    // "guide-2":      "1234567890",
    // "guide-3":      "1234567890",
    // "*":            "1234567890"   // 모든 슬롯 공통값(개별 지정이 우선)
  },

  /* ── 2. 카카오 애드핏 ────────────────────────────────────────────────── */
  adfitUnitId: "",                   // 예: "DAN-abc123xyz"
  adfitWidth: 320,                   // 광고단위 등록 시 고른 가로(px)
  adfitHeight: 100,                  // 광고단위 등록 시 고른 세로(px)

  /* 둘 다 설정했을 때 우선할 광고망 */
  adPreference: "adsense",

  /* ── 3. 아마존 어소시에이츠 ──────────────────────────────────────────── */
  amazonTag: "deskpickkr-20",        // 아마존 어소시에이츠 어소시에이트 ID
  amazonDomain: "www.amazon.com",    // 미국: www.amazon.com / 일본: www.amazon.co.jp
  amazonQuery: "desk setup accessories",  // 기본 검색어(페이지에 전용 버튼이 있으면 그 검색어 사용)

  /* ── 4. 테무 어필리에이트 ────────────────────────────────────────────── */
  temuInviteUrl: "https://temu.to/k/g5ggi791uev",  // 신규 앱·재설치 30% 할인 링크
  temuCode: "rfb093853",             // 제휴 코드 (앱에서 코드 검색·입력용)

  /* ── 5. 협찬·광고 문의 (항상 노출) ───────────────────────────────────── */
  contactEmail: "steve070304@gmail.com",
  contactLabel: "광고·제휴·협찬 문의"
};

/* ============================================================================
   이 아래는 동작 코드입니다. 특별한 이유가 없으면 수정하지 마세요.
============================================================================ */
(function (cfg) {
  "use strict";
  if (!cfg || cfg.enabled === false) return;

  var ADSENSE_RE = /^ca-pub-\d{6,}$/;
  var ADFIT_RE = /^DAN-[A-Za-z0-9_-]+$/;
  var TAG_RE = /^[A-Za-z0-9._-]{2,40}$/;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  var s = (typeof cfg.adsenseClient === "string" ? cfg.adsenseClient : "").trim();
  var adsenseClient = ADSENSE_RE.test(s) ? s : "";
  var a = (typeof cfg.adfitUnitId === "string" ? cfg.adfitUnitId : "").trim();
  var adfitUnit = ADFIT_RE.test(a) ? a : "";
  var t = (typeof cfg.amazonTag === "string" ? cfg.amazonTag : "").trim();
  var amazonTag = TAG_RE.test(t) ? t : "";
  var temu = (typeof cfg.temuInviteUrl === "string" ? cfg.temuInviteUrl : "").trim();
  if (!/^https:\/\//i.test(temu)) temu = "";
  var temuCode = (typeof cfg.temuCode === "string" ? cfg.temuCode : "").trim();
  if (!/^[A-Za-z0-9]{4,20}$/.test(temuCode)) temuCode = "";
  var email = EMAIL_RE.test(String(cfg.contactEmail || "")) ? cfg.contactEmail : "steve070304@gmail.com";
  var slots = cfg.adsenseSlots && typeof cfg.adsenseSlots === "object" ? cfg.adsenseSlots : {};

  var useAdsense = !!adsenseClient && (cfg.adPreference !== "adfit" || !adfitUnit);
  var useAdfit = !useAdsense && !!adfitUnit;

  cfg.state = {
    adsense: useAdsense ? adsenseClient : false,
    adfit: useAdfit ? adfitUnit : false,
    amazon: amazonTag || false,
    temu: temu || false,
    temuCode: temuCode || false,
    contact: email
  };

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, { once: true });
    } else {
      fn();
    }
  }

  function loadOnce(id, src, attrs) {
    if (document.getElementById(id)) return;
    if (!/^https:/i.test(src)) src = "https:" + src;
    var el = document.createElement("script");
    el.id = id;
    el.async = true;
    el.src = src;
    if (attrs) for (var k in attrs) if (attrs.hasOwnProperty(k)) el.setAttribute(k, attrs[k]);
    document.head.appendChild(el);
  }

  function style() {
    if (document.getElementById("dp-monetize-css")) return;
    var css = [
      ".ad-slot.dp-ad-on{border:0;padding:0;min-height:0;background:none;box-shadow:none;display:block}",
      ".ad-slot.dp-ad-on>span{display:none}",
      ".ad-slot .adsbygoogle{width:100%}",
      ".dp-partner{margin:22px 0 6px;padding:14px 16px;border:1px solid var(--line,#dfdcd3);border-radius:16px;",
      "background:var(--surface,#fff);box-shadow:var(--shadow,0 8px 24px rgba(22,22,21,.06));",
      "font-size:12px;line-height:1.65;color:var(--muted,#68665f)}",
      ".dp-partner[hidden]{display:none!important}",
      ".dp-partner b{color:var(--text,#161615);font-size:13px}",
      ".dp-partner .dp-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}",
      ".dp-partner .dp-links a{display:inline-flex;align-items:center;gap:6px;font-weight:700;font-size:12px;",
      "text-decoration:none;color:#fff;background:var(--accent,#2563eb);padding:8px 11px;border-radius:10px;white-space:nowrap}",
      ".dp-partner .dp-links a.dp-ghost{background:transparent;color:var(--accent,#2563eb);border:1px solid var(--line,#dfdcd3)}",
      ".dp-partner .dp-links a:hover{opacity:.9}",
      ".dp-contact{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;margin-top:8px;font-size:12px;line-height:1.6}",
      ".dp-contact a{color:var(--accent,#2563eb);font-weight:700;text-decoration:none}",
      ".dp-contact .dp-tag{font-family:var(--mono,ui-monospace,monospace);font-size:9.5px;letter-spacing:.14em;",
      "font-weight:700;color:var(--amber,#b45309);background:var(--amber-soft,rgba(217,119,6,.13));",
      "padding:3px 7px;border-radius:999px}",
      ".dp-partner .dp-temu-code{margin-top:8px;font-size:12px;color:var(--muted,#68665f)}",
      ".dp-partner .dp-temu-code code{font-family:var(--mono,ui-monospace,monospace);font-size:12px;",
      "font-weight:700;color:var(--text,#161615);background:var(--surface-2,#f4f2ec);",
      "border:1px solid var(--line,#dfdcd3);border-radius:6px;padding:2px 6px}"
    ].join("");
    var st = document.createElement("style");
    st.id = "dp-monetize-css";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function slotUnitId(name) {
    if (!name) return "";
    if (slots[name]) return String(slots[name]);
    if (slots["*"]) return String(slots["*"]);
    return "";
  }

  function mountAdsense(host, name) {
    var unit = slotUnitId(name);
    host.innerHTML = "";
    if (!unit) {
      /* 광고단위 ID가 없으면 애드센스 자동 광고가 페이지를 채우므로 빈 박스를 남기지 않는다 */
      host.style.display = "none";
      host.setAttribute("data-ad-state", "auto");
      return;
    }
    host.classList.add("dp-ad-on");
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.style.width = "100%";
    ins.setAttribute("data-ad-client", adsenseClient);
    ins.setAttribute("data-ad-slot", unit);
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    host.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  function mountAdfit(host) {
    host.innerHTML = "";
    host.classList.add("dp-ad-on");
    var ins = document.createElement("ins");
    ins.className = "kakao_ad_area";
    ins.style.display = "none";
    ins.setAttribute("data-ad-unit", adfitUnit);
    ins.setAttribute("data-ad-width", String(cfg.adfitWidth || 320));
    ins.setAttribute("data-ad-height", String(cfg.adfitHeight || 100));
    host.appendChild(ins);
  }

  function amazonHref(query) {
    var q = (query || cfg.amazonQuery || "").toString().trim() || "desk accessories";
    return "https://" + (cfg.amazonDomain || "www.amazon.com") +
      "/s?k=" + encodeURIComponent(q) + "&tag=" + encodeURIComponent(amazonTag);
  }

  function partnerBlock() {
    if (!amazonTag && !temu) return;
    var host = document.querySelector("[data-partner-block]");
    if (!host) return;
    /* 페이지에 정적으로 심어 둔 제휴 링크(미니앱에서는 그것만 동작)가 있으면 중복 삽입하지 않는다 */
    var staticTemu = document.querySelector('a[data-partner="temu"]');
    var staticAmazon = document.querySelector('a[data-partner="amazon"]');
    var parts = [];
    parts.push('<b>제휴·광고 안내</b><br />');
    parts.push("이 페이지의 일부 링크는 제휴 프로그램을 통해 수수료를 받을 수 있으며, 상품 가격과 조건은 판매처 기준입니다.");
    var links = [];
    if (amazonTag && !staticAmazon) {
      links.push('<a data-partner="amazon" href="' + escapeAttr(amazonHref()) +
        '" target="_blank" rel="sponsored nofollow noopener">아마존에서 최저가 더 보기</a>');
    }
    if (temu && !staticTemu) {
      links.push('<a data-partner="temu" href="' + escapeAttr(temu) +
        '" target="_blank" rel="sponsored nofollow noopener">테무 할인 링크 보기</a>');
    }
    links.push('<a class="dp-ghost" href="mailto:' + escapeAttr(email) +
      '?subject=' + encodeURIComponent("DESKPICK 광고·제휴·협찬 문의") + '">' +
      escapeHtml(cfg.contactLabel || "광고·제휴·협찬 문의") + "</a>");
    parts.push('<div class="dp-links">' + links.join("") + "</div>");
    if (temuCode && !staticTemu) {
      parts.push('<div class="dp-temu-code">테무 제휴 코드 <code>' + escapeHtml(temuCode) +
        "</code> — Temu 앱에서 이 코드를 입력하거나 위 링크를 눌러 30% 할인을 받으세요." + "</div>");
    }
    host.innerHTML = parts.join("");
    host.hidden = false;

    /* 페이지에 상품별 아마존 검색 버튼이 있으면 그 검색어로 링크를 채운다 */
    Array.prototype.forEach.call(document.querySelectorAll("a[data-amazon-search]"), function (el) {
      el.href = amazonHref(el.getAttribute("data-amazon-search"));
      el.setAttribute("rel", "sponsored nofollow noopener");
      el.target = "_blank";
    });
    /* 기존 아마존 링크에 추적 ID만 덧붙인다 */
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="amazon."]'), function (el) {
      try {
        var u = new URL(el.href, location.href);
        if (!/^https?:$/.test(u.protocol)) return;
        if (!/amazon\./.test(u.hostname)) return;
        if (!u.searchParams.get("tag")) u.searchParams.set("tag", amazonTag);
        el.href = u.toString();
        el.setAttribute("rel", "sponsored nofollow noopener");
      } catch (e) {}
    });
  }

  function ensureContact() {
    /* 푸터에 정적 안내가 없는 페이지를 위한 안전망 */
    if (document.querySelector(".dp-contact, a[href^='mailto:" + email + "']")) return;
    var foot = document.querySelector("footer.sitefoot, footer");
    if (!foot) return;
    var p = document.createElement("p");
    p.className = "dp-contact";
    p.innerHTML = '<span class="dp-tag">PARTNERS</span><span>' + escapeHtml(cfg.contactLabel || "광고·제휴·협찬 문의") +
      '</span><a href="mailto:' + escapeAttr(email) + '?subject=' +
      encodeURIComponent("DESKPICK 광고·제휴·협찬 문의") + '">' + escapeHtml(email) + "</a>";
    foot.appendChild(p);
  }

  function escapeHtml(v) {
    return String(v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function escapeAttr(v) { return escapeHtml(v); }

  ready(function () {
    style();
    var hosts = document.querySelectorAll("[data-ad-slot]");
    if (useAdsense || useAdfit) {
      if (useAdsense) {
        loadOnce("dp-adsense",
          "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" +
          encodeURIComponent(adsenseClient), { crossorigin: "anonymous" });
      } else {
        loadOnce("dp-adfit", "https://t1.daumcdn.net/kas/static/ba.min.js");
      }
      Array.prototype.forEach.call(hosts, function (host) {
        var name = host.getAttribute("data-ad-slot") || "";
        if (useAdsense) mountAdsense(host, name); else mountAdfit(host);
      });
    }
    partnerBlock();
    ensureContact();
  });
})(window.DESKPICK_MONETIZE);
