const Ie = {
  bag: '<path d="M5.5 8.5h13l-1 11.2a1.5 1.5 0 0 1-1.5 1.3H8a1.5 1.5 0 0 1-1.5-1.3l-1-11.2Z"/><path d="M9 8.5V7a3 3 0 0 1 6 0v1.5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m15.5 15.5 4 4"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
  close: '<path d="m6.5 6.5 11 11M17.5 6.5l-11 11"/>',
  plus: '<path d="M12 6v12M6 12h12"/>',
  minus: '<path d="M6 12h12"/>',
  arrow: '<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>',
  arrowL: '<path d="M19 12H5M10.5 6.5 5 12l5.5 5.5"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  truck: '<path d="M3.5 6.5h10v10h-10z"/><path d="M13.5 10h3.8l3.2 3.4v3.1h-7"/><circle cx="7.5" cy="17.5" r="1.6"/><circle cx="17" cy="17.5" r="1.6"/>',
  refresh: '<path d="M19 8.5A7.5 7.5 0 0 0 5.6 7"/><path d="M5 4v3.5h3.5"/><path d="M5 15.5A7.5 7.5 0 0 0 18.4 17"/><path d="M19 20v-3.5h-3.5"/>',
  gift: '<path d="M4.5 10h15v10h-15z"/><path d="M3.5 7h17v3h-17zM12 7v13"/><path d="M12 7c-1.5-3-5-3.2-5-1.2S10 7 12 7Zm0 0c1.5-3 5-3.2 5-1.2S14 7 12 7Z"/>',
  bottle: '<path d="M9.5 3h5v3l1.5 2v11.5a1.5 1.5 0 0 1-1.5 1.5h-5A1.5 1.5 0 0 1 8 19.5V8l1.5-2V3Z"/><path d="M8 11.5h8"/>',
  check: '<path d="m5.5 12.5 4 4 9-9"/>',
  return: '<path d="M8.5 7.5 5 11l3.5 3.5"/><path d="M5 11h9.5a4.5 4.5 0 0 1 0 9H11"/>',
  sun: '<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M18.5 14.5A7 7 0 0 1 9.5 5.5a7 7 0 1 0 9 9Z"/>',
  star: '<path d="m12 4 2.3 4.9 5.2.6-3.9 3.6 1.1 5.2L12 15.6l-4.7 2.7 1.1-5.2-3.9-3.6 5.2-.6L12 4Z"/>',
  shield: '<path d="M12 3.5 5.5 6v5.5c0 4.2 2.7 7.4 6.5 9 3.8-1.6 6.5-4.8 6.5-9V6L12 3.5Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  play: '<path d="M8 5.5v13l10-6.5-10-6.5Z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  rotate: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.8h3.8"/>'
}, ne = (e, t = "") => `<svg class="ic ${t}" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${Ie[e]}</svg>`;
function x(e) {
  return String(e).replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]);
}
const de = () => matchMedia("(prefers-reduced-motion: reduce)").matches, A = (e, t = document) => t.querySelector(e), Z = (e, t = document) => [...t.querySelectorAll(e)], j = (e) => `$${e.toFixed(2).replace(/\.00$/, "")}`;
function Fe() {
  const e = A(".announce");
  if (!e) return;
  const t = Z(".announce__item", e);
  if (t.length < 2 || de()) {
    e.classList.add("is-static");
    return;
  }
  let a = 0, n = !1, s;
  const i = A(".announce__pause", e);
  return s = setInterval(() => {
    n || document.hidden || (t[a].classList.remove("is-on"), a = (a + 1) % t.length, t[a].classList.add("is-on"));
  }, 5e3), e.addEventListener("mouseenter", () => n = !0), e.addEventListener("mouseleave", () => n = i?.getAttribute("aria-pressed") === "true"), e.addEventListener("focusin", () => n = !0), i?.addEventListener("click", () => {
    const d = i.getAttribute("aria-pressed") !== "true";
    i.setAttribute("aria-pressed", d), n = d, i.innerHTML = ne(d ? "play" : "pause"), i.setAttribute("aria-label", d ? "Play announcements" : "Pause announcements");
  }), () => clearInterval(s);
}
const Q = /* @__PURE__ */ new Set();
let ge = null, fe = 0, te = null;
const Re = (e, t, a, n) => {
  const s = Math.abs(n) >= Math.abs(a);
  for (let i = e; i && i !== t.parentElement; i = i.parentElement) {
    if (!(i instanceof Element)) continue;
    const c = getComputedStyle(i);
    if (s) {
      if (/(auto|scroll)/.test(c.overflowY) && i.scrollHeight > i.clientHeight + 1 && (n > 0 ? i.scrollTop > 0 : i.scrollTop + i.clientHeight < i.scrollHeight - 1)) return !0;
    } else if (/(auto|scroll)/.test(c.overflowX) && i.scrollWidth > i.clientWidth + 1 && (a > 0 ? i.scrollLeft > 0 : i.scrollLeft + i.clientWidth < i.scrollWidth - 1)) return !0;
  }
  return !1;
}, Ce = (e) => {
  const t = e.touches[0];
  te = t ? [t.clientX, t.clientY] : null;
}, Me = (e) => {
  if (e.touches.length > 1 || !te) return;
  const t = e.touches[0], a = t.clientX - te[0], n = t.clientY - te[1];
  te = [t.clientX, t.clientY];
  const s = [...Q].find((i) => i.contains(e.target));
  s && Re(e.target, s, a, n) || e.cancelable && e.preventDefault();
};
function ye(e) {
  if (!e || Q.has(e) || (Q.add(e), Q.size > 1)) return;
  const t = document.documentElement;
  fe = scrollY, t.style.setProperty("--lock-gap", `${Math.max(0, innerWidth - t.clientWidth)}px`), t.classList.add("is-locked"), ge?.stop(), addEventListener("touchstart", Ce, { passive: !0 }), addEventListener("touchmove", Me, { passive: !1 });
}
function ve(e) {
  !Q.delete(e) || Q.size || (document.documentElement.classList.remove("is-locked"), removeEventListener("touchstart", Ce), removeEventListener("touchmove", Me), te = null, Math.abs(scrollY - fe) > 1 && scrollTo(0, fe), ge?.start());
}
function Oe(e = document) {
  const t = (n) => {
    let s = n.open;
    try {
      s = n.matches(":modal");
    } catch {
    }
    s ? ye(n) : ve(n);
  }, a = new MutationObserver((n) => n.forEach((s) => t(s.target)));
  Z("dialog", e).forEach((n) => {
    n.setAttribute("data-lenis-prevent", ""), a.observe(n, { attributes: !0, attributeFilter: ["open"] }), n.open && t(n);
  });
}
function He() {
  const e = A(".site-header"), t = A(".menu-btn"), a = A("#site-nav"), n = matchMedia("(max-width: 899px)"), s = () => t?.getAttribute("aria-expanded") === "true", i = (c) => {
    !t || !a || (t.setAttribute("aria-expanded", c), c && a.style.setProperty("--nav-top", `${Math.max(0, Math.round(e?.getBoundingClientRect().bottom ?? 0))}px`), a.classList.toggle("is-open", c), a.toggleAttribute("data-lenis-prevent", c), document.body.classList.toggle("menu-open", c), c ? ye(a) : ve(a), c && a.querySelectorAll("img[data-src]").forEach((d) => {
      d.src = d.dataset.src, d.removeAttribute("data-src");
    }));
  };
  t?.addEventListener("click", () => i(!s())), a?.addEventListener("click", (c) => {
    c.target.closest("a") && s() && i(!1);
  }), document.addEventListener("keydown", (c) => {
    c.key === "Escape" && s() && (i(!1), t.focus());
  }), n.addEventListener?.("change", () => {
    !n.matches && s() && i(!1);
  }), addEventListener("scroll", () => {
    const c = scrollY;
    e?.classList.toggle("is-scrolled", c > 8);
  }, { passive: !0 });
}
async function ze() {
  if (de() || matchMedia("(pointer: coarse)").matches) return null;
  const { default: e } = await import("./dew-lenis.js"), t = new e({ lerp: 0.1, smoothWheel: !0 });
  ge = t, Q.size && t.stop();
  const a = (n) => {
    t.raf(n), requestAnimationFrame(a);
  };
  return requestAnimationFrame(a), Z('a[href^="#"]').forEach((n) => n.addEventListener("click", (s) => {
    const i = n.getAttribute("href");
    i.length > 1 && A(i) && (s.preventDefault(), t.scrollTo(i, { offset: -72 }), A(i).setAttribute("tabindex", "-1"), A(i).focus({ preventScroll: !0 }));
  })), t;
}
function Be(e, t = {}) {
  const a = A("#cart-drawer"), n = t.freeShipping ?? 60, s = t.thumb || (() => ""), i = t.estimate || (() => null), c = Z("[data-cart-count]");
  let d = null;
  const u = () => {
    a.open || (d = document.activeElement, a.showModal(), ye(a));
  }, p = () => {
    a.classList.add("is-closing"), setTimeout(() => {
      a.close(), a.classList.remove("is-closing"), ve(a), d && d.isConnected && d !== document.body && d.focus({ preventScroll: !0 }), d = null;
    }, de() ? 0 : 220);
  };
  Z("[data-open-cart]").forEach((g) => g.addEventListener("click", (M) => {
    M.preventDefault(), u();
  })), a.addEventListener("click", (g) => {
    (g.target === a || g.target.closest("[data-close-cart]")) && p();
  }), a.addEventListener("cancel", (g) => {
    g.preventDefault(), p();
  });
  const $ = A(".drawer__body", a), l = A(".drawer__foot", a), h = A(".drawer__live", a);
  let S = null;
  function v(g) {
    S = g, t.onRender?.(g), c.forEach((f) => {
      f.textContent = g.count, f.hidden = g.count === 0;
    }), Z("[data-cart-label]").forEach((f) => f.setAttribute("aria-label", `Cart, ${g.count} item${g.count === 1 ? "" : "s"}`));
    const M = A(".tiers", a);
    if (M && t.progress) M.innerHTML = t.progress(g);
    else if (A(".ship-bar", a)) {
      const f = Math.max(0, n - g.subtotal), H = Math.min(100, g.subtotal / n * 100);
      A(".ship-bar__msg", a).innerHTML = g.count === 0 ? `Free shipping on orders over ${j(n)}` : f > 0 ? `You're <strong>${j(f)}</strong> from free shipping` : "<strong>Free shipping unlocked.</strong> Nice.", A(".ship-bar__fill", a).style.transform = `scaleX(${H / 100})`, A(".ship-bar", a).setAttribute("aria-valuenow", Math.round(H));
    }
    if (!g.items.length) {
      $.innerHTML = `<div class="drawer__empty">
        <svg viewBox="0 0 120 140" width="96" aria-hidden="true" fill="none" stroke="#3B2A24" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="50" y="8" width="20" height="40" rx="10"/><rect x="44" y="44" width="32" height="18" rx="3"/><path d="M48 62v8c0 4-22 8-22 22v38a6 6 0 0 0 6 6h56a6 6 0 0 0 6-6V92c0-14-22-18-22-22v-8"/><path d="M60 96c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11Z" stroke="#6E1F2B"/></svg>
        <p class="h4">Your bag is empty.</p><p class="muted">Skin that's had enough usually starts with the serum.</p>
        <a class="btn btn--primary" href="${t.shopUrl || "shop.html"}">Shop all six</a><a class="link" href="${t.quizUrl || "quiz.html"}">Or take the 2-minute skin quiz</a></div>`, l.hidden = !0;
      return;
    }
    l.hidden = !1, $.innerHTML = `<ul class="lines" role="list">${g.items.map((f) => f.gift ? `
      <li class="line line--gift" data-key="${x(f.key)}">
        <span class="line__img" aria-hidden="true">${s(f)}</span>
        <div class="line__info"><span class="line__title">${x(f.title)}</span><p class="line__meta">Gift with your order</p></div>
        <div class="line__price">${f.compareUnit ? `<s>${j(f.compareUnit)}</s>` : ""}<span>${f.unit === 0 ? "Free" : j(f.line)}</span>
          <button type="button" class="link link--small" data-remove aria-label="Remove the free ${x(f.title)}">No thanks</button></div>
      </li>` : `
      <li class="line" data-key="${x(f.key)}">
        <a class="line__img" href="${f.url}" tabindex="-1" aria-hidden="true">${s(f)}</a>
        <div class="line__info">
          <a class="line__title" href="${f.url}">${x(f.title)}</a>
          ${f.includes ? `<p class="line__incl">${x(f.includes)}</p>` : ""}
          <p class="line__meta">${[f.variantTitle, f.plan ? typeof f.plan == "number" ? `Every ${f.plan} weeks, save 10%` : x(f.plan) : ""].filter(Boolean).join(" · ") || "&nbsp;"}</p>
          <div class="stepper" role="group" aria-label="Quantity for ${x(f.title)}">
            <button type="button" class="stepper__btn" data-q="-1" aria-label="Remove one ${x(f.title)}">${ne("minus")}</button>
            <output class="stepper__val" aria-live="polite">${f.qty}</output>
            <button type="button" class="stepper__btn" data-q="1" aria-label="Add one more ${x(f.title)}">${ne("plus")}</button>
          </div>
        </div>
        <div class="line__price">${f.compareUnit ? `<s>${j(f.compareUnit * f.qty)}</s>` : ""}<span>${j(f.line)}</span>
          <button type="button" class="link link--small" data-remove>Remove</button></div>
      </li>`).join("")}</ul>${t.extras ? t.extras(g) : t.upsell ? t.upsell(g) : ""}`;
    const z = A(".drawer__totals", a);
    z && t.totals ? z.innerHTML = t.totals(g) : A(".drawer__subtotal", a).textContent = j(g.subtotal);
    const y = i();
    A(".drawer__eta", a).innerHTML = y ? `${ne("truck")}<span>Arrives by <strong>${y.arrive}</strong>${y.minsLeft != null ? ` if you order in ${y.left}` : ""}</span>` : "";
    const _ = A("#gift", a), q = A("#gift-note", a);
    _.checked = g.gift, q.value = g.note, A(".gift__note", a).hidden = !g.gift;
  }
  $.addEventListener("click", async (g) => {
    const M = g.target.closest("[data-upsell]");
    if (M) {
      M.disabled = !0, await e.add([{ handle: M.dataset.upsell, variantId: M.dataset.variant ? +M.dataset.variant : void 0 }], { label: M.dataset.label });
      return;
    }
    const z = g.target.closest(".line");
    if (!z) return;
    const y = z.dataset.key, _ = S?.items.find((W) => String(W.key) === y), q = g.target.closest("[data-q]"), f = +(A(".stepper__val", z)?.textContent || 0), H = g.target.closest("[data-remove]") || q && f + +q.dataset.q <= 0;
    H && _ && t.onRemove?.(_), q && !H && (await e.setQty(y, Math.max(0, f + +q.dataset.q)), h.textContent = `Quantity updated to ${Math.max(0, f + +q.dataset.q)}`), H && (await e.setQty(y, 0), A(".downsell", a) || (h.textContent = "Item removed from bag"), (A(".downsell button", a) || A(".line .stepper__btn", a) || A("[data-close-cart]", a))?.focus());
  });
  const L = A("#gift", a), O = A("#gift-note", a);
  return L?.addEventListener("change", () => {
    A(".gift__note", a).hidden = !L.checked, e.setGift(L.checked, O.value);
  }), O?.addEventListener("change", () => e.setGift(L.checked, O.value)), document.addEventListener("cart:change", (g) => {
    const M = g.detail;
    if (M.added && !M.silent && t.onAdded?.(M)) {
      v(M.cart), t.onChange?.(M);
      return;
    }
    v(M.cart), M.added && !M.silent && (u(), h.textContent = `${M.label || "Item"} added to bag. Subtotal ${j(M.cart.subtotal)}.`), t.onChange?.(M);
  }), e.get().then(v), { open: u, close: p, render: (g) => v(g || S) };
}
function Ue(e = document) {
  Z("details.acc", e).forEach((t) => {
    A("summary", t).addEventListener("click", (n) => {
      if (de()) return;
      n.preventDefault();
      const s = A(".acc__body", t);
      if (t.open) {
        const i = s.offsetHeight;
        s.animate([{ height: `${i}px`, opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 220, easing: "cubic-bezier(.2,.7,.2,1)" }).onfinish = () => t.open = !1;
      } else {
        t.open = !0;
        const i = s.offsetHeight;
        s.animate([{ height: "0px", opacity: 0 }, { height: `${i}px`, opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.7,.2,1)" });
      }
    });
  });
}
const Ne = /* @__PURE__ */ JSON.parse('{"shop":{"name":"Dew Theory","freeShippingThreshold":{"amount":"60.00","currencyCode":"USD"},"offers":{"giftHandle":"overnight-mask-mini","giftAt":90,"discountAt":150,"discountPct":15,"firstOrder":{"code":"DEW10","pct":10,"holdMinutes":15},"gapHandles":["ceramide-serum-travel","seven-day-kit","oat-milk-cleanser","spf-40-fluid","overnight-mask"],"trialHandle":"seven-day-kit","cutoff":{"hour":14,"tz":"America/New_York","transitDays":3,"holidays":["2026-11-26","2026-12-25","2027-01-01","2027-01-18","2027-02-15","2027-05-31","2027-07-05","2027-09-06","2027-11-25","2027-12-24"]},"lowStock":30}},"products":{"edges":[{"node":{"id":"gid://shopify/Product/7001","handle":"oat-milk-cleanser","title":"Oat Milk Cleanser","productType":"Cleanser","vendor":"Dew Theory","tags":["step:1","AM","PM","concern:breakouts","concern:redness","fragrance-free"],"tagline":"A low-foam gel-cream that lifts sunscreen and leaves the barrier where it was.","descriptionHtml":"<p>Most cleansers get skin clean by stripping it. This one stops at clean. A pH 5.5 gel-cream with 2% colloidal oat and glycerin that rinses off without the squeak, so the next two steps have something to work with.</p><p>Massage onto dry or damp skin for 30 seconds, rinse with lukewarm water. Takes off mineral SPF in one pass; for heavy makeup, go twice.</p>","metafields":{"step":1,"stepName":"Cleanse","shape":"tube","tint":"#B9C3AE","tintName":"Sage","size":"150 ml / 5 fl oz","keyIngredients":["2% colloidal oat","Glycerin","pH 5.5"],"concerns":["breakouts","redness"],"when":["AM","PM"],"howToUse":"Massage a coin-sized amount onto dry or damp skin for 30 seconds. Rinse with lukewarm water and pat dry. Follow with Ceramide Serum.","inci":"Aqua (Water), Glycerin, Coco-Glucoside, Avena Sativa (Oat) Kernel Flour, Caprylic/Capric Triglyceride, Sodium Lauroyl Glutamate, Betaine, Panthenol, Allantoin, Xanthan Gum, Citric Acid, Sodium Benzoate, Potassium Sorbate.","clinical":"After 2 weeks, 91% said their skin did not feel tight after rinsing (in-use study, 42 participants).","rating":4.8,"reviewCount":812,"downsell":"seven-day-kit","postAdd":["ceramide-serum","spf-40-fluid"],"bundle":"the-routine","complements":["ceramide-serum","barrier-cream","spf-40-fluid"]},"priceRange":{"minVariantPrice":{"amount":"28.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70011","sku":"DT-CLN-150","title":"150 ml","price":{"amount":"28.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":340}}]}}},{"node":{"id":"gid://shopify/Product/7002","handle":"ceramide-serum","title":"Ceramide Serum","productType":"Serum","vendor":"Dew Theory","tags":["step:2","AM","PM","concern:redness","concern:tightness","concern:breakouts","concern:dullness","fragrance-free","hero","bestseller"],"tagline":"Three ceramides in the ratio skin makes them, plus 4% niacinamide to calm what’s already red.","descriptionHtml":"<p>The barrier is bricks and mortar: skin cells, and the lipids between them. When the mortar runs low, water gets out and irritants get in. That is the tight, hot, stings-when-you-apply-anything feeling.</p><p>This serum puts the mortar back. Ceramides NP, AP and EOP with cholesterol and fatty acids in a 3:1:1 ratio, the same proportion your skin uses, carried in a watery gel that disappears in about a minute. 4% niacinamide calms visible redness and nudges skin to make more of its own ceramides.</p>","metafields":{"step":2,"stepName":"Repair","shape":"dropper","tint":"#B7C6CF","tintName":"Mist","size":"30 ml / 1 fl oz","keyIngredients":["3% ceramide complex","4% niacinamide","Cholesterol"],"concerns":["redness","tightness","breakouts","dullness"],"when":["AM","PM"],"howToUse":"After cleansing, press 4 to 5 drops into damp skin. AM and PM. Follow with Barrier Cream at night or SPF 40 Fluid in the morning.","inci":"Aqua (Water), Glycerin, Niacinamide, Propanediol, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Linoleic Acid, Sodium Lauroyl Lactylate, Carbomer, Panthenol, Hydroxyacetophenone, Xanthan Gum, Caprylyl Glycol, Sodium Hydroxide.","clinical":"After 28 days, water loss through the skin fell 31% and 88% saw less visible redness (independent in-use study, 42 participants, measured by Tewameter).","rating":4.9,"reviewCount":1406,"downsell":"ceramide-serum-travel","postAdd":["oat-milk-cleanser","barrier-cream","spf-40-fluid"],"bundle":"repair-duo","complements":["oat-milk-cleanser","barrier-cream","spf-40-fluid"]},"priceRange":{"minVariantPrice":{"amount":"46.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70021","sku":"DT-SER-30","title":"30 ml","price":{"amount":"46.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":212}},{"node":{"id":"gid://shopify/ProductVariant/70022","sku":"DT-SER-50","title":"50 ml","price":{"amount":"68.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":96}},{"node":{"id":"gid://shopify/ProductVariant/70023","sku":"DT-SER-30X2","title":"2 × 30 ml","price":{"amount":"82.00","currencyCode":"USD"},"compareAtPrice":{"amount":"92.00","currencyCode":"USD"},"availableForSale":true,"quantityAvailable":60}}]}}},{"node":{"id":"gid://shopify/Product/7003","handle":"barrier-cream","title":"Barrier Cream","productType":"Moisturiser","vendor":"Dew Theory","tags":["step:3","PM","concern:tightness","concern:redness","fragrance-free"],"tagline":"A cushiony cream with 8% squalane and 5% panthenol. Seals the serum in, no film.","descriptionHtml":"<p>The last step at night. Squalane matches the oil your skin already makes, so it sinks in instead of sitting on top. Panthenol pulls water in and holds it there until morning. Shea butter does the cushioning.</p><p>It is rich enough for skin that flakes around the nose in January and light enough that combination skin keeps using it in July.</p>","metafields":{"step":3,"stepName":"Seal","shape":"jar","tint":"#D9C7AE","tintName":"Sand","size":"50 ml / 1.7 fl oz","keyIngredients":["8% squalane","5% panthenol","Shea butter"],"concerns":["tightness","redness"],"when":["PM"],"howToUse":"Warm a pea-sized amount between fingertips and press over face and neck as the last step at night. Fine to use in the morning under SPF if your skin runs dry.","inci":"Aqua (Water), Squalane, Glycerin, Butyrospermum Parkii (Shea) Butter, Panthenol, Cetearyl Alcohol, Caprylic/Capric Triglyceride, Glyceryl Stearate, Ceramide NP, Cholesterol, Sodium Hyaluronate, Tocopherol, Xanthan Gum, Hydroxyacetophenone, Caprylyl Glycol.","clinical":"Skin hydration up 46% at 8 hours after one application (corneometer, 24 participants).","rating":4.8,"reviewCount":921,"downsell":"seven-day-kit","postAdd":["ceramide-serum","oat-milk-cleanser"],"bundle":"repair-duo","complements":["ceramide-serum","overnight-mask","oat-milk-cleanser"]},"priceRange":{"minVariantPrice":{"amount":"38.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70031","sku":"DT-CRM-50","title":"50 ml","price":{"amount":"38.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":280}},{"node":{"id":"gid://shopify/ProductVariant/70032","sku":"DT-CRM-100R","title":"100 ml refill pouch","price":{"amount":"64.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":74}}]}}},{"node":{"id":"gid://shopify/Product/7004","handle":"spf-40-fluid","title":"SPF 40 Fluid","productType":"Sunscreen","vendor":"Dew Theory","tags":["step:3","AM","concern:breakouts","concern:dullness","fragrance-free","back-in-stock"],"tagline":"18% zinc oxide in a fluid that dries down sheer. The morning version of step three.","descriptionHtml":"<p>Mineral sunscreen used to mean a white cast and a face that looked like it had been dusted with flour. This one is a fluid, tinted the palest apricot so it disappears on most skin tones, with zinc oxide coated so it does not drag.</p><p>Zinc is also the gentlest UV filter for skin that reacts to everything. Two finger-lengths for face and neck, every morning, after the serum.</p>","metafields":{"step":3,"stepName":"Protect","shape":"fluid","tint":"#E8BE9C","tintName":"Apricot","size":"50 ml / 1.7 fl oz","keyIngredients":["18% zinc oxide","Squalane","Broad spectrum SPF 40"],"concerns":["breakouts","dullness"],"when":["AM"],"howToUse":"Shake. Apply two finger-lengths to face and neck as the last morning step. Reapply every 2 hours outdoors and after swimming or sweating.","inci":"Active: Zinc Oxide 18%. Inactive: Aqua (Water), Caprylic/Capric Triglyceride, Squalane, Coco-Caprylate, Polyglyceryl-4 Isostearate, Glycerin, Polyhydroxystearic Acid, Silica, Iron Oxides, Tocopherol, Sodium Chloride, Hydroxyacetophenone.","clinical":"Broad spectrum SPF 40 tested to FDA method. 9 in 10 said it left no visible white cast (in-use study, 38 participants, Fitzpatrick I to VI).","rating":4.6,"reviewCount":388,"downsell":"seven-day-kit","postAdd":["ceramide-serum","oat-milk-cleanser"],"bundle":"the-routine","complements":["oat-milk-cleanser","ceramide-serum","barrier-cream"]},"priceRange":{"minVariantPrice":{"amount":"34.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70041","sku":"DT-SPF-50","title":"50 ml","price":{"amount":"34.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":18}}]}}},{"node":{"id":"gid://shopify/Product/7005","handle":"overnight-mask","title":"Overnight Mask","productType":"Mask","vendor":"Dew Theory","tags":["PM","concern:redness","concern:tightness","concern:dullness","fragrance-free"],"tagline":"Two nights a week, in place of the cream. 5% urea and centella for skin that’s been through it.","descriptionHtml":"<p>For the nights after a long flight, a new retinoid, or a week of radiators. A thick, cooling layer with 5% urea to soften rough patches and madecassoside from centella to settle what is red.</p><p>Use it instead of Barrier Cream two or three nights a week. Sleep in it. Rinse off whatever is left in the morning.</p>","metafields":{"step":0,"stepName":"Reset","shape":"jar","tint":"#C7BACB","tintName":"Lilac","size":"75 ml / 2.5 fl oz","keyIngredients":["5% urea","Madecassoside","Squalane"],"concerns":["redness","tightness","dullness"],"when":["PM"],"howToUse":"After the serum, smooth a generous layer over face and neck in place of Barrier Cream. Leave on overnight. Two or three nights a week.","inci":"Aqua (Water), Glycerin, Squalane, Urea, Butylene Glycol, Cetearyl Alcohol, Madecassoside, Panthenol, Allantoin, Ceramide NP, Glyceryl Stearate, Carbomer, Tromethamine, Hydroxyacetophenone, Caprylyl Glycol.","clinical":"Rough texture visibly smoother for 84% after two weeks of use three nights a week (expert grading, 30 participants).","rating":4.7,"reviewCount":261,"downsell":"seven-day-kit","postAdd":["ceramide-serum","barrier-cream"],"bundle":"","complements":["ceramide-serum","barrier-cream","oat-milk-cleanser"]},"priceRange":{"minVariantPrice":{"amount":"42.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70051","sku":"DT-MSK-75","title":"75 ml","price":{"amount":"42.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":130}}]}}},{"node":{"id":"gid://shopify/Product/7006","handle":"the-routine","title":"The Routine","productType":"Bundle","vendor":"Dew Theory","tags":["bundle","AM","PM","concern:redness","concern:tightness","concern:breakouts","concern:dullness","fragrance-free"],"tagline":"Cleanser, Ceramide Serum, Barrier Cream and SPF 40 Fluid. Three steps, morning and night.","descriptionHtml":"<p>The whole theory in one box: cleanse, repair, then seal at night or protect in the morning. Four full-size bottles, about ten weeks of twice-a-day use.</p><p>$146 if you buy them one at a time. $124 together.</p>","metafields":{"step":0,"stepName":"Bundle","shape":"bundle","tint":"#E9DDD3","tintName":"Clay","size":"4 full sizes","keyIngredients":["Cleanser 150 ml","Ceramide Serum 30 ml","Barrier Cream 50 ml","SPF 40 Fluid 50 ml"],"concerns":["redness","tightness","breakouts","dullness"],"when":["AM","PM"],"includes":["oat-milk-cleanser","ceramide-serum","barrier-cream","spf-40-fluid"],"howToUse":"AM: Cleanser, Serum, SPF 40 Fluid. PM: Cleanser, Serum, Barrier Cream.","inci":"See each product.","clinical":"Water loss through the skin down 31% and visible redness down for 88% at day 28 (independent in-use study, 42 participants).","rating":4.9,"reviewCount":124,"downsell":"seven-day-kit","postAdd":["overnight-mask"],"bundle":"","complements":["overnight-mask","ceramide-serum-travel"]},"priceRange":{"minVariantPrice":{"amount":"124.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70061","sku":"DT-RTN-4","title":"Full size set","price":{"amount":"124.00","currencyCode":"USD"},"compareAtPrice":{"amount":"146.00","currencyCode":"USD"},"availableForSale":true,"quantityAvailable":64}}]}}},{"node":{"id":"gid://shopify/Product/7007","handle":"ceramide-serum-travel","title":"Ceramide Serum Travel Size","productType":"Serum","vendor":"Dew Theory","tags":["step:2","AM","PM","concern:redness","concern:tightness","travel","new","fragrance-free"],"tagline":"The same serum in 10 ml. About two weeks of AM and PM, enough to know if your skin agrees.","descriptionHtml":"<p>Exactly the formula in the 30 ml bottle: ceramides NP, AP and EOP with cholesterol and fatty acids at 3:1:1, plus 4% niacinamide. Ten millilitres is roughly two weeks of twice-a-day use.</p><p>If it works for you, the full size costs less per millilitre. If it doesn’t, you’ve spent $16 finding out.</p>","metafields":{"step":2,"stepName":"Repair","shape":"dropper","tint":"#B7C6CF","tintName":"Mist","size":"10 ml / 0.34 fl oz","keyIngredients":["3% ceramide complex","4% niacinamide","Cholesterol"],"concerns":["redness","tightness"],"when":["AM","PM"],"howToUse":"After cleansing, press 4 to 5 drops into damp skin. AM and PM.","inci":"Aqua (Water), Glycerin, Niacinamide, Propanediol, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Linoleic Acid, Sodium Lauroyl Lactylate, Carbomer, Panthenol, Hydroxyacetophenone, Xanthan Gum, Caprylyl Glycol, Sodium Hydroxide.","clinical":"After 28 days, water loss through the skin fell 31% and 88% saw less visible redness (independent in-use study, 42 participants, measured by Tewameter).","rating":null,"reviewCount":0,"downsell":"","postAdd":["oat-milk-cleanser"],"bundle":"","complements":["oat-milk-cleanser","barrier-cream"],"label":"Ceramide Serum","heightCm":7.6},"priceRange":{"minVariantPrice":{"amount":"16.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70071","sku":"DT-SER-10","title":"10 ml","price":{"amount":"16.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":140}}]}}},{"node":{"id":"gid://shopify/Product/7008","handle":"seven-day-kit","title":"7-Day Trial Kit","productType":"Kit","vendor":"Dew Theory","tags":["kit","trial","AM","PM","concern:redness","concern:tightness","concern:breakouts","concern:dullness","new","fragrance-free"],"tagline":"All four steps in minis. One week to see how your skin takes the routine.","descriptionHtml":"<p>The Routine, shrunk to a week: Oat Milk Cleanser, Ceramide Serum, Barrier Cream and SPF 40 Fluid in minis, in a recycled-paper box that fits a wash bag.</p><p>Seven days won’t rebuild a barrier (that takes about 28), but it will tell you whether anything stings. Most people know by night three.</p>","metafields":{"step":0,"stepName":"Trial","shape":"bundle","mini":true,"tint":"#E9DDD3","tintName":"Clay","size":"4 minis, 7 days","keyIngredients":["Cleanser 30 ml","Ceramide Serum 5 ml","Barrier Cream 10 ml","SPF 40 Fluid 10 ml"],"concerns":["redness","tightness","breakouts","dullness"],"when":["AM","PM"],"includes":["oat-milk-cleanser","ceramide-serum","barrier-cream","spf-40-fluid"],"howToUse":"AM: Cleanser, Serum, SPF 40 Fluid. PM: Cleanser, Serum, Barrier Cream. Seven days, twice a day.","inci":"See each product.","clinical":"Same formulas as the full sizes.","rating":null,"reviewCount":0,"downsell":"","postAdd":["ceramide-serum-travel"],"bundle":"","complements":["overnight-mask","ceramide-serum-travel"],"heightCm":10.2},"priceRange":{"minVariantPrice":{"amount":"24.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70081","sku":"DT-KIT-7","title":"Kit","price":{"amount":"24.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":75}}]}}},{"node":{"id":"gid://shopify/Product/7009","handle":"repair-duo","title":"The Repair Duo","productType":"Bundle","vendor":"Dew Theory","tags":["bundle","duo","AM","PM","concern:redness","concern:tightness","new","fragrance-free"],"tagline":"Ceramide Serum and Barrier Cream: put the lipids back, then seal them in. $10 less together.","descriptionHtml":"<p>Steps two and three, the two that do the rebuilding. The serum restores the lipids between skin cells; the cream at night keeps the water they hold from leaving.</p><p>$84 bought one at a time. $74 together.</p>","metafields":{"step":0,"stepName":"Bundle","shape":"bundle","tint":"#E9DDD3","tintName":"Clay","size":"2 full sizes","keyIngredients":["Ceramide Serum 30 ml","Barrier Cream 50 ml"],"concerns":["redness","tightness"],"when":["AM","PM"],"includes":["ceramide-serum","barrier-cream"],"howToUse":"AM and PM: serum on damp skin. PM: Barrier Cream after the serum.","inci":"See each product.","clinical":"After 28 days, water loss through the skin fell 31% and 88% saw less visible redness (independent in-use study, 42 participants, measured by Tewameter).","rating":null,"reviewCount":0,"downsell":"ceramide-serum-travel","postAdd":["oat-milk-cleanser","spf-40-fluid"],"bundle":"","complements":["oat-milk-cleanser","spf-40-fluid","overnight-mask"]},"priceRange":{"minVariantPrice":{"amount":"74.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70091","sku":"DT-DUO-2","title":"Duo","price":{"amount":"74.00","currencyCode":"USD"},"compareAtPrice":{"amount":"84.00","currencyCode":"USD"},"availableForSale":true,"quantityAvailable":90}}]}}},{"node":{"id":"gid://shopify/Product/7010","handle":"overnight-mask-mini","title":"Overnight Mask Mini","productType":"Gift","vendor":"Dew Theory","tags":["gift","PM","fragrance-free"],"tagline":"A 15 ml Overnight Mask, on us when your bag passes the gift threshold.","descriptionHtml":"<p>Five or six nights of the Overnight Mask: 5% urea, madecassoside and squalane for the rough weeks.</p><p>Not sold on its own. It’s added to your bag automatically once your order passes the gift threshold.</p>","metafields":{"step":0,"stepName":"Gift","shape":"jar","tint":"#C7BACB","tintName":"Lilac","size":"15 ml / 0.5 fl oz","keyIngredients":["5% urea","Madecassoside","Squalane"],"concerns":["redness","tightness","dullness"],"when":["PM"],"howToUse":"After the serum, smooth a generous layer over face and neck in place of Barrier Cream. Leave on overnight. Two or three nights a week.","inci":"Aqua (Water), Glycerin, Squalane, Urea, Butylene Glycol, Cetearyl Alcohol, Madecassoside, Panthenol, Allantoin, Ceramide NP, Glyceryl Stearate, Carbomer, Tromethamine, Hydroxyacetophenone, Caprylyl Glycol.","clinical":"Rough texture visibly smoother for 84% after two weeks of use three nights a week (expert grading, 30 participants).","rating":null,"reviewCount":0,"downsell":"","postAdd":[],"bundle":"","complements":[],"heightCm":4.2,"label":"Overnight Mask"},"priceRange":{"minVariantPrice":{"amount":"14.00","currencyCode":"USD"}},"variants":{"edges":[{"node":{"id":"gid://shopify/ProductVariant/70101","sku":"DT-MSK-15","title":"Mini","price":{"amount":"14.00","currencyCode":"USD"},"compareAtPrice":null,"availableForSale":true,"quantityAvailable":400}}]}}}]}}'), be = {
  data: Ne
}, _e = { hour: 14, tz: "America/New_York", transitDays: 3, holidays: [] };
let ee = { ..._e };
function xe(e = {}) {
  ee = { ..._e, ...Object.fromEntries(Object.entries(e).filter(([, t]) => t != null && t !== "")) };
}
function Ve(e, t) {
  const a = new Intl.DateTimeFormat("en-US", { timeZone: t, hour: "numeric", minute: "numeric", hour12: !1, year: "numeric", month: "numeric", day: "numeric" }), n = Object.fromEntries(a.formatToParts(e).map((s) => [s.type, s.value]));
  return { h: +n.hour % 24, m: +n.minute, y: +n.year, mo: +n.month, d: +n.day };
}
const je = (e) => `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`;
function Ge(e = /* @__PURE__ */ new Date()) {
  const { hour: t, tz: a } = ee, n = +ee.transitDays, s = new Set((Array.isArray(ee.holidays) ? ee.holidays : String(ee.holidays).split(/[\s,]+/)).filter(Boolean)), i = (v) => [0, 6].includes(v.getDay()) || s.has(je(v)), c = Ve(e, a), d = new Date(c.y, c.mo - 1, c.d, 12), u = (v) => {
    do
      v.setDate(v.getDate() + 1);
    while (i(v));
    return v;
  }, p = !i(d) && c.h < +t, $ = new Date(d);
  p || u($);
  const l = new Date($);
  for (let v = 0; v < n; v++) u(l);
  const h = p ? (+t - c.h) * 60 - c.m : null, S = (v) => v.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  return { arrive: S(l), ship: S($), minsLeft: h, shipsToday: p };
}
const We = (e) => e >= 60 ? `${Math.floor(e / 60)}h ${String(e % 60).padStart(2, "0")}m` : `${e}m`, Ee = be.data.products.edges.map(({ node: e }) => ({
  id: e.id,
  handle: e.handle,
  title: e.title,
  type: e.productType,
  tags: e.tags,
  tagline: e.tagline,
  html: e.descriptionHtml,
  ...e.metafields,
  price: +e.priceRange.minVariantPrice.amount,
  variants: e.variants.edges.map(({ node: t }) => ({
    id: t.id,
    sku: t.sku,
    title: t.title,
    price: +t.price.amount,
    compareAt: t.compareAtPrice ? +t.compareAtPrice.amount : null,
    stock: t.quantityAvailable
  }))
})), Ae = Object.fromEntries(Ee.map((e) => [e.handle, e]));
Ee.filter((e) => !e.tags.includes("gift"));
const Ye = be.data.shop.offers;
+be.data.shop.freeShippingThreshold.amount;
Ae["the-routine"].includes.map((e) => Ae[e]);
xe(Ye.cutoff);
const me = (e, t = {}) => document.dispatchEvent(new CustomEvent("cart:change", { detail: { cart: e, ...t } }));
function Xe(e = window.Shopify && window.Shopify.routes && window.Shopify.routes.root || "/") {
  const t = (s) => s.ok ? s.json() : s.json().then((i) => {
    throw new Error(i.description || "Cart error");
  }), a = (s) => ({
    items: s.items.map((i) => ({
      key: i.key,
      handle: i.handle,
      variantId: i.variant_id,
      qty: i.quantity,
      title: i.product_title,
      variantTitle: i.variant_title && i.variant_title !== "Default Title" ? i.variant_title : "",
      unit: i.final_price / 100,
      compareUnit: i.original_price > i.final_price ? i.original_price / 100 : null,
      line: i.final_line_price / 100,
      image: i.image,
      url: i.url,
      gift: !!(i.properties && i.properties._gift),
      plan: i.selling_plan_allocation ? i.selling_plan_allocation.selling_plan.name : null
    })),
    subtotal: s.items_subtotal_price / 100,
    total: s.total_price / 100,
    count: s.item_count,
    note: s.note || "",
    gift: !!(s.attributes && s.attributes.gift === "yes"),
    discounts: (s.cart_level_discount_applications || []).map((i) => ({ title: i.title, amount: i.total_allocated_amount / 100 }))
  }), n = (s, i) => fetch(e + s, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(i) }).then(t);
  return {
    get: () => fetch(`${e}cart.js`).then(t).then(a),
    async add(s, i = {}) {
      await n("cart/add.js", { items: s.map((d) => ({ id: d.variantId, quantity: d.qty || 1, ...d.plan ? { selling_plan: d.plan } : {}, ...d.properties ? { properties: d.properties } : {} })) });
      const c = a(await fetch(`${e}cart.js`).then(t));
      return me(c, { added: s, ...i }), c;
    },
    async setQty(s, i, c = {}) {
      const d = a(await n("cart/change.js", { id: s, quantity: i }));
      return me(d, c), d;
    },
    async setGift(s, i) {
      return a(await n("cart/update.js", { note: i, attributes: { gift: s ? "yes" : "no" } }));
    },
    // Cart AJAX API discount codes (an empty string removes them); checkout also gets ?discount= as a fallback
    async setDiscount(s) {
      return a(await n("cart/update.js", { discount: s }));
    },
    async refresh() {
      const s = a(await fetch(`${e}cart.js`).then(t));
      return me(s, { silent: !0 }), s;
    }
  };
}
function Ze(e) {
  const t = e.querySelector(".carousel"), a = () => (t.querySelector(".carousel__track > *")?.offsetWidth || 300) + 24;
  e.querySelectorAll("[data-car]").forEach((s) => s.addEventListener("click", () => t.scrollBy({ left: +s.dataset.car * a(), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }))), t.addEventListener("keydown", (s) => {
    (s.key === "ArrowRight" || s.key === "ArrowLeft") && (s.preventDefault(), t.scrollBy({ left: (s.key === "ArrowRight" ? 1 : -1) * a(), behavior: "smooth" }));
  });
  const n = () => {
    const [s, i] = e.querySelectorAll("[data-car]");
    s.disabled = t.scrollLeft < 8, i.disabled = t.scrollLeft > t.scrollWidth - t.clientWidth - 8;
  };
  t.addEventListener("scroll", n, { passive: !0 }), n();
}
const K = [
  { k: "feel", q: "An hour after washing, your skin feels…", o: [["tight", "Tight", "Like it shrank a size"], ["ok", "Comfortable", "Nothing to report"], ["shiny", "Shiny", "Oily by mid-morning"], ["mixed", "Both", "Tight cheeks, shiny nose"]] },
  { k: "concern", q: "What bothers you most right now?", o: [["redness", "Redness", "Flushing, red patches"], ["tightness", "Tightness", "Flaking, rough dry spots"], ["breakouts", "Breakouts", "Congestion, bumps"], ["dullness", "Dullness", "Rough, uneven, grey"]] },
  { k: "react", q: "When you try a new product, it…", o: [["often", "Stings often", "Most things burn a bit"], ["some", "Sometimes", "Acids and retinoids, mostly"], ["rarely", "Rarely", "My skin tolerates a lot"], ["unsure", "Not sure", "I don’t try many"]] },
  { k: "steps", q: "How many steps do you do now?", o: [["0", "None", "Water, maybe soap"], ["2", "One or two", "Cleanser and something"], ["4", "Three to five", "A real routine"], ["6", "Six or more", "Help"]] },
  { k: "sun", q: "On a normal day, your sun exposure is…", o: [["in", "Mostly indoors", "Office, home, windows"], ["commute", "A commute", "Out and about"], ["out", "A lot", "Outdoor work or sport"], ["varies", "It varies", "Depends on the season"]] },
  { k: "when", q: "When will you actually do it?", o: [["both", "Morning and night", "Twice a day is fine"], ["pm", "Night only", "Mornings are chaos"], ["am", "Morning only", "I’m asleep by ten"], ["both2", "Whenever I remember", "Honestly"]] }
];
function Qe(e, { byHandle: t, cart: a, money: n, routinePrice: s = 124, routineCompare: i = 146, url: c = (u) => `product.html?handle=${u}`, thumb: d = (u) => u.image ? `<img src="${u.image}" width="96" height="120" alt="" loading="lazy">` : "" }) {
  const u = e.querySelector("[data-quiz]"), p = e.querySelector("[data-progress]"), $ = e.querySelector("[data-progress-text]"), l = {};
  let h = 0, S = null, v = !1;
  function L(y = !0) {
    clearTimeout(S);
    const _ = K[h];
    p.style.width = `${(h + 1) / (K.length + 1) * 100}%`, $.textContent = `Question ${h + 1} of ${K.length}`, u.innerHTML = `<fieldset class="q"><legend class="h2">${x(_.q)}</legend>
    <div class="q__opts">${_.o.map(([f, H, W], V) => `<label class="q__opt"><input type="radio" name="${_.k}" value="${f}" ${l[_.k] === f ? "checked" : ""}/><span><em aria-hidden="true">${String.fromCharCode(65 + V)}</em><b>${H}</b><i>${W}</i></span></label>`).join("")}</div></fieldset>
    <div class="quiz__nav"><button class="btn btn--ghost" type="button" data-back ${h === 0 ? "disabled" : ""}>Back</button></div><p class="fine quiz__hint" data-hint aria-live="polite"></p>`;
    const q = u.querySelector("legend");
    q.setAttribute("tabindex", "-1"), e.dispatchEvent(new CustomEvent("quiz:step", { detail: { i: h, key: _.k } })), y && (q.focus({ preventScroll: !0 }), q.getBoundingClientRect().top < 80 && q.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  }
  const O = () => {
    clearTimeout(S), h < K.length - 1 ? (h++, L()) : z();
  }, g = (y) => {
    l[y.name] = y.value, clearTimeout(S), S = setTimeout(O, matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 280);
  }, M = (y) => {
    const _ = u.querySelector("[data-hint]");
    _ && (_.textContent = y);
  };
  u.addEventListener("pointerdown", () => {
    v = !1;
  }), u.addEventListener("keydown", (y) => {
    const _ = y.target.closest?.(".q__opt input");
    if (_) {
      if (y.key.startsWith("Arrow")) {
        v = !0;
        return;
      }
      v = !1, y.key === "Enter" && (y.preventDefault(), _.checked = !0, g(_));
    }
  }), u.addEventListener("change", (y) => {
    l[y.target.name] = y.target.value, M(v ? "Press Enter to go on with this answer." : "");
  }), u.addEventListener("click", (y) => {
    if (y.target.closest("[data-back]")) {
      clearTimeout(S), h--, L();
      return;
    }
    const _ = y.target.closest(".q__opt input");
    _ && !v && g(_);
  }), u.addEventListener("submit", (y) => {
    y.preventDefault(), u.querySelector(".q") && l[K[h].k] && O();
  });
  function z() {
    p.style.width = "100%", $.textContent = "Done. Here is your routine.";
    const y = ["oat-milk-cleanser", "ceramide-serum"], _ = { "oat-milk-cleanser": "Cleans without the tight feeling.", "ceramide-serum": "Puts the lipids back. Everyone gets this one." };
    l.when !== "am" && (l.feel !== "shiny" || l.concern === "redness" || l.concern === "tightness") && (y.push("barrier-cream"), _["barrier-cream"] = l.feel === "tight" ? "Your skin is losing water overnight; this seals it in." : "Locks the serum in at night."), l.when !== "pm" && l.sun !== "in" ? (y.push("spf-40-fluid"), _["spf-40-fluid"] = l.react === "often" ? "Zinc is the gentlest filter for skin that stings." : "Your days include sun. Mineral, sheer, step three in the morning.") : l.when !== "pm" && (y.push("spf-40-fluid"), _["spf-40-fluid"] = "Even indoors, windows let UVA through."), (l.concern === "dullness" || l.concern === "tightness" && l.feel === "tight") && (y.push("overnight-mask"), _["overnight-mask"] = "Two nights a week, for the rough patches.");
    const q = ["oat-milk-cleanser", "ceramide-serum", "barrier-cream", "spf-40-fluid"], f = q.every((w) => y.includes(w)), H = ["oat-milk-cleanser", "ceramide-serum", "spf-40-fluid", "barrier-cream", "overnight-mask"];
    y.sort((w, R) => H.indexOf(w) - H.indexOf(R));
    const W = { "oat-milk-cleanser": "AM + PM", "ceramide-serum": "AM + PM", "spf-40-fluid": "AM", "barrier-cream": "PM", "overnight-mask": "PM, twice a week" }, V = y.map((w) => t[w]), he = V.reduce((w, R) => w + R.price, 0), E = y.filter((w) => !q.includes(w)), ie = q.filter((w) => !y.includes(w)), J = f ? s + E.reduce((w, R) => w + t[R].price, 0) : he;
    u.innerHTML = `<div class="result" tabindex="-1">
    <p class="eyebrow">Your routine · ${y.length} products</p>
    <h2 class="h2">${l.concern === "redness" ? "Calm first, then rebuild." : l.concern === "breakouts" ? "Gentle beats harsh." : l.concern === "dullness" ? "Water in, texture out." : "Stop the leak, then seal it."}</h2>
    <ul class="result__list" role="list">${V.map((w) => `<li class="result__item">${d(w)}<div><p class="result__when">${W[w.handle] || ""}</p><a class="h4" href="${c(w.handle)}" style="text-decoration:none">${x(w.title)}</a><p class="fine">${_[w.handle]}</p></div><strong>${n(w.price)}</strong></li>`).join("")}</ul>
    ${f ? `<p>These four are <strong>The Routine</strong>, so you pay <strong>${n(s)}</strong> instead of ${n(i)}${E.length ? ` (plus ${E.map((w) => t[w].title).join(", ")})` : ""}.</p>` : ""}
    ${!f && ie.length === 1 ? `<p class="result__nudge">Add the ${x(t[ie[0]].title)} and these become <strong>The Routine</strong>: all four for <strong>${n(s)}</strong> instead of ${n(i)}. <button class="link" type="button" data-make-routine>Make it the Routine · ${n(s + E.reduce((w, R) => w + t[R].price, 0))}</button></p>` : ""}
    ${J >= 90 ? '<p class="result__perk">Over $90, so an Overnight Mask Mini ships free with it.</p>' : ""}
    <div class="hero__ctas"><button class="btn btn--primary btn--lg" type="button" data-add-all>Add all · ${n(J)}</button><button class="btn btn--ghost btn--lg" type="button" data-restart>Start over</button></div>
    <p class="fine">60-day empty-bottle guarantee on all of it. Not working? Email us, keep the bottle, get the refund.</p></div>`;
    const Y = u.querySelector(".result");
    Y.focus({ preventScroll: !0 });
    const ue = (document.querySelector(".site-header")?.offsetHeight || 64) + 24, re = Y.getBoundingClientRect().top;
    (re < ue || re > innerHeight * 0.6) && scrollTo({ top: scrollY + re - ue, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }), e.dispatchEvent(new CustomEvent("quiz:step", { detail: { i: K.length, key: "result" } })), u.querySelector("[data-add-all]").addEventListener("click", () => {
      const w = (oe) => ({ handle: oe, variantId: t[oe].variantId }), R = f ? [w("the-routine"), ...E.map(w)] : y.map(w);
      a.add(R, { label: "Your routine" });
    }), u.querySelector("[data-restart]").addEventListener("click", () => {
      h = 0, Object.keys(l).forEach((w) => delete l[w]), L();
    }), u.querySelector("[data-make-routine]")?.addEventListener("click", () => {
      const w = (R) => ({ handle: R, variantId: t[R].variantId });
      a.add([w("the-routine"), ...E.map(w)], { label: "The Routine" });
    });
  }
  L(!1);
}
const D = (e, t = document) => t.querySelector(e), G = { get: (e) => {
  try {
    return JSON.parse(localStorage.getItem(e));
  } catch {
    return null;
  }
}, set: (e, t) => {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {
  }
} }, le = { get: (e) => {
  try {
    return sessionStorage.getItem(e);
  } catch {
    return null;
  }
}, set: (e, t) => {
  try {
    sessionStorage.setItem(e, t);
  } catch {
  }
} }, ae = "dt-code-hold", $e = "dt-recent";
function Je(e) {
  const t = e.firstOrder || {}, a = () => G.get(ae);
  return {
    enabled: t.enabled !== !1 && !!t.code,
    active() {
      const n = a();
      return n && !n.ended && n.exp > Date.now() ? n : null;
    },
    ended() {
      const n = a();
      return !!(n && (n.ended || n.exp <= Date.now()));
    },
    claim() {
      const n = a();
      if (n) return n;
      const s = { code: t.code, pct: t.pct, exp: Date.now() + (t.holdMinutes || 15) * 6e4 };
      return G.set(ae, s), s;
    },
    end() {
      const n = a();
      n && !n.ended && (n.ended = !0, G.set(ae, n));
    },
    left() {
      const n = a();
      return n ? Math.max(0, n.exp - Date.now()) : 0;
    }
  };
}
const Se = (e) => {
  const t = Math.ceil(e / 1e3);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};
function Ke({ cart: e, catalog: t, cfg: a, money: n, checkout: s, drawer: i }) {
  const c = Je(a), d = a.giftHandle, u = (r) => !!d && r.handle === d, p = (r) => r.items.filter((o) => !u(o)).reduce((o, m) => o + m.line, 0), $ = (r, o) => r.items.some((m) => m.handle === o || (t.get(m.handle)?.includes || []).includes(o)), l = () => D(".drawer__live"), h = (r) => {
    const o = l();
    o && (o.textContent = "", requestAnimationFrame(() => {
      o.textContent = r;
    }));
  };
  let S = { items: [], subtotal: 0, count: 0 }, v = null, L = "";
  const O = () => [
    { at: a.freeShipping, label: "Free shipping", short: "Shipping" },
    a.giftAt && d && t.get(d) ? { at: a.giftAt, label: `Free ${t.get(d).title}`, short: "Gift", gift: t.get(d) } : null,
    a.discountAt ? { at: a.discountAt, label: `${a.discountPct}% off the bag`, short: `${a.discountPct}% off` } : null
  ].filter((r) => r && r.at > 0).sort((r, o) => r.at - o.at);
  function g(r) {
    const o = O(), m = p(r), b = o[o.length - 1].at, C = o.find((F) => m < F.at), T = r.count === 0 ? `Free shipping over ${n(a.freeShipping)}${o[1] ? `, a gift over ${n(o[1].at)}` : ""}.` : C ? `<strong>${n(C.at - m)}</strong> to ${C.label.charAt(0).toLowerCase()}${C.label.slice(1)}` : `<strong>Everything unlocked.</strong> Free shipping, the gift and ${a.discountPct}% off.`, B = Math.min(100, m / b * 100);
    return `<p class="tiers__msg" id="tiers-msg">${T}</p>
      <div class="tiers__track" role="progressbar" aria-labelledby="tiers-msg" aria-valuemin="0" aria-valuemax="${b}" aria-valuenow="${Math.min(b, Math.round(m))}" aria-valuetext="${n(m)} of ${n(b)}">
        <div class="tiers__fill" style="transform:scaleX(${B / 100})"></div>
        ${o.map((F) => `<span class="tiers__node${m >= F.at ? " is-on" : ""}" style="left:${F.at / b * 100}%">${F.gift ? `<span class="tiers__dot tiers__dot--gift">${F.gift.thumb}</span>` : '<span class="tiers__dot"></span>'}<span class="tiers__lbl">${F.short}<em>${n(F.at)}</em></span></span>`).join("")}
      </div>`;
  }
  const M = (r, o) => `<button class="btn btn--ghost btn--sm" type="button" data-offer-add="${x(r.handle)}"><span>${o || `Add · ${n(r.price)}`}</span><span class="sr-only">, ${x(r.title)}</span></button>`, z = (r, o, m) => `<div class="addon"><span class="addon__img">${r.thumb}</span><div class="addon__txt"><strong>${x(r.title)}</strong><span>${x(o || r.line || "")}</span></div>${M(r, m)}</div>`, y = (r, o) => {
    const m = t.get(r);
    return m && m.available !== !1 && !$(o, r) ? m : null;
  };
  function _(r) {
    if (!r.items.length) return "";
    const o = p(r), m = O().find((T) => o < T.at), b = (a.gapHandles || []).filter((T) => T !== v?.item.handle).map((T) => y(T, r)).filter(Boolean);
    if (m && b.length) {
      const T = m.at - o, B = b.filter((N) => N.price >= T).sort((N, pe) => N.price - pe.price), F = (B.length ? B : b.sort((N, pe) => pe.price - N.price)).slice(0, 2);
      return `<section class="addons" aria-label="Suggestions"><p class="addons__h">${m.gift ? `Add ${n(T)} more and the ${x(m.gift.title)} comes free. These fit:` : m.at === a.freeShipping ? `Add ${n(T)} more for free shipping. These fit:` : `${n(T)} from ${a.discountPct}% off the whole bag:`}</p>${F.map((N) => z(N)).join("")}</section>`;
    }
    const C = r.items.flatMap((T) => t.get(T.handle)?.postAdd || []).map((T) => y(T, r)).find(Boolean);
    return C ? `<section class="addons" aria-label="Suggestion"><p class="addons__h">Completes your routine:</p>${z(C)}</section>` : "";
  }
  function q(r) {
    if (!v || $(r, v.item.handle)) return "";
    const o = v.item;
    return `<div class="downsell" role="group" aria-label="A smaller option"><span class="downsell__img">${o.thumb}</span><p>Not ready for ${x(v.from)}? Try the <strong>${x(o.title)}</strong> for ${n(o.price)}.</p>${M(o, "Add instead")}<button class="icon-btn icon-btn--sm" type="button" data-downsell-x aria-label="Dismiss suggestion">${ne("close")}</button></div>`;
  }
  function f(r) {
    if (!c.enabled || !r.items.length) return "";
    const o = c.active();
    if (o) {
      const b = a.discountAt && p(r) >= a.discountAt;
      return `<div class="hold" data-hold><p>Your ${o.pct}% first-order code <strong>${x(o.code)}</strong> is held for <span class="hold__t" data-hold-t>${Se(c.left())}</span>${b ? `. Your ${a.discountPct}% tier beats it, so that applies instead.` : ". It comes off at checkout."}</p></div>`;
    }
    const m = G.get(ae);
    return m && c.ended() && Date.now() - m.exp < 30 * 6e4 ? `<div class="hold hold--ended"><p>Your first-order offer has ended. Shipping is still free over ${n(a.freeShipping)}.</p></div>` : "";
  }
  function H(r) {
    return `${L && r.items.length ? `<p class="gift-note">${L}</p>` : ""}${r.items.some(u) ? `<p class="gift-note">${x(t.get(d)?.title || "Your gift")} is on us while the bag stays over ${n(a.giftAt)}. If it drops below, the gift comes out.</p>` : ""}${q(r)}${f(r)}${_(r)}`;
  }
  function W(r) {
    const o = [`<div class="drawer__row"><span>Subtotal</span><strong>${n(r.subtotal)}</strong></div>`];
    return (r.discounts || []).forEach((m) => o.push(`<div class="drawer__row drawer__row--disc"><span>${x(m.title)}</span><span>−${n(m.amount)}</span></div>`)), (r.discounts || []).length && o.push(`<div class="drawer__row drawer__row--total"><span>Total</span><strong>${n(r.total)}</strong></div>`), o.join("");
  }
  let V = !1;
  async function he(r) {
    if (!d || !a.giftAt || V) return;
    const o = r.items.find(u), m = p(r), b = t.get(d);
    if (b) {
      V = !0;
      try {
        m >= a.giftAt && !o && r.items.length && le.get("dt-gift-declined") !== "1" ? (L = "", await e.add([{ handle: d, variantId: b.variantId, qty: 1, properties: { _gift: "yes" } }], { silent: !0 }), h(`${b.title} added free. Your bag is over ${n(a.giftAt)}.`)) : o && (m < a.giftAt || !r.items.some((C) => !u(C))) ? (L = r.items.some((C) => !u(C)) ? `The free ${x(b.title)} came out: your bag is under ${n(a.giftAt)} now.` : "", await e.setQty(o.key, 0, { silent: !0 }), h(`Free gift removed. Your bag is under ${n(a.giftAt)}.`)) : o && o.qty > 1 && await e.setQty(o.key, 1, { silent: !0 });
      } finally {
        V = !1;
      }
    }
  }
  const E = D("#added-sheet");
  let ie = null;
  const J = (r) => {
    D("[data-sheet-bag]", E).textContent = `View bag (${r.count})`, D("[data-sheet-checkout]", E).textContent = `Check out · ${n(r.total ?? r.subtotal)}`;
  };
  function Y() {
    !E || E.hidden || (E.classList.remove("is-on"), setTimeout(() => {
      E.hidden = !0;
    }, de() ? 0 : 200), ie?.focus?.());
  }
  function ue(r, o) {
    if (!E) return !1;
    const b = (t.get(r.handle)?.postAdd || []).map((C) => y(C, o)).find(Boolean);
    return ie = r.trigger || document.activeElement, D("[data-sheet-title]", E).textContent = `${r.label || "Item"} is in your bag.`, D("[data-sheet-body]", E).innerHTML = b ? `<p class="sheet__lead">${b.handle === "oat-milk-cleanser" ? "Most people start with the cleanser, so the serum has clean skin to work on." : `It pairs with the ${x(b.title.replace(/^The /, ""))}.`}</p>${z(b, b.line, `Add for ${n(b.price)}`)}` : "", J(o), E.hidden = !1, requestAnimationFrame(() => E.classList.add("is-on")), D("[data-sheet-title]", E).focus({ preventScroll: !0 }), h(`${r.label || "Item"} added to bag. ${b ? `Suggested: ${b.title}, ${n(b.price)}.` : ""}`), !0;
  }
  E?.addEventListener("click", (r) => {
    r.target.closest("[data-sheet-close]") && Y(), r.target.closest("[data-sheet-bag]") && (Y(), i().open()), r.target.closest("[data-sheet-checkout]") && (Y(), s());
  }), document.addEventListener("keydown", (r) => {
    r.key === "Escape" && E && !E.hidden && Y();
  }), document.addEventListener("click", async (r) => {
    const o = r.target.closest("[data-offer-add]");
    if (o) {
      const m = t.get(o.dataset.offerAdd);
      if (!m) return;
      o.disabled = !0;
      const b = !!o.closest("#added-sheet");
      o.closest("#exit-offer")?.close();
      try {
        if (await e.add([{ handle: m.handle, variantId: m.variantId, qty: 1 }], { label: m.title, silent: b }), v = null, b) {
          const C = await e.get();
          D("[data-sheet-body]", E).innerHTML = `<p class="sheet__lead">${ne("check")} ${x(m.title)} added too.</p>`, J(C), h(`${m.title} added to bag.`);
        }
      } finally {
        o.disabled = !1;
      }
    }
    r.target.closest("[data-downsell-x]") && (v = null, i().render(S), h("Suggestion dismissed"));
  });
  function re(r) {
    if (u(r)) {
      le.set("dt-gift-declined", "1");
      return;
    }
    const o = t.get(r.handle), m = o?.downsell || (o?.price > 30 ? a.trialHandle : ""), b = m && m !== r.handle ? t.get(m) : null;
    v = b && b.available !== !1 ? { from: o?.includes?.length ? `the full ${o.title.replace(/^The /, "").toLowerCase()}` : "a full size", item: b } : null, v && h(`Removed. A smaller option: ${b.title}, ${n(b.price)}.`);
  }
  let w = /* @__PURE__ */ new Set();
  setInterval(() => {
    const r = c.active();
    if (document.querySelectorAll("[data-hold-t]").forEach((m) => {
      m.textContent = Se(c.left());
    }), !r) {
      const m = G.get(ae);
      m && !m.ended && (c.end(), h(`Your first-order code has ended. Shipping is still free over ${n(a.freeShipping)}.`), e.setDiscount?.("").then(() => e.refresh?.()));
      return;
    }
    const o = Math.ceil(c.left() / 6e4);
    (o === 5 || o === 1) && !w.has(o) && (w.add(o), h(`${o} minute${o > 1 ? "s" : ""} left on your first-order code.`));
  }, 1e3);
  function R(r) {
    const o = D("#exit-offer");
    if (!o || !a.exit?.enabled || !c.enabled) return;
    const m = matchMedia("(min-width: 1024px) and (pointer: fine) and (hover: hover)"), b = Date.now() + 5e3, C = () => m.matches && Date.now() > b && !le.get("dt-exit") && !G.get(ae) && (r() || D("#cart-drawer")?.open) && !D("#checkout-dialog")?.open;
    document.addEventListener("mouseout", (B) => {
      B.relatedTarget || B.clientY > 0 || !C() || (le.set("dt-exit", "1"), o.showModal());
    }), o.addEventListener("click", (B) => {
      (B.target === o || B.target.closest("[data-exit-close]")) && o.close();
    });
    const T = D("[data-exit-form]", o);
    T?.addEventListener("submit", async (B) => {
      if (T.dataset.native === "true") {
        le.set("dt-exit-claim", "1");
        return;
      }
      B.preventDefault();
      const F = D("input[type=email]", T), ke = D("[data-exit-help]", T);
      if (!F.checkValidity()) {
        F.setAttribute("aria-invalid", "true"), ke.textContent = "That email looks incomplete. Try name@domain.com.", F.focus();
        return;
      }
      F.removeAttribute("aria-invalid"), await oe(), T.hidden = !0;
      const N = D("[data-exit-done]", o);
      N.hidden = !1, N.focus();
    }), D("[data-exit-done]", o)?.setAttribute("tabindex", "-1");
  }
  async function oe() {
    const r = c.claim();
    try {
      await e.setDiscount?.(r.code);
    } catch {
    }
    await e.refresh?.(), h(`Code ${r.code} applied. Held for ${a.firstOrder.holdMinutes} minutes.`);
  }
  function De(r, o) {
    const m = (G.get($e) || []).filter((C) => C !== r);
    if (G.set($e, [r, ...m].slice(0, 8)), !o) return;
    const b = m.map((C) => t.get(C)).filter((C) => C && !(C.tags || []).includes("gift")).slice(0, 4);
    if (!b.length) {
      o.hidden = !0;
      return;
    }
    o.hidden = !1, D("[data-recent-list]", o).innerHTML = b.map((C) => `<li><a class="recent__card" href="${C.url}"><span class="recent__img">${C.thumb}</span><span class="recent__t">${x(C.title)}</span><span class="recent__p">${n(C.price)}</span></a></li>`).join("");
  }
  return {
    hold: c,
    isGift: u,
    spend: p,
    progress: g,
    extras: H,
    totals: W,
    onRemove: re,
    claim: oe,
    exitIntent: R,
    recent: De,
    // the sheet's 'View bag (n)' follows the bag, so it agrees with the header badge once the free gift lands
    onRender(r) {
      S = r, E && !E.hidden && J(r);
    },
    onChange(r) {
      r.silent || he(r.cart);
    },
    onAdded(r) {
      return v = null, L = "", r.source === "pdp" ? ue(r, r.cart) : !1;
    }
  };
}
const we = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function et(e, { webm: t, hevc: a, webmHd: n, hevcHd: s } = {}) {
  if (!e || (t = t || e.dataset.webm, a = a || e.dataset.hevc, n = n || e.dataset.webmHd || t, s = s || e.dataset.hevcHd || a, matchMedia("(min-width: 900px)").matches && (t = n, a = s), we() || navigator.connection?.saveData)) return;
  const i = navigator.userAgent, c = document.createElement("video"), u = /AppleWebKit/.test(i) && !/(Chrome|Chromium|Edg|OPR|Android)\//.test(i) ? c.canPlayType('video/mp4; codecs="hvc1"') ? a : null : c.canPlayType('video/webm; codecs="vp9"') ? t : null;
  if (!u) return;
  const p = () => {
    const l = document.createElement("video");
    Object.assign(l, { muted: !0, loop: !0, playsInline: !0, autoplay: !0, preload: "auto", disablePictureInPicture: !0 }), l.setAttribute("muted", ""), l.setAttribute("playsinline", ""), l.setAttribute("aria-hidden", "true"), l.width = 640, l.height = 800, l.className = "hero__video", l.src = u, l.addEventListener("playing", () => e.classList.add("is-playing"), { once: !0 }), e.querySelector(".hero__poster").after(l);
    let h = !0;
    const S = () => h && !document.hidden ? l.play().catch(() => {
    }) : l.pause();
    new IntersectionObserver(([v]) => {
      h = v.isIntersecting, S();
    }).observe(e), document.addEventListener("visibilitychange", S);
  }, $ = () => "requestIdleCallback" in window ? requestIdleCallback(p, { timeout: 1500 }) : setTimeout(p, 300);
  document.readyState === "complete" ? $() : addEventListener("load", $, { once: !0 });
}
function tt(e) {
  const t = e?.querySelector(".hero__em");
  if (!t || we() || !matchMedia("(min-width: 900px)").matches) return;
  let a = 0, n = null;
  const s = () => {
    a = 0;
    const i = (Math.min(1, Math.max(0, scrollY / e.offsetHeight)) * -24).toFixed(1);
    i !== n && (n = i, t.style.setProperty("--py", `${i}px`));
  };
  addEventListener("scroll", () => {
    a || (a = requestAnimationFrame(s));
  }, { passive: !0 });
}
function nt(e) {
  const t = e?.querySelector("[data-routine-media]");
  if (!t) return;
  const a = [...t.querySelectorAll("[data-step-img]")], n = t.querySelector("[data-step-cap]"), s = [...e.querySelectorAll("[data-step]")], i = e.querySelector(".routine__grid"), c = ["Morning and night", "01 · the cleanser, a gel-cream", "02 · the serum, like water", "03 · the cream, cushiony"];
  new IntersectionObserver(([l], h) => {
    l.isIntersecting && (h.disconnect(), a.forEach((S) => {
      const v = S.tagName === "IMG" ? S : S.querySelector("img");
      v && (v.loading = "eager");
    }));
  }, { rootMargin: "100% 0px" }).observe(e);
  let d = 0;
  const u = (l) => {
    l !== d && (d = l, a.forEach((h) => h.classList.toggle("is-on", +h.dataset.stepImg === l)), s.forEach((h) => h.classList.toggle("is-on", +h.dataset.step === l)), i?.classList.toggle("is-reading", l > 0), n && (n.textContent = c[l] || c[0]));
  }, p = /* @__PURE__ */ new Map(), $ = new IntersectionObserver((l) => {
    l.forEach((S) => p.set(S.target, S.isIntersecting));
    const h = s.filter((S) => p.get(S));
    h.length ? u(+h[h.length - 1].dataset.step) : s[0].getBoundingClientRect().top > innerHeight / 2 && u(0);
  }, { rootMargin: "-42% 0px -42% 0px" });
  s.forEach((l) => $.observe(l));
}
function at(e) {
  const t = [...e?.querySelectorAll("[data-to]") || []].filter((n) => n.dataset.to !== "" && !Number.isNaN(+n.dataset.to));
  if (!t.length || we()) return;
  const a = (n, s) => {
    const i = Math.round(s);
    n.textContent = `${i < 0 ? "−" : n.dataset.prefix || ""}${Math.abs(i)}${n.dataset.suffix || ""}`;
  };
  t.forEach((n) => a(n, 0)), new IntersectionObserver(([n], s) => {
    if (!n.isIntersecting) return;
    s.disconnect();
    const i = performance.now(), c = 1300, d = (u) => {
      const p = Math.min(1, (u - i) / c), $ = 1 - (1 - p) ** 3;
      t.forEach((l, h) => a(l, +l.dataset.to * Math.min(1, $ * (1 + h * 0.04)))), p < 1 ? requestAnimationFrame(d) : t.forEach((l) => a(l, +l.dataset.to));
    };
    requestAnimationFrame(d);
  }, { threshold: 0.35 }).observe(e);
}
const k = (e, t = document) => t.querySelector(e), P = (e, t = document) => [...t.querySelectorAll(e)], I = window.DewTheme || {}, X = (e) => `$${(+e).toFixed(2).replace(/\.00$/, "")}`, se = Xe();
xe(I.cutoff);
const Te = () => {
  const e = Ge();
  return { ...e, left: e.minsLeft != null ? We(e.minsLeft) : null };
};
document.documentElement.classList.add("js");
Fe();
He();
Oe();
const ce = {};
try {
  JSON.parse(k("#dew-catalog")?.textContent || "[]").filter(Boolean).forEach((e) => {
    const t = (a) => (Array.isArray(a) ? a : String(a || "").split(",")).map((n) => n.trim()).filter(Boolean);
    ce[e.handle] = { ...e, postAdd: t(e.postAdd), includes: t(e.includes), thumb: e.img ? `<img src="${e.img}" alt="" width="60" height="75" loading="lazy">` : "" };
  });
} catch {
}
const st = { get: (e) => ce[e] || null }, Pe = () => {
  const e = U.hold.active();
  location.href = `${I.routes?.root || "/"}checkout${e ? `?discount=${encodeURIComponent(e.code)}` : ""}`;
};
let Le;
const U = Ke({
  cart: se,
  catalog: st,
  money: X,
  checkout: Pe,
  drawer: () => Le,
  cfg: { freeShipping: I.freeShipping ?? 60, giftHandle: I.giftHandle, giftAt: I.giftAt, discountAt: I.discountAt, discountPct: I.discountPct, gapHandles: I.gapHandles || [], trialHandle: I.trialHandle, firstOrder: I.firstOrder || {}, exit: I.exit || {} }
});
Le = Be(se, {
  freeShipping: I.freeShipping ?? 60,
  estimate: Te,
  shopUrl: I.routes?.all || "/collections/all",
  quizUrl: I.routes?.quiz || "/pages/skin-quiz",
  thumb: (e) => e.image ? `<img src="${e.image}${e.image.includes("?") ? "&" : "?"}width=160" alt="" width="64" height="80" loading="lazy">` : "",
  progress: U.progress,
  extras: U.extras,
  totals: U.totals,
  onRemove: U.onRemove,
  onRender: U.onRender,
  onChange: U.onChange,
  onAdded: U.onAdded
});
P("[data-checkout]").forEach((e) => e.addEventListener("click", Pe));
U.exitIntent(() => ["product", "cart"].includes(I.template));
k("#exit-offer [data-exit-success]") && sessionStorage.getItem("dt-exit-claim") === "1" && (sessionStorage.removeItem("dt-exit-claim"), U.claim().then(() => {
  const e = k("#exit-offer");
  k("[data-exit-form]", e).hidden = !0, k("[data-exit-done]", e).hidden = !1, e.showModal(), k("[data-exit-done]", e).focus();
}));
Ue();
ze();
et(k("[data-hero-stage]"));
tt(k(".hero"));
nt(k("#routine"));
at(k("[data-count]"));
const qe = new IntersectionObserver((e) => e.forEach((t) => {
  t.isIntersecting && (t.target.classList.add("is-in"), qe.unobserve(t.target));
}), { rootMargin: "0px 0px -10% 0px" });
P(".reveal").forEach((e) => qe.observe(e));
P("[data-add-bundle]").forEach((e) => e.addEventListener("click", async () => {
  const t = e.textContent;
  if (e.getAttribute("aria-disabled") !== "true") {
    e.setAttribute("aria-disabled", "true"), e.textContent = "Adding…";
    try {
      const a = e.dataset.variants ? e.dataset.variants.split(",").map((n) => ({ variantId: +n, qty: 1 })) : [{ variantId: +e.dataset.variant, qty: 1 }];
      await se.add(a, { label: e.dataset.label || "The Routine" }), e.textContent = "Added. Add another?";
    } catch (a) {
      e.textContent = a.message || "Could not add. Try again.";
    }
    e.removeAttribute("aria-disabled"), setTimeout(() => {
      e.textContent = t;
    }, 4e3);
  }
}));
document.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-add-variant]");
  if (!t || (e.preventDefault(), t.getAttribute("aria-disabled") === "true")) return;
  t.setAttribute("aria-disabled", "true"), t.closest("#exit-offer")?.close();
  const a = t.dataset.handle ? { source: "pdp", handle: t.dataset.handle } : {};
  try {
    await se.add([{ variantId: +t.dataset.addVariant, qty: 1 }], { label: t.dataset.label, ...a });
  } finally {
    t.removeAttribute("aria-disabled");
  }
});
P("[data-carousel-root]").forEach(Ze);
P("[data-reviews-root]").forEach((e) => {
  const t = { type: "All", concern: "All", photo: !1, all: !1 }, a = P(".review", e), n = k("[data-rev-count]", e), s = k("[data-more-reviews]", e), i = () => {
    let c = 0, d = 0;
    a.forEach((p) => {
      const $ = (t.type === "All" || p.dataset.type === t.type) && (t.concern === "All" || p.dataset.concern === t.concern) && (!t.photo || p.dataset.photo === "true");
      $ && d++;
      const l = $ && (t.all || c < 3);
      l && c++, p.hidden = !l;
    });
    const u = t.type !== "All" || t.concern !== "All" || t.photo;
    n && (n.textContent = u ? `${d} of the ${a.length} most helpful match` : `The ${a.length} most helpful reviews`), s && (s.hidden = t.all || d <= 3, s.textContent = `Read all ${d} ${u ? "matching " : ""}reviews`), k("[data-rev-empty]", e).hidden = d > 0;
  };
  P("[data-filter]", e).forEach((c) => {
    const d = (u) => {
      P("button", c).forEach((p) => {
        p.setAttribute("aria-checked", p === u), p.tabIndex = p === u ? 0 : -1;
      }), t[c.dataset.filter] = u.dataset.v, i();
    };
    c.addEventListener("click", (u) => {
      const p = u.target.closest("button");
      p && d(p);
    }), c.addEventListener("keydown", (u) => {
      const p = P("button", c), $ = p.indexOf(document.activeElement);
      if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(u.key)) {
        u.preventDefault();
        const l = p[($ + (u.key === "ArrowRight" || u.key === "ArrowDown" ? 1 : p.length - 1)) % p.length];
        d(l), l.focus();
      }
    });
  }), k("[data-filter-photo]", e)?.addEventListener("change", (c) => {
    t.photo = c.target.checked, i();
  }), s?.addEventListener("click", () => {
    t.all = !0, i();
  }), i();
});
P("[data-product-form]").forEach((e) => {
  const t = k("[data-price]"), a = k("[name=quantity]", e), n = k("[data-atc]", e);
  if (!n) return;
  const s = k("[data-sticky]"), i = +(e.dataset.subDiscount || 0) / 100, c = () => k("[name=id]:checked", e) || k("[name=id]", e), d = () => k("[name=selling_plan]:checked", e), u = () => {
    const l = c(), h = +l.dataset.price / 100, S = l.dataset.compare ? +l.dataset.compare / 100 : null, v = d() && d().value, L = v ? h * (1 - i) : h;
    t.innerHTML = `<span>${X(L)}</span>${v || S ? `<s><span class="sr-only">Regular price </span>${X(v ? h : S)}</s>` : ""}`, n.textContent = l.dataset.available === "false" ? "Sold out" : `Add to bag · ${X(L * +a.value)}`, n.disabled = l.dataset.available === "false", P("[data-plan-price]", e).forEach((g) => {
      g.textContent = X(g.dataset.planPrice === "sub" ? h * (1 - i) : h);
    });
    const O = k("[data-stock]");
    if (O) {
      const g = +l.dataset.stock;
      O.hidden = !(g > 0 && g <= +(e.dataset.lowStock || I.lowStock || 30)), O.textContent = `Only ${g} left from this batch.`;
    }
    s && (k("[data-sticky-btn]", s).textContent = `Add · ${X(L)}`);
  };
  e.addEventListener("change", u), k(".stepper", e)?.addEventListener("click", (l) => {
    const h = l.target.closest("[data-q]");
    h && (a.value = Math.min(9, Math.max(1, +a.value + +h.dataset.q)), u());
  });
  const p = async (l) => {
    l?.preventDefault(), n.disabled = !0;
    try {
      const h = d();
      await se.add([{ variantId: +c().value, qty: +a.value, plan: h && h.value ? +h.value : null }], { label: e.dataset.title, source: "pdp", handle: e.dataset.handle, trigger: n });
    } catch (h) {
      n.textContent = h.message;
    }
    n.disabled = !1;
  };
  e.addEventListener("submit", p), s && (k("[data-sticky-btn]", s).addEventListener("click", p), new IntersectionObserver(([l]) => {
    const h = !l.isIntersecting && l.boundingClientRect.top < 0;
    s.classList.toggle("is-on", h), s.setAttribute("aria-hidden", !h), k("[data-sticky-btn]", s).tabIndex = h ? 0 : -1;
  }).observe(k("[data-buy-row]", e))), u();
  const $ = e.dataset.handle;
  $ && e.dataset.postAdd && ce[$] && !ce[$].postAdd.length && (ce[$].postAdd = e.dataset.postAdd.split(",").map((l) => l.trim())), U.recent($, k("[data-recent]"));
});
P("[data-recs-url]").forEach(async (e) => {
  const t = e.closest("[data-complete]");
  for (const a of ["complementary", "related"])
    try {
      const n = await fetch(`${e.dataset.recsUrl}&intent=${a}`).then((i) => i.ok ? i.text() : ""), s = new DOMParser().parseFromString(n, "text/html").querySelector(".complete__list");
      if (s && s.children.length) {
        e.replaceWith(s);
        return;
      }
    } catch {
    }
  t && (t.hidden = !0);
});
P("[data-eta]").forEach((e) => {
  const t = () => {
    const a = Te();
    k("[data-eta-text]", e).innerHTML = `${a.left ? `Order in the next <strong>${a.left}</strong> for dispatch today.` : `Ships ${a.ship}.`} <span class="muted">Arrives by ${a.arrive}.</span>`, P("[data-eta-date]").forEach((n) => {
      n.textContent = a.arrive;
    });
  };
  t(), setInterval(t, 6e4);
});
P("[data-quiz-root]").forEach((e) => {
  const t = JSON.parse(k("[data-quiz-products]", e).textContent), a = { "oat-milk-cleanser": ["tube", "#B9C3AE", 1, "Cleanse"], "ceramide-serum": ["dropper", "#B7C6CF", 2, "Repair"], "barrier-cream": ["jar", "#D9C7AE", 3, "Seal"], "spf-40-fluid": ["fluid", "#E8BE9C", 3, "Protect"], "overnight-mask": ["jar", "#C7BACB", 0, "Reset"], "the-routine": ["jar", "#E9DDD3", 0, "Bundle"] };
  Object.values(t.products).forEach((n) => {
    const s = a[n.handle];
    s && (n.shape || (n.shape = s[0]), n.tint || (n.tint = s[1]), n.step || (n.step = s[2]), n.stepName || (n.stepName = s[3])), n.tagline || (n.tagline = "");
  }), Qe(e, { byHandle: t.products, cart: se, money: X, routinePrice: t.routinePrice, routineCompare: t.routineCompare, url: (n) => `${I.routes?.root || "/"}products/${n}` });
});
P("[data-cart-form] .stepper").forEach((e) => e.addEventListener("click", (t) => {
  const a = t.target.closest("[data-q]");
  if (!a) return;
  const n = k("input", e);
  n.value = Math.max(0, +n.value + +a.dataset.q), e.closest("form").requestSubmit();
}));
P(".pdp__gallery").forEach((e) => {
  const t = k("[data-thumbs]", e);
  if (!t) return;
  let a = 0;
  const n = (c) => {
    const d = P("button", t);
    a = (c + d.length) % d.length, d.forEach((u, p) => {
      u.setAttribute("aria-selected", p === a), u.tabIndex = p === a ? 0 : -1;
    }), P(".slide", e).forEach((u, p) => u.classList.toggle("is-on", p === a));
  };
  t.addEventListener("click", (c) => {
    const d = c.target.closest("button");
    d && n(P("button", t).indexOf(d));
  }), t.addEventListener("keydown", (c) => {
    const d = P("button", t), u = d.indexOf(document.activeElement);
    if (["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(c.key)) {
      c.preventDefault();
      const p = (u + (c.key === "ArrowDown" || c.key === "ArrowRight" ? 1 : d.length - 1)) % d.length;
      n(p), d[p].focus();
    }
  }), k("[data-gal-prev]", e)?.addEventListener("click", () => n(a - 1)), k("[data-gal-next]", e)?.addEventListener("click", () => n(a + 1));
  const s = k(".slides", e);
  let i = null;
  s?.addEventListener("touchstart", (c) => {
    i = c.touches[0].clientX;
  }, { passive: !0 }), s?.addEventListener("touchend", (c) => {
    if (i == null) return;
    const d = c.changedTouches[0].clientX - i;
    Math.abs(d) > 40 && n(a + (d < 0 ? 1 : -1)), i = null;
  });
});
