import{s as p,d as E,f}from"./functions-Clh0mhFV.js";const d="__primeCartStore";let l;function w(){return typeof window<"u"&&window[d]?window[d]:(l||(l=E()),typeof window<"u"&&(window[d]=l),l)}function q(){const e=w();e.clear(),u(e),h(e)}function S(){document.getElementById("cart-drawer")||document.body.insertAdjacentHTML("beforeend",`
    <div class="cart-drawer" id="cart-drawer" aria-hidden="true">
      <div class="cart-drawer__overlay" data-cart-close tabindex="-1"></div>
      <aside class="cart-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
        <header class="cart-drawer__header">
          <h2 class="cart-drawer__title" id="cart-drawer-title">Shopping Cart</h2>
          <button type="button" class="btn-icon cart-drawer__close" data-cart-close aria-label="Close cart">✕</button>
        </header>
        <div class="cart-drawer__body" id="cart-drawer-items"></div>
        <footer class="cart-drawer__footer">
          <div class="cart-drawer__subtotal">
            <span>Subtotal</span>
            <strong id="cart-drawer-subtotal">$0.00</strong>
          </div>
          <a href="/cart.html" class="btn btn-primary btn-full">View Cart &amp; Checkout</a>
          <button type="button" class="btn btn-ghost btn-full" data-cart-close>Continue Shopping</button>
        </footer>
      </aside>
    </div>
  `)}function u(e){const t=e.getCount();document.querySelectorAll(".cart-count").forEach(s=>{s.textContent=t})}function L(e={}){const t=Object.entries(e);return t.length?`<ul class="cart-item__options">${t.map(([s,r])=>`<li>${s}: ${r}</li>`).join("")}</ul>`:""}function h(e){const t=document.getElementById("cart-drawer-items"),s=document.getElementById("cart-drawer-subtotal");if(!t)return;const r=e.getItems();r.length===0?t.innerHTML=`
      <div class="cart-drawer__empty">
        <p>Your cart is empty.</p>
        <a href="/business-cards.html" class="btn btn-outline">Browse Products</a>
      </div>
    `:t.innerHTML=r.map(a=>`
      <article class="cart-item" data-cart-key="${a.cartKey}">
        <div class="cart-item__thumb" aria-hidden="true">${a.thumb||"📇"}</div>
        <div class="cart-item__details">
          <a href="${a.url||"#"}" class="cart-item__name">${a.name}</a>
          ${L(a.options)}
          <div class="cart-item__meta">
            <span>Qty: ${a.quantity}${a.unitLabel?` ${a.unitLabel}`:""}</span>
            <span>${f(a.lineTotal??a.price)}</span>
          </div>
        </div>
        <button type="button" class="cart-item__remove" data-cart-remove="${a.cartKey}" aria-label="Remove ${a.name}">✕</button>
      </article>
    `).join(""),s&&(s.textContent=f(e.getSubtotal())),t.querySelectorAll("[data-cart-remove]").forEach(a=>{a.addEventListener("click",()=>{e.remove(a.dataset.cartRemove),p("Item removed from cart","info")})})}function y(){const e=document.getElementById("cart-drawer");e&&(e.classList.add("is-open"),e.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden")}function m(){const e=document.getElementById("cart-drawer");e&&(e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.body.style.overflow="")}function C(){const e=document.getElementById("cart-drawer");!e||e.dataset.eventsBound==="true"||(e.dataset.eventsBound="true",e.addEventListener("click",t=>{t.target.closest("[data-cart-close]")&&(t.preventDefault(),m())}),document.addEventListener("keydown",t=>{t.key==="Escape"&&e.classList.contains("is-open")&&m()}))}function R({openOnAdd:e=!0}={}){const t=w();return S(),C(),u(t),t.subscribe(()=>{u(t),h(t)}),h(t),document.querySelectorAll(".cart-btn").forEach(s=>{s.addEventListener("click",r=>{r.preventDefault(),y()})}),{cart:t,addItem(s,{openDrawer:r=e}={}){t.add(s),p(`${s.name} added to cart`,"success"),r&&y()}}}const o=[{title:"Business Cards",category:"Printing",href:"/business-cards.html",keywords:["business card","cards","cardstock"]},{title:"Flyers",category:"Printing",href:"/flyers.html",keywords:["flyer","brochure","promotional","handout"]},{title:"Posters",category:"Printing",href:"/posters.html",keywords:["poster","large format","print"]},{title:"Get a Quote",category:"Order",href:"/services.html#quote-form",keywords:["quote","estimate","pricing","order","start"]},{title:"Services",category:"Pages",href:"/services.html",keywords:["services","signage","printing","wraps"]},{title:"Contact Us",category:"Pages",href:"/contact.html",keywords:["contact","support","help","email","phone"]},{title:"Shopping Cart",category:"Pages",href:"/cart.html",keywords:["cart","checkout","bag"]},{title:"Signs",category:"Signs & Banners",href:"/services.html#sign-fabrication",keywords:["sign","storefront","marquee","neon"]},{title:"Awnings",category:"Signs & Banners",href:"/services.html#sign-fabrication",keywords:["awning","canopy"]},{title:"Window Wrap",category:"Signs & Banners",href:"/services.html#sign-fabrication",keywords:["window","wrap","decal"]},{title:"Aluminum Signs",category:"Signs & Banners",href:"/services.html#sign-fabrication",keywords:["aluminum","metal","durable"]},{title:"Vinyl Banners",category:"Vinyl",href:"/services.html#large-format-printing",keywords:["vinyl","banner","outdoor"]},{title:"Vinyl Lettering",category:"Vinyl",href:"/services.html#large-format-printing",keywords:["lettering","text","cut vinyl"]},{title:"Window Decals",category:"Vinyl",href:"/services.html#large-format-printing",keywords:["window decal","sticker"]},{title:"Wall Decals",category:"Vinyl",href:"/services.html#large-format-printing",keywords:["wall","decal","interior"]},{title:"Vehicle Lettering",category:"Vinyl",href:"/services.html#vehicle-wraps",keywords:["vehicle","lettering","fleet"]},{title:"Brochures",category:"Printing",href:"/services.html#digital-printing",keywords:["brochure","tri-fold","marketing"]},{title:"Postcards",category:"Printing",href:"/services.html#digital-printing",keywords:["postcard","mailer","direct mail"]},{title:"Letterhead",category:"Printing",href:"/services.html#digital-printing",keywords:["letterhead","stationery"]},{title:"Full Vehicle Wrap",category:"Vehicle Wraps",href:"/services.html#vehicle-wraps",keywords:["wrap","full wrap","car","truck"]},{title:"Partial Wrap",category:"Vehicle Wraps",href:"/services.html#vehicle-wraps",keywords:["partial wrap","graphics"]},{title:"Fleet Graphics",category:"Vehicle Wraps",href:"/services.html#vehicle-wraps",keywords:["fleet","commercial","van"]},{title:"Event Signage",category:"Signs & Banners",href:"/services.html#event-signage",keywords:["event","trade show","booth"]},{title:"Architectural Signage",category:"Signs & Banners",href:"/services.html#architectural-signage",keywords:["architectural","building","wayfinding"]}],B=[o[0],o[1],o[2],o[3]];function v(e){return e.trim().toLowerCase()}function A(e,t){if(!t)return!0;const s=[e.title,e.category,...e.keywords||[]].join(" ").toLowerCase();return t.split(/\s+/).every(r=>s.includes(r))}function I(e){const t=v(e);return t?o.filter(s=>A(s,t)).slice(0,8):B}function $(){document.getElementById("site-search")||document.body.insertAdjacentHTML("beforeend",`
    <div class="site-search" id="site-search" aria-hidden="true">
      <div class="site-search__overlay" data-search-close tabindex="-1"></div>
      <div class="site-search__panel" role="dialog" aria-modal="true" aria-label="Site search">
        <header class="site-search__header">
          <label class="site-search__field" for="site-search-input">
            <span class="site-search__icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              id="site-search-input"
              class="site-search__input"
              placeholder="Search products, services, and pages…"
              autocomplete="off"
              spellcheck="false"
            />
          </label>
          <button type="button" class="btn-icon site-search__close" data-search-close aria-label="Close search">✕</button>
        </header>
        <div class="site-search__body">
          <p class="site-search__hint" id="site-search-hint">Popular searches</p>
          <ul class="site-search__results" id="site-search-results" role="listbox" aria-label="Search results"></ul>
          <p class="site-search__empty" id="site-search-empty" hidden>No results found. Try “flyers”, “signs”, or “quote”.</p>
        </div>
      </div>
    </div>
  `)}function b(e){const t=document.getElementById("site-search-results"),s=document.getElementById("site-search-hint"),r=document.getElementById("site-search-empty");if(!t||!s||!r)return;const a=I(e),i=v(e).length>0;s.textContent=i?"Results":"Popular searches",r.hidden=a.length>0,t.hidden=a.length===0,t.innerHTML=a.map((n,k)=>`
    <li>
      <a
        href="${n.href}"
        class="site-search__result${k===0?" is-active":""}"
        role="option"
        data-search-result
      >
        <span class="site-search__result-title">${n.title}</span>
        <span class="site-search__result-category">${n.category}</span>
      </a>
    </li>
  `).join("")}function P(){return document.querySelector("[data-search-result].is-active")}function g(e){var a;const t=[...document.querySelectorAll("[data-search-result]")];if(!t.length)return;const s=t.findIndex(i=>i.classList.contains("is-active"));let r=s;e==="first"?r=0:e==="last"?r=t.length-1:typeof e=="number"?r=e:e==="next"?r=Math.min(t.length-1,s+1):e==="prev"&&(r=Math.max(0,s-1)),t.forEach((i,n)=>i.classList.toggle("is-active",n===r)),(a=t[r])==null||a.scrollIntoView({block:"nearest"})}function _(){const e=document.getElementById("site-search"),t=document.getElementById("site-search-input");!e||!t||(e.classList.add("is-open"),e.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden",t.value="",b(""),requestAnimationFrame(()=>t.focus()))}function c(){const e=document.getElementById("site-search");e&&(e.classList.remove("is-open"),e.setAttribute("aria-hidden","true"),document.body.style.overflow="")}function D(){var s;const e=document.getElementById("site-search"),t=document.getElementById("site-search-input");!e||!t||(e.querySelectorAll("[data-search-close]").forEach(r=>{r.addEventListener("click",c)}),t.addEventListener("input",()=>{b(t.value)}),t.addEventListener("keydown",r=>{var a;r.key==="ArrowDown"?(r.preventDefault(),g("next")):r.key==="ArrowUp"?(r.preventDefault(),g("prev")):r.key==="Enter"?(r.preventDefault(),(a=P())==null||a.click()):r.key==="Escape"&&c()}),e.addEventListener("mousemove",r=>{const a=r.target.closest("[data-search-result]");a&&document.querySelectorAll("[data-search-result]").forEach(i=>{i.classList.toggle("is-active",i===a)})}),(s=e.querySelector(".site-search__body"))==null||s.addEventListener("click",r=>{r.target.closest("[data-search-result]")&&c()}),document.addEventListener("keydown",r=>{r.key==="Escape"&&e.classList.contains("is-open")&&c(),(r.metaKey||r.ctrlKey)&&r.key.toLowerCase()==="k"&&(r.preventDefault(),e.classList.contains("is-open")?c():_())}))}function M(){$(),D(),document.querySelectorAll("[data-search-open]").forEach(e=>{e.addEventListener("click",t=>{t.preventDefault(),_()})})}export{M as a,q as c,w as g,R as i};
