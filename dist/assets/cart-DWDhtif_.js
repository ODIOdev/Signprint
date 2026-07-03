import{i as f,a as v,s,f as l}from"./functions-Clh0mhFV.js";/* empty css                   */import{i as b,a as h,g as E,c as I}from"./search-ui-Ccncv9ZK.js";f();document.getElementById("site-header");const m=document.getElementById("menu-toggle"),u=document.getElementById("mobile-drawer"),_=document.getElementById("mobile-overlay");m&&u&&v(m,u,_);b({openOnAdd:!1});h();const t=E(),a=document.getElementById("cart-page-items"),c=document.getElementById("cart-page-subtotal"),i=document.getElementById("cart-page-empty"),o=document.getElementById("cart-page-layout");function $(r={}){const e=Object.entries(r);return e.length?`<ul class="cart-item__options">${e.map(([n,p])=>`<li>${n}: ${p}</li>`).join("")}</ul>`:""}function d(){const r=t.getItems();if(r.length===0){a&&(a.innerHTML=""),c&&(c.textContent=l(0)),o&&(o.hidden=!0),i&&(i.hidden=!1);return}o&&(o.hidden=!1),i&&(i.hidden=!0),a&&(a.innerHTML=r.map(e=>`
      <article class="cart-page-item" data-cart-key="${e.cartKey}">
        <div class="cart-page-item__thumb">${e.thumb||"📇"}</div>
        <div class="cart-page-item__info">
          <a href="${e.url||"#"}" class="cart-page-item__name">${e.name}</a>
          ${$(e.options)}
        </div>
        <div class="cart-page-item__qty">
          <label class="visually-hidden" for="qty-${e.cartKey}">Quantity</label>
          <input type="number" id="qty-${e.cartKey}" class="cart-page-item__qty-input" value="${e.quantity}" min="1" step="${e.qtyStep||1}" data-cart-qty="${e.cartKey}" />
        </div>
        <div class="cart-page-item__price">${l(e.lineTotal??e.price)}</div>
        <button type="button" class="cart-page-item__remove" data-cart-remove="${e.cartKey}" aria-label="Remove">Remove</button>
      </article>
    `).join(""),a.querySelectorAll("[data-cart-remove]").forEach(e=>{e.addEventListener("click",()=>{t.remove(e.dataset.cartRemove),s("Item removed","info")})}),a.querySelectorAll("[data-cart-qty]").forEach(e=>{e.addEventListener("change",()=>{const n=Math.max(1,parseInt(e.value,10)||1);e.value=n,t.updateQuantity(e.dataset.cartQty,n)})})),c&&(c.textContent=l(t.getSubtotal()))}var y;(y=document.getElementById("cart-checkout-btn"))==null||y.addEventListener("click",()=>{if(t.getItems().length===0){s("Your cart is empty","error");return}s("Checkout coming soon — your cart has been saved.","success")});var g;(g=document.getElementById("cart-clear-btn"))==null||g.addEventListener("click",()=>{t.getItems().length!==0&&(I(),d(),s("Cart cleared","info"))});t.subscribe(d);d();
