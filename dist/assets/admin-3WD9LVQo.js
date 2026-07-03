import{s as v,f as D}from"./functions-Clh0mhFV.js";const W="primeAdminData",w=["pending","in-production","ready","shipped","completed"],Z=["pending","label-created","in-transit","delivered"];function he(e){return`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`}function me(){return{clients:[{id:"cli-001",name:"Maria Lopez",company:"Fat Taco",email:"maria@fattaco.com",phone:"(718) 555-0142",createdAt:"2026-06-12"},{id:"cli-002",name:"James Chen",company:"Neon Ice Cream",email:"james@neonicecream.nyc",phone:"(347) 555-0198",createdAt:"2026-06-18"},{id:"cli-003",name:"Sarah Williams",company:"Garage Auto Repair",email:"sarah@garageauto.com",phone:"(929) 555-0111",createdAt:"2026-06-22"}],orders:[{id:"ord-1042",clientId:"cli-001",product:"Custom Marquee Sign",quantity:1,total:2450,status:"in-production",notes:"Channel letters, warm white LEDs",createdAt:"2026-06-28",dueDate:"2026-07-10"},{id:"ord-1043",clientId:"cli-002",product:"Business Cards",quantity:500,total:89,status:"ready",notes:"16pt matte, double-sided",createdAt:"2026-06-30",dueDate:"2026-07-05"},{id:"ord-1044",clientId:"cli-003",product:"Vehicle Wrap — Partial",quantity:1,total:1800,status:"pending",notes:"White van, logo on both sides",createdAt:"2026-07-01",dueDate:"2026-07-15"},{id:"ord-1045",clientId:"cli-001",product:"Flyers",quantity:1e3,total:165,status:"shipped",notes:"8.5×11, full color both sides",createdAt:"2026-06-20",dueDate:"2026-06-27"}],shipments:[{id:"shp-301",orderId:"ord-1045",clientId:"cli-001",carrier:"UPS",service:"Ground",rate:14.2,tracking:"1Z999AA10123456784",status:"in-transit",shipDate:"2026-06-26",address:"84-02 Roosevelt Ave, Jackson Heights, NY 11372"},{id:"shp-302",orderId:"ord-1043",clientId:"cli-002",carrier:"Local Pickup",service:"Will Call",rate:0,tracking:"",status:"pending",shipDate:"",address:"142 Steinway St, Astoria, NY 11105"}],messages:[{id:"msg-001",clientId:"cli-001",name:"Maria Lopez",email:"maria@fattaco.com",phone:"(718) 555-0142",body:"Hi — can you confirm the install date for our marquee sign? We need it up before the July 15 opening.",read:!1,createdAt:"2026-07-02"},{id:"msg-002",clientId:"cli-002",name:"James Chen",email:"james@neonicecream.nyc",phone:"(347) 555-0198",body:"Business cards look great in the proof. Please proceed with the full run of 500. Can we pick up Friday?",read:!1,createdAt:"2026-07-01"},{id:"msg-003",clientId:"cli-003",name:"Sarah Williams",email:"sarah@garageauto.com",phone:"",body:"Looking for a quote on a partial wrap for our white Ford Transit. Logo files attached on last email.",read:!0,createdAt:"2026-06-29"},{id:"msg-004",clientId:null,name:"Alex Rivera",email:"alex@brooklynprint.co",phone:"(646) 555-0188",body:"Do you offer same-day flyer printing for 200 copies? Need 8.5×11 full color by tomorrow noon.",read:!0,createdAt:"2026-06-27"}],channels:{whatsapp:{connected:!1,lastSync:null,apiKey:""},email:{connected:!0,lastSync:"2026-07-02T09:00:00",apiKey:""},sms:{connected:!1,lastSync:null,apiKey:""},internal:{connected:!0,lastSync:"2026-07-03T14:30:00",apiKey:""}}}}function Ye(){return me().messages}function Ze(){return me().channels}function Ke(){try{const t=localStorage.getItem(W);if(t){const s=JSON.parse(t);let a=!1;return Array.isArray(s.messages)||(s.messages=Ye(),a=!0),s.channels||(s.channels=Ze(),a=!0),a&&localStorage.setItem(W,JSON.stringify(s)),s}}catch{}const e=me();return localStorage.setItem(W,JSON.stringify(e)),e}let d=Ke();const ie=new Set;function y(){localStorage.setItem(W,JSON.stringify(d)),ie.forEach(e=>e(d))}function Ve(e){return ie.add(e),()=>ie.delete(e)}function V(){return[...d.clients]}function ge(e){return d.clients.find(t=>t.id===e)||null}function Je(e){const t={id:he("cli"),createdAt:new Date().toISOString().slice(0,10),...e};return d.clients.unshift(t),y(),t}function Qe(e){d.clients=d.clients.filter(t=>t.id!==e),y()}function L(){return[...d.orders]}function Xe(e){const t={id:he("ord"),status:"pending",createdAt:new Date().toISOString().slice(0,10),...e};return d.orders.unshift(t),y(),t}function Le(e,t){const s=d.orders.findIndex(a=>a.id===e);return s===-1?null:(d.orders[s]={...d.orders[s],...t},y(),d.orders[s])}function et(e){d.orders=d.orders.filter(t=>t.id!==e),d.shipments=d.shipments.filter(t=>t.orderId!==e),y()}function ke(){return[...d.shipments]}function tt(e){const t={id:he("shp"),status:"pending",shipDate:"",tracking:"",...e};if(d.shipments.unshift(t),t.orderId){const s=d.orders.find(a=>a.id===t.orderId);s&&s.status==="ready"&&(s.status="shipped")}return y(),t}function st(e,t){const s=d.shipments.findIndex(a=>a.id===e);return s===-1?null:(d.shipments[s]={...d.shipments[s],...t},y(),d.shipments[s])}function at(e){d.shipments=d.shipments.filter(t=>t.id!==e),y()}function nt(){return[...d.messages||[]].sort((e,t)=>t.createdAt.localeCompare(e.createdAt))}function Be(e){return(d.messages||[]).find(t=>t.id===e)||null}function Ce(){return(d.messages||[]).filter(e=>!e.read).length}function it(e){const t=Be(e);return!t||t.read||(t.read=!0,y()),t}function lt(e){d.messages=(d.messages||[]).filter(t=>t.id!==e),y()}function xe(e){return d.channels[e]?{...d.channels[e]}:null}function rt(e,t){return d.channels[e]?(d.channels[e]={...d.channels[e],connected:t,lastSync:t?new Date().toISOString():null},y(),d.channels[e]):null}function ot(e,t){return d.channels[e]?(d.channels[e]={...d.channels[e],...t},y(),d.channels[e]):null}function dt(){const e=d.orders,t=d.shipments,s=e.filter(a=>a.status!=="pending").reduce((a,n)=>a+(n.total||0),0);return{openOrders:e.filter(a=>!["completed","shipped"].includes(a.status)).length,clients:d.clients.length,inTransit:t.filter(a=>a.status==="in-transit").length,unreadMessages:Ce(),revenue:s,totalOrders:e.length,activeShipments:t.filter(a=>a.status!=="delivered").length}}function ct(){const e=Object.fromEntries(w.map(i=>[i,0]));d.orders.forEach(i=>{e[i.status]=(e[i.status]||0)+1});const t=Object.fromEntries(Z.map(i=>[i,0]));d.shipments.forEach(i=>{t[i.status]=(t[i.status]||0)+1});const s=new Date,a=d.orders.filter(i=>{if(!i.dueDate||["completed","shipped"].includes(i.status))return!1;const o=(new Date(`${i.dueDate}T12:00:00`)-s)/864e5;return o>=0&&o<=7}).length,n=w.map(i=>({status:i,value:d.orders.filter(l=>l.status===i).reduce((l,o)=>l+(o.total||0),0)}));return{orderByStatus:e,shipByStatus:t,dueSoon:a,revenueByStatus:n}}function J(e=""){const t=[];for(let s=0;s<64;s+=1){const a=1+s%4+(e.charCodeAt(s%e.length)||0)%2,n=28+s%7*5;t.push(`<span style="width:${a}px;height:${n}px"></span>`)}return`<div class="slabel__barcode">${t.join("")}</div>`}function pt(e){const t=String(e.zip||"").replace(/\D/g,"").slice(0,5);return t.length<5?"—":`${e.state||"NY"} ${t.slice(0,3)} ${t.slice(3)}`}function ut(e,t,s){const a=s.getStudioAddress(),n=s.parseShipToAddress(),i=s.getPackageSummary(s.getPackageInputs()),l=s.getShippingZone(s.getPackageInputs().zipTo),o=e.shipDate||new Date().toISOString().slice(0,10),c=new Date(`${o}T12:00:00`).toLocaleDateString("en-US",{month:"2-digit",day:"2-digit",year:"numeric"});return{from:a,to:n,zone:l,weight:Number(e.weightLbs||i.billableWeight).toFixed(1),price:Number(e.rate||t.price).toFixed(2),formattedDate:c,tracking:e.tracking,service:t.service,orderId:e.orderId,meta:s.CARRIER_META[t.carrier],routing:pt(n)}}function ht(e){return`
    <div class="slabel slabel--ups" id="ship-label-print-area">
      <div class="slabel-ups__top">
        <img class="slabel-ups__logo" src="${e.meta.logo}" alt="UPS" />
        <div class="slabel-ups__service">${e.service.toUpperCase()}</div>
      </div>
      <div class="slabel-ups__routing">${e.routing}</div>
      <div class="slabel-ups__ship">
        <div class="slabel-ups__ship-label">SHIP TO:</div>
        <div class="slabel-ups__name">${e.to.name||"RECIPIENT"}</div>
        <div class="slabel-ups__line">${e.to.line1||"—"}</div>
        <div class="slabel-ups__line slabel-ups__line--city">${e.to.cityLine||"—"}</div>
      </div>
      <div class="slabel-ups__meta-row">
        <span>WT: ${e.weight} LBS</span>
        <span>${e.formattedDate}</span>
        <span>ZONE ${e.zone||"—"}</span>
      </div>
      ${J(e.tracking)}
      <div class="slabel-ups__tracking">
        <span class="slabel-ups__tracking-label">TRACKING #:</span>
        <span class="slabel-ups__tracking-num">${e.tracking}</span>
      </div>
      <div class="slabel-ups__from">
        <span>FROM:</span> ${e.from.name}, ${e.from.line1}, ${e.from.city}, ${e.from.state} ${e.from.zip}
      </div>
      <div class="slabel-ups__ref">REF: ${e.orderId} · POSTAGE $${e.price}</div>
    </div>
  `}function $e(e){return`
    <div class="slabel slabel--fedex" id="ship-label-print-area">
      <div class="slabel-fedex__brand">
        <img class="slabel-fedex__logo" src="${e.meta.logo}" alt="FedEx" />
        <div class="slabel-fedex__service">${e.service.toUpperCase()}</div>
      </div>
      <div class="slabel-fedex__billing">BILL SENDER · SHP#: ${e.orderId.replace(/\D/g,"").slice(0,8)||"00000000"}</div>
      <div class="slabel-fedex__ship">
        <div class="slabel-fedex__ship-label">TO</div>
        <div class="slabel-fedex__name">${e.to.name||"RECIPIENT"}</div>
        <div class="slabel-fedex__line">${e.to.line1||"—"}</div>
        <div class="slabel-fedex__line slabel-fedex__line--city">${e.to.cityLine||"—"}</div>
      </div>
      <div class="slabel-fedex__grid">
        <div><span>TRK#</span><strong>${e.tracking}</strong></div>
        <div><span>WT</span><strong>${e.weight} LB</strong></div>
        <div><span>DATE</span><strong>${e.formattedDate}</strong></div>
        <div><span>AMT</span><strong>$${e.price}</strong></div>
      </div>
      ${J(e.tracking)}
      <div class="slabel-fedex__from">
        FROM: ${e.from.name} · ${e.from.line1} · ${e.from.city}, ${e.from.state} ${e.from.zip}
      </div>
    </div>
  `}function mt(e){return`
    <div class="slabel slabel--usps" id="ship-label-print-area">
      <div class="slabel-usps__banner">${e.service.toUpperCase().includes("EXPRESS")?"PRIORITY MAIL EXPRESS":e.service.toUpperCase().includes("PRIORITY")?"PRIORITY MAIL":"USPS GROUND ADVANTAGE"}</div>
      <div class="slabel-usps__head">
        <img class="slabel-usps__logo" src="${e.meta.logo}" alt="USPS" />
        <div class="slabel-usps__postage">US POSTAGE PAID<br />${e.formattedDate}</div>
      </div>
      <div class="slabel-usps__ship">
        <div class="slabel-usps__ship-label">DELIVER TO:</div>
        <div class="slabel-usps__name">${e.to.name||"RECIPIENT"}</div>
        <div class="slabel-usps__line">${e.to.line1||"—"}</div>
        <div class="slabel-usps__line slabel-usps__line--city">${e.to.cityLine||"—"}</div>
      </div>
      <div class="slabel-usps__details">
        <span>W ${e.weight} LB</span>
        <span>ZONE ${e.zone||"—"}</span>
        <span>$${e.price}</span>
      </div>
      ${J(e.tracking)}
      <div class="slabel-usps__tracking">${e.tracking}</div>
      <div class="slabel-usps__from">
        RETURN ADDRESS: ${e.from.name}, ${e.from.line1}, ${e.from.city}, ${e.from.state} ${e.from.zip}
      </div>
    </div>
  `}function gt(e){return`
    <div class="slabel slabel--dhl" id="ship-label-print-area">
      <div class="slabel-dhl__head">
        <img class="slabel-dhl__logo" src="${e.meta.logo}" alt="DHL" />
        <div class="slabel-dhl__service">${e.service.toUpperCase()}</div>
      </div>
      <div class="slabel-dhl__waybill">
        <span>Waybill</span>
        <strong>${e.tracking}</strong>
      </div>
      <div class="slabel-dhl__cols">
        <div class="slabel-dhl__col">
          <span class="slabel-dhl__col-label">From</span>
          <strong>${e.from.name}</strong>
          <span>${e.from.line1}</span>
          <span>${e.from.city}, ${e.from.state} ${e.from.zip}</span>
        </div>
        <div class="slabel-dhl__col slabel-dhl__col--to">
          <span class="slabel-dhl__col-label">To</span>
          <strong>${e.to.name||"Recipient"}</strong>
          <span>${e.to.line1||"—"}</span>
          <span>${e.to.cityLine||"—"}</span>
        </div>
      </div>
      <div class="slabel-dhl__meta">
        <span>Weight: ${e.weight} kg/lb</span>
        <span>Date: ${e.formattedDate}</span>
        <span>Ref: ${e.orderId}</span>
        <span>Charges: $${e.price}</span>
      </div>
      ${J(e.tracking)}
      <div class="slabel-dhl__footer">DHL Express · ${e.routing}</div>
    </div>
  `}function _t(e,t,s){const a=ut(e,t,s);switch(t.carrier){case"UPS":return ht(a);case"FedEx":return $e(a);case"USPS":return mt(a);case"DHL":return gt(a);default:return $e(a)}}const ft=`
  @page { size: 4in 6in; margin: 0; }
  body { font-family: Arial, Helvetica, sans-serif; margin: 0; padding: 0; color: #000; background: #fff; }
  .slabel { width: 4in; min-height: 6in; box-sizing: border-box; border: 2px solid #000; background: #fff; font-size: 9px; line-height: 1.25; }
  .slabel__barcode { display: flex; align-items: flex-end; justify-content: center; gap: 0; height: 0.85in; margin: 0.12in 0.1in; padding: 0.06in; border: 1px solid #000; background: #fff; overflow: hidden; }
  .slabel__barcode span { display: block; background: #000; flex-shrink: 0; }

  .slabel--ups { border-color: #000; }
  .slabel-ups__top { display: flex; align-items: center; justify-content: space-between; padding: 0.1in 0.12in; background: #351c15; color: #ffb500; }
  .slabel-ups__logo { height: 0.35in; width: auto; }
  .slabel-ups__service { font-size: 14px; font-weight: 800; letter-spacing: 0.04em; color: #ffb500; }
  .slabel-ups__routing { padding: 0.08in 0.12in; font-size: 22px; font-weight: 900; letter-spacing: 0.06em; border-bottom: 2px solid #000; }
  .slabel-ups__ship { padding: 0.12in; border-bottom: 1px solid #000; }
  .slabel-ups__ship-label { font-size: 10px; font-weight: 700; margin-bottom: 0.04in; }
  .slabel-ups__name { font-size: 16px; font-weight: 800; line-height: 1.15; margin-bottom: 0.04in; }
  .slabel-ups__line { font-size: 13px; font-weight: 600; }
  .slabel-ups__line--city { font-size: 15px; font-weight: 800; margin-top: 0.03in; }
  .slabel-ups__meta-row { display: flex; justify-content: space-between; padding: 0.06in 0.12in; font-size: 8px; font-weight: 700; border-bottom: 1px solid #ccc; }
  .slabel-ups__tracking { padding: 0.08in 0.12in; text-align: center; }
  .slabel-ups__tracking-label { font-size: 8px; font-weight: 700; margin-right: 0.06in; }
  .slabel-ups__tracking-num { font-size: 12px; font-weight: 800; font-family: ui-monospace, monospace; letter-spacing: 0.04em; }
  .slabel-ups__from { padding: 0.06in 0.12in; font-size: 7px; border-top: 1px solid #ccc; }
  .slabel-ups__ref { padding: 0.04in 0.12in 0.1in; font-size: 7px; font-weight: 700; }

  .slabel-fedex__brand { display: flex; align-items: center; justify-content: space-between; padding: 0.1in 0.12in 0.06in; border-bottom: 3px solid #4d148c; }
  .slabel-fedex__logo { height: 0.28in; width: auto; }
  .slabel-fedex__service { font-size: 13px; font-weight: 800; color: #4d148c; letter-spacing: 0.03em; }
  .slabel-fedex__billing { padding: 0.05in 0.12in; font-size: 7px; font-weight: 700; background: #f3f3f3; border-bottom: 1px solid #000; }
  .slabel-fedex__ship { padding: 0.12in; min-height: 1.35in; border-bottom: 2px solid #000; }
  .slabel-fedex__ship-label { font-size: 9px; font-weight: 800; color: #ff6600; margin-bottom: 0.05in; }
  .slabel-fedex__name { font-size: 15px; font-weight: 800; margin-bottom: 0.04in; }
  .slabel-fedex__line { font-size: 12px; font-weight: 600; }
  .slabel-fedex__line--city { font-size: 14px; font-weight: 800; margin-top: 0.03in; }
  .slabel-fedex__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0.04in; padding: 0.08in 0.12in; font-size: 8px; border-bottom: 1px solid #ccc; }
  .slabel-fedex__grid span { display: block; font-weight: 700; color: #666; }
  .slabel-fedex__grid strong { font-size: 9px; font-family: ui-monospace, monospace; }
  .slabel-fedex__from { padding: 0.06in 0.12in 0.1in; font-size: 7px; }

  .slabel-usps__banner { padding: 0.08in 0.12in; font-size: 12px; font-weight: 800; letter-spacing: 0.08em; text-align: center; color: #fff; background: #004b87; }
  .slabel-usps__head { display: flex; align-items: center; justify-content: space-between; padding: 0.08in 0.12in; border-bottom: 2px solid #004b87; }
  .slabel-usps__logo { height: 0.22in; width: auto; filter: none; }
  .slabel-usps__postage { font-size: 7px; font-weight: 800; text-align: right; line-height: 1.35; color: #004b87; }
  .slabel-usps__ship { padding: 0.12in; border-bottom: 1px solid #000; min-height: 1.3in; }
  .slabel-usps__ship-label { font-size: 9px; font-weight: 800; margin-bottom: 0.05in; }
  .slabel-usps__name { font-size: 14px; font-weight: 800; margin-bottom: 0.04in; }
  .slabel-usps__line { font-size: 12px; font-weight: 600; }
  .slabel-usps__line--city { font-size: 14px; font-weight: 800; margin-top: 0.03in; }
  .slabel-usps__details { display: flex; justify-content: space-between; padding: 0.06in 0.12in; font-size: 8px; font-weight: 700; border-bottom: 1px solid #ccc; }
  .slabel-usps__tracking { padding: 0.06in 0.12in; text-align: center; font-size: 11px; font-weight: 800; font-family: ui-monospace, monospace; letter-spacing: 0.06em; }
  .slabel-usps__from { padding: 0.06in 0.12in 0.1in; font-size: 6.5px; border-top: 1px solid #ccc; }

  .slabel-dhl__head { display: flex; align-items: center; justify-content: space-between; padding: 0.1in 0.12in; background: #d40511; color: #ffcc00; }
  .slabel-dhl__logo { height: 0.24in; width: auto; }
  .slabel-dhl__service { font-size: 11px; font-weight: 800; letter-spacing: 0.04em; color: #ffcc00; }
  .slabel-dhl__waybill { display: flex; justify-content: space-between; align-items: baseline; padding: 0.08in 0.12in; font-size: 8px; border-bottom: 2px solid #d40511; }
  .slabel-dhl__waybill strong { font-size: 12px; font-family: ui-monospace, monospace; letter-spacing: 0.05em; }
  .slabel-dhl__cols { display: grid; grid-template-columns: 1fr 1fr; gap: 0.08in; padding: 0.1in 0.12in; border-bottom: 1px solid #ccc; }
  .slabel-dhl__col { font-size: 8px; line-height: 1.35; }
  .slabel-dhl__col-label { display: block; font-size: 7px; font-weight: 800; text-transform: uppercase; margin-bottom: 0.03in; color: #666; }
  .slabel-dhl__col strong { display: block; font-size: 9px; margin-bottom: 0.02in; }
  .slabel-dhl__col span { display: block; }
  .slabel-dhl__col--to strong { font-size: 10px; }
  .slabel-dhl__meta { display: grid; grid-template-columns: 1fr 1fr; gap: 0.03in; padding: 0.06in 0.12in; font-size: 7px; font-weight: 700; border-bottom: 1px solid #ccc; }
  .slabel-dhl__footer { padding: 0.06in 0.12in 0.1in; font-size: 8px; font-weight: 800; color: #d40511; text-align: center; }
`;function bt(e,{origin:t=""}={}){const s=t||(typeof window<"u"?window.location.origin:""),a=s?e.replace(/\ssrc="\/assets\//g,` src="${s}/assets/`):e;return`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Shipping Label</title>
    <style>${ft}</style>
  </head>
  <body>${a}
    <script>
      window.addEventListener('load', function () {
        setTimeout(function () { window.print(); }, 500);
      });
    <\/script>
  </body>
</html>`}const vt={name:"PRIME Studio",line1:"84-02 Roosevelt Ave",city:"Jackson Heights",state:"NY",zip:"11372"},H={UPS:{label:"UPS",color:"#351C15",accent:"#FFB500",logo:"/assets/carriers/ups.svg",logoH:28},FedEx:{label:"FedEx",color:"#4D148C",accent:"#FF6600",logo:"/assets/carriers/fedex.svg",logoH:18},USPS:{label:"USPS",color:"#333366",accent:"#004B87",logo:"/assets/carriers/usps.svg",logoH:14},DHL:{label:"DHL",color:"#D40511",accent:"#FFCC00",logo:"/assets/carriers/dhl.svg",logoH:16}},$=["UPS","FedEx","USPS","DHL"],Te={UPS:[{id:"ups-ground",service:"Ground",eta:"3–5 business days",base:11.2,speed:4},{id:"ups-3day",service:"3 Day Select",eta:"3 business days",base:18.5,speed:3},{id:"ups-2day",service:"2nd Day Air",eta:"2 business days",base:26.4,speed:2},{id:"ups-next",service:"Next Day Air",eta:"1 business day",base:44.9,speed:1}],FedEx:[{id:"fedex-ground",service:"Ground",eta:"3–5 business days",base:10.8,speed:4},{id:"fedex-express",service:"Express Saver",eta:"3 business days",base:19.2,speed:3},{id:"fedex-2day",service:"2Day",eta:"2 business days",base:27.6,speed:2},{id:"fedex-overnight",service:"Priority Overnight",eta:"1 business day",base:46.5,speed:1}],USPS:[{id:"usps-ground",service:"Ground Advantage",eta:"2–5 business days",base:8.4,speed:4},{id:"usps-priority",service:"Priority Mail",eta:"1–3 business days",base:12.6,speed:2},{id:"usps-express",service:"Priority Mail Express",eta:"1–2 business days",base:32.8,speed:1}],DHL:[{id:"dhl-economy",service:"Economy Select",eta:"4–6 business days",base:14.5,speed:5},{id:"dhl-express",service:"Express Worldwide",eta:"2–3 business days",base:29.9,speed:2},{id:"dhl-express12",service:"Express 12:00",eta:"Next day by noon",base:52,speed:1}]},Ae=[{id:"cards",label:"Business cards",weight:1,length:10,width:8,height:2,zip:"11105",city:"Astoria",state:"NY",line1:"142 Steinway St",name:"Neon Ice Cream"},{id:"flyers",label:"Flyer box",weight:3,length:12,width:9,height:4,zip:"11372",city:"Jackson Heights",state:"NY",line1:"84-02 Roosevelt Ave",name:"Fat Taco"},{id:"sign",label:"Sign package",weight:12,length:24,width:18,height:6,zip:"10001",city:"New York",state:"NY",line1:"350 5th Ave",name:"Retail Client"},{id:"vinyl",label:"Vinyl roll",weight:8,length:36,width:6,height:6,zip:"11201",city:"Brooklyn",state:"NY",line1:"45 Main St",name:"Garage Auto Repair"}];function yt(e,t,s){return e*t*s/139}function Me(e){const t=String(e||"").replace(/\D/g,"");return t?t.split("").reduce((s,a)=>s+Number(a),0)/t.length:1}function Q(e){return String(e||"").replace(/\D/g,"").length<5?null:Math.min(8,Math.max(2,Math.round(Me(e)*4+3)))}function R({weightLbs:e,lengthIn:t,widthIn:s,heightIn:a}){const n=Math.max(.1,Number(e)||1),i=Math.max(1,Number(t)||12),l=Math.max(1,Number(s)||10),o=Math.max(1,Number(a)||4),c=yt(i,l,o),r=Math.max(n,c);return{actualWeight:n,dimensional:c,billableWeight:r,usesDimWeight:c>n,cubicFt:Math.round(i*l*o/1728*100)/100}}function $t({weightLbs:e,lengthIn:t,widthIn:s,heightIn:a,zipTo:n}){const i=R({weightLbs:e,lengthIn:t,widthIn:s,heightIn:a}),l=.92+Me(n)*.06,o=[];return Object.entries(Te).forEach(([c,r])=>{r.forEach(p=>{const g=1+(i.billableWeight-1)*.18,m=p.speed===1?1.08:p.speed===2?1.03:1,f=Math.round(p.base*g*l*m*100)/100;o.push({id:p.id,carrier:c,service:p.service,eta:p.eta,price:f,speed:p.speed,meta:H[c]})})}),o.sort((c,r)=>c.price-r.price)}function De(e){const t=()=>Math.random().toString(36).slice(2,6).toUpperCase(),s=()=>String(Math.floor(Math.random()*9e9)+1e9);switch(e){case"UPS":return`1Z${t()}${s().slice(0,10)}`;case"FedEx":return s();case"USPS":return`9400${s()}${Math.floor(Math.random()*90+10)}`;case"DHL":return`${s().slice(0,10)}`;default:return`TRK${s()}`}}function St(){return{...vt}}let E=null,S=[],b=new Set($),O=!1,q=null,C=null;function Et(e){q=e}function wt(e){C=e}function It(){var i,l,o,c,r;const e=((i=document.getElementById("ship-to-name"))==null?void 0:i.value.trim())||"",t=((l=document.getElementById("ship-to-line1"))==null?void 0:l.value.trim())||"",s=((o=document.getElementById("ship-to-city"))==null?void 0:o.value.trim())||"",a=((c=document.getElementById("ship-to-state"))==null?void 0:c.value.trim())||"",n=((r=document.getElementById("ship-to-zip"))==null?void 0:r.value.trim())||"";return{name:e,line1:t,city:s,state:a,zip:n,cityLine:[s,a,n].filter(Boolean).join(", ")}}function Lt(){return{CARRIER_META:H,getStudioAddress:St,parseShipToAddress:It,getPackageSummary:R,getShippingZone:Q,getPackageInputs:M}}function kt(e){var t,s;return{orderId:((t=document.getElementById("ship-order-select"))==null?void 0:t.value)||"PREVIEW",address:Re(),tracking:De(e.carrier),rate:e.price,carrier:e.carrier,service:e.service,shipDate:new Date().toISOString().slice(0,10),weightLbs:Number((s=document.getElementById("ship-weight"))==null?void 0:s.value)||1}}function Se(e,{save:t=!1}={}){if(!e)return;const s=t?Mt(e):kt(e);s&&At(s,e)}function Re(){var i,l,o,c,r;const e=(i=document.getElementById("ship-to-name"))==null?void 0:i.value.trim(),t=(l=document.getElementById("ship-to-line1"))==null?void 0:l.value.trim(),s=(o=document.getElementById("ship-to-city"))==null?void 0:o.value.trim(),a=(c=document.getElementById("ship-to-state"))==null?void 0:c.value.trim(),n=(r=document.getElementById("ship-to-zip"))==null?void 0:r.value.trim();return[e,t,`${s}, ${a} ${n}`].filter(Boolean).join(", ")}function le(){const e=document.getElementById("ship-label-modal");e&&(e.hidden=!0,e.setAttribute("aria-hidden","true"),document.getElementById("ship-label-modal-content").innerHTML="",document.body.classList.remove("ship-label-modal-open"))}function Bt(e){var a;const t=e.querySelector(".slabel-ups__tracking-num, .slabel-usps__tracking, .slabel-fedex__grid strong, .slabel-dhl__waybill strong");return(((a=t==null?void 0:t.textContent)==null?void 0:a.trim())||"label").replace(/[^\w-]+/g,"-").slice(0,48)}function Ct(e){const t=document.createElement("div");t.className="ship-label-toast",t.textContent=e,document.body.appendChild(t),requestAnimationFrame(()=>t.classList.add("is-visible")),setTimeout(()=>{t.classList.remove("is-visible"),setTimeout(()=>t.remove(),300)},5e3)}function xt(e){var o;const t=((o=e.closest(".slabel"))==null?void 0:o.outerHTML)||e.outerHTML,s=bt(t,{origin:window.location.origin}),a=Bt(e),n=new Blob([s],{type:"text/html;charset=utf-8"}),i=URL.createObjectURL(n),l=document.createElement("a");l.href=i,l.download=`shipping-label-${a}.html`,l.rel="noopener",document.body.appendChild(l),l.click(),l.remove(),URL.revokeObjectURL(i),Ct("Label saved — open the downloaded file in Chrome or Safari to print.")}function Tt(){const e=document.getElementById("ship-label-print-area");e&&xt(e)}function At(e,t){var c,r;const s=document.getElementById("ship-label-modal"),a=document.getElementById("ship-label-modal-content");if(!s||!a)return;const n=H[t.carrier],i=R(M()),l=Q(M().zipTo),o=Number(e.rate||t.price).toFixed(2);a.innerHTML=`
    <header class="ship-label-modal__header">
      <div class="ship-label-modal__header-brand">
        <img class="ship-label-modal__carrier-logo" src="${n.logo}" alt="${n.label}" style="height:${n.logoH+8}px" />
        <div>
          <p class="ship-label-modal__kicker">${n.label} shipping label</p>
          <h2 class="ship-label-modal__title" id="ship-label-modal-title">${t.service}</h2>
        </div>
      </div>
      <button type="button" class="btn-icon ship-label-modal__close" data-close-label-modal aria-label="Close">✕</button>
    </header>
    <div class="ship-label-modal__price">
      <span class="ship-label-modal__price-label">Label postage</span>
      <strong class="ship-label-modal__price-value">$${o}</strong>
      <span class="ship-label-modal__price-meta">${t.eta} · ${i.billableWeight.toFixed(1)} lb ·${l?` Zone ${l}`:""}</span>
    </div>
    <div class="ship-label-modal__body">
      ${_t(e,t,Lt())}
    </div>
    <footer class="ship-label-modal__footer">
      <button type="button" class="btn btn-primary" data-print-label>Print label</button>
      <button type="button" class="btn btn-outline" data-close-label-modal>Close</button>
      <p class="ship-label-modal__print-hint">Downloads a print-ready 4×6 label — open the file in your browser to print.</p>
    </footer>
  `,s.hidden=!1,s.setAttribute("aria-hidden","false"),document.body.classList.add("ship-label-modal-open"),(c=a.querySelector("[data-print-label]"))==null||c.addEventListener("click",Tt),a.querySelectorAll("[data-close-label-modal]").forEach(p=>{p.addEventListener("click",le)}),(r=s.querySelector(".ship-label-modal__backdrop"))==null||r.addEventListener("click",le)}function Mt(e){var l,o,c;if(!e)return null;const t=Re(),s=(l=document.getElementById("ship-order-select"))==null?void 0:l.value,a=De(e.carrier),n=new Date().toISOString().slice(0,10),i=Number((o=document.getElementById("ship-weight"))==null?void 0:o.value)||1;if(s&&C){const r=C.getOrders().find(g=>g.id===s),p=C.addShipment({orderId:s,clientId:(r==null?void 0:r.clientId)||"",carrier:e.carrier,service:e.service,rate:e.price,tracking:a,status:"label-created",shipDate:n,address:t,weightLbs:i});return r&&r.status==="ready"&&C.updateOrder(s,{status:"shipped"}),(c=C.onSaved)==null||c.call(C),p}return{orderId:s||"DEMO-LABEL",address:t,tracking:a,rate:e.price,carrier:e.carrier,service:e.service,shipDate:n,weightLbs:i}}function M(){var e,t,s,a,n;return{weightLbs:(e=document.getElementById("ship-weight"))==null?void 0:e.value,lengthIn:(t=document.getElementById("ship-length"))==null?void 0:t.value,widthIn:(s=document.getElementById("ship-width"))==null?void 0:s.value,heightIn:(a=document.getElementById("ship-height"))==null?void 0:a.value,zipTo:(n=document.getElementById("ship-to-zip"))==null?void 0:n.value}}function Dt(e){return new Promise(t=>setTimeout(t,e))}function Pe(e,t="ship-rate-card__logo"){const s=H[e];return s!=null&&s.logo?`<img class="${t}" src="${s.logo}" alt="${s.label}" style="height:${s.logoH}px" loading="lazy" />`:s.label}function N(e="price"){return[...S.filter(s=>b.has(s.carrier))].sort((s,a)=>e==="speed"?s.speed-a.speed||s.price-a.price:s.price-a.price||s.speed-a.speed)}function Rt(e){const t=document.getElementById("ship-sim-toolbar");if(!t)return;if(!S.length){t.hidden=!0,t.innerHTML="";return}const s=N(e);if(!s.length){t.hidden=!0;return}const a=s[0],n=[...s].sort((p,g)=>p.speed-g.speed||p.price-g.price)[0],l=s[s.length-1].price-a.price,o=M(),c=R(o),r=Q(o.zipTo);t.hidden=!1,t.innerHTML=`
    <div class="ship-sim-toolbar__summary">
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Best price</span>
        <strong class="ship-sim-highlight__value">$${a.price.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">${a.carrier} · ${a.service}</span>
      </div>
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Fastest</span>
        <strong class="ship-sim-highlight__value">$${n.price.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">${n.carrier} · ${n.eta}</span>
      </div>
      <div class="ship-sim-highlight">
        <span class="ship-sim-highlight__label">Potential savings</span>
        <strong class="ship-sim-highlight__value">$${l.toFixed(2)}</strong>
        <span class="ship-sim-highlight__meta">vs highest quoted rate</span>
      </div>
      <div class="ship-sim-highlight ship-sim-highlight--muted">
        <span class="ship-sim-highlight__label">Billable weight</span>
        <strong class="ship-sim-highlight__value">${c.billableWeight.toFixed(1)} lb</strong>
        <span class="ship-sim-highlight__meta">${r?`Zone ${r}`:"Enter ZIP"}${c.usesDimWeight?" · dimensional":""}</span>
      </div>
    </div>
    <div class="ship-sim-toolbar__filters" role="group" aria-label="Filter carriers">
      <button type="button" class="ship-carrier-filter${b.size===$.length?" is-active":""}" data-carrier-filter="all">All carriers</button>
      ${$.map(p=>`
        <button
          type="button"
          class="ship-carrier-filter ship-carrier-filter--${p.toLowerCase()}${b.has(p)&&b.size<$.length?" is-active":""}"
          data-carrier-filter="${p}"
          aria-pressed="${b.has(p)}"
        >${H[p].label}</button>
      `).join("")}
    </div>
  `}function K(e){const t=document.getElementById("ship-rates-list");t&&(t.classList.toggle("is-rates-mode",e==="rates"),t.classList.toggle("is-simulator-mode",e==="simulator"))}function ze(){const e=document.getElementById("ship-rates-list"),t=document.getElementById("ship-rates-summary"),s=document.getElementById("ship-sim-toolbar");if(!e)return;s&&(s.hidden=!0,s.innerHTML=""),t&&(t.textContent="No rates loaded"),K("simulator"),e.innerHTML=`
    <div class="ship-rates-empty">
      <p class="ship-rates-empty__title">Carrier rates will appear here</p>
      <p class="ship-rates-empty__text">Enter shipment details and click <strong>Get rates</strong> to generate quotes. Select a rate, then use <strong>Create label</strong> to preview and print.</p>
    </div>
  `;const a=document.getElementById("ship-create-label-btn");a&&(a.disabled=!0)}function _e(){const e=document.getElementById("ship-simulator");if(!e)return;const t=M(),s=R(t),a=Q(t.zipTo);e.innerHTML=`
    <div class="ship-simulator">
      <div class="ship-simulator__presets">
        <div class="ship-simulator__preset-list">
          ${Ae.map(n=>`
            <button type="button" class="ship-simulator__preset" data-sim-preset="${n.id}">${n.label}</button>
          `).join("")}
        </div>
      </div>

      <div class="ship-simulator__stats">
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Billable</span>
          <strong class="ship-sim-stat__value">${s.billableWeight.toFixed(1)} lb</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Size</span>
          <strong class="ship-sim-stat__value">${t.lengthIn||12}×${t.widthIn||10}×${t.heightIn||4}</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Zone</span>
          <strong class="ship-sim-stat__value">${a||"—"}</strong>
        </article>
        <article class="ship-sim-stat">
          <span class="ship-sim-stat__label">Quotes</span>
          <strong class="ship-sim-stat__value">${Object.values(Te).reduce((n,i)=>n+i.length,0)}</strong>
        </article>
      </div>
    </div>
  `}function re(){_e(),!S.length&&!O&&ze()}function G(e="price"){var r,p,g;const t=document.getElementById("ship-rates-list"),s=document.getElementById("ship-rates-summary");if(!t)return;if(!S.length){re();return}Rt(e);const a=N(e),n=(r=a[0])==null?void 0:r.price,i=((p=a[a.length-1])==null?void 0:p.price)||1,l=a.reduce((m,f)=>Math.min(m,f.speed),99),o=(g=a.filter(m=>m.speed===l).sort((m,f)=>m.price-f.price)[0])==null?void 0:g.id;if(s&&(s.textContent=a.length?`${a.length} rates · from $${n.toFixed(2)}`:"No rates match filters"),!a.length){K("simulator"),t.innerHTML=`
      <div class="ship-rates-empty">
        <p class="ship-rates-empty__title">No rates for selected carriers</p>
        <p class="ship-rates-empty__text">Enable at least one carrier filter above to view quotes.</p>
      </div>
    `;return}K("rates"),t.innerHTML=a.map(m=>{const f=m.id===E,k=m.price===n,h=m.id===o,u=Math.max(12,Math.round((1-(m.price-n)/(i-n||1))*100));return`
      <button
        type="button"
        class="ship-rate-card${f?" is-selected":""}"
        data-rate-id="${m.id}"
        aria-pressed="${f}"
      >
        <span class="ship-rate-card__carrier ship-rate-card__carrier--${m.carrier.toLowerCase()}">
          ${Pe(m.carrier)}
        </span>
        <span class="ship-rate-card__body">
          <span class="ship-rate-card__top">
            <strong class="ship-rate-card__service">${m.service}</strong>
            ${k?'<span class="ship-rate-card__tag">Best price</span>':""}
            ${h&&!k?'<span class="ship-rate-card__tag ship-rate-card__tag--speed">Fastest</span>':""}
          </span>
          <span class="ship-rate-card__eta">${m.eta}</span>
          <span class="ship-rate-card__bar" aria-hidden="true">
            <span class="ship-rate-card__bar-fill" style="width:${u}%;--carrier-color:${m.meta.color}"></span>
          </span>
        </span>
        <span class="ship-rate-card__price-col">
          <span class="ship-rate-card__price">$${m.price.toFixed(2)}</span>
          <span class="ship-rate-card__per-lb">$${(m.price/R(M()).billableWeight).toFixed(2)}/lb</span>
        </span>
      </button>
    `}).join("");const c=document.getElementById("ship-create-label-btn");c&&(c.disabled=!E||!a.some(m=>m.id===E))}function Ee(e=null){const t=document.getElementById("ship-get-rates-btn"),s=document.getElementById("ship-rates-list"),a=document.getElementById("ship-rates-summary");t&&(t.disabled=!0,t.textContent="Simulating…"),a&&(a.textContent=e?`Fetching ${e}…`:"Running simulation…"),K("simulator"),s&&(s.innerHTML=`
      <div class="ship-rates-loading">
        <span class="ship-rates-loading__spinner"></span>
        <p class="ship-rates-loading__title">${e?`Querying ${e}`:"Starting rate simulation"}</p>
        <p class="ship-rates-loading__text">Pulling service levels and zone-adjusted pricing…</p>
        <ul class="ship-rates-loading__carriers" aria-live="polite">
          ${$.map(n=>`
            <li class="ship-rates-loading__carrier${S.some(i=>i.carrier===n)?" is-done":n===e?" is-active":""}">
              ${Pe(n,"ship-rates-loading__logo")}
            </li>
          `).join("")}
        </ul>
      </div>
    `)}function Pt(){const e=document.getElementById("ship-get-rates-btn");e&&(e.disabled=!1,e.textContent="Get rates"),O=!1,_e()}function zt(e){const t=Ae.find(a=>a.id===e);if(!t)return;const s=(a,n)=>{const i=document.getElementById(a);i&&(i.value=n)};s("ship-weight",t.weight),s("ship-length",t.length),s("ship-width",t.width),s("ship-height",t.height),s("ship-to-zip",t.zip),s("ship-to-city",t.city),s("ship-to-state",t.state),s("ship-to-line1",t.line1),s("ship-to-name",t.name)}function Ot(){var a,n;const e=(n=(a=document.getElementById("ship-to-zip"))==null?void 0:a.value)==null?void 0:n.trim();if(!e||e.length<5)return Promise.resolve({error:"Enter a valid ship-to ZIP code."});if(O)return Promise.resolve({error:"Simulation already running."});O=!0,E=null,S=[],b=new Set($);const t=$t(M()),s=Object.fromEntries($.map(i=>[i,t.filter(l=>l.carrier===i)]));return new Promise(i=>{(async()=>{var l,o;Ee();for(const c of $)Ee(c),await Dt(450+Math.random()*250),S.push(...s[c]);E=((l=N("price")[0])==null?void 0:l.id)||null,Pt(),G(((o=document.getElementById("ship-rate-sort"))==null?void 0:o.value)||"price"),i({rates:S,rate:oe()})})()})}function oe(){return S.find(e=>e.id===E)||null}function Nt({getOrders:e,getClientById:t,addShipment:s,updateOrder:a,onShipmentCreated:n}){var p,g,m,f,k;const i=document.getElementById("ship-order-select"),l=document.getElementById("ship-rate-sort");function o(){if(!i)return;const h=e().filter(u=>!["completed"].includes(u.status));i.innerHTML=`<option value="" disabled selected>Select order to ship</option>${h.map(u=>{const _=t(u.clientId);return`<option value="${u.id}">${u.id} · ${u.product}${_?` — ${_.company}`:""}</option>`}).join("")}`}function c(h){var be,ve,ye;const u=e().find(ae=>ae.id===h);if(!u)return;const _=t(u.clientId),T=document.getElementById("ship-to-name"),B=document.getElementById("ship-to-line1"),ee=document.getElementById("ship-to-city"),te=document.getElementById("ship-to-state"),P=document.getElementById("ship-to-zip");_&&T&&(T.value=_.company),B&&!B.value&&(B.placeholder="Street address");const Ge=(be=u.product)!=null&&be.toLowerCase().includes("card")?1:(ve=u.product)!=null&&ve.toLowerCase().includes("flyer")?3:5,se=document.getElementById("ship-weight");if(se&&Number(se.value)<=1&&(se.value=Ge),(ye=u.notes)!=null&&ye.match(/\d{5}/)){const ae=u.notes.match(/\d{5}/)[0];P&&(P.value=ae)}else P&&!P.value&&(P.value="11105");ee&&!ee.value&&(ee.value="Astoria"),te&&!te.value&&(te.value="NY"),B&&!B.value&&(B.value="142 Steinway St")}function r(){_e(),!S.length&&!O&&ze()}return o(),re(),i==null||i.addEventListener("change",()=>{i.value&&c(i.value),S=[],E=null,re()}),l==null||l.addEventListener("change",()=>{G(l.value)}),["ship-weight","ship-length","ship-width","ship-height","ship-to-zip"].forEach(h=>{var u;(u=document.getElementById(h))==null||u.addEventListener("input",()=>{r()})}),(p=document.querySelector(".ship-config"))==null||p.addEventListener("click",h=>{const u=h.target.closest("[data-sim-preset]");u&&(zt(u.dataset.simPreset),r())}),(g=document.getElementById("ship-rates-list"))==null||g.addEventListener("click",h=>{const u=h.target.closest("[data-rate-id]");u&&(E=u.dataset.rateId,G((l==null?void 0:l.value)||"price"),Se(oe(),{save:!1}))}),(m=document.getElementById("ship-sim-toolbar"))==null||m.addEventListener("click",h=>{var T;const u=h.target.closest("[data-carrier-filter]");if(!u)return;const _=u.dataset.carrierFilter;_==="all"?b=new Set($):b.size===$.length?b=new Set([_]):b.has(_)&&b.size>1?b.delete(_):b.has(_)?b=new Set($):b.add(_),N((l==null?void 0:l.value)||"price").some(B=>B.id===E)||(E=((T=N((l==null?void 0:l.value)||"price")[0])==null?void 0:T.id)||null),G((l==null?void 0:l.value)||"price")}),(f=document.getElementById("ship-get-rates-btn"))==null||f.addEventListener("click",async()=>{const h=await Ot();h!=null&&h.error&&(n==null||n({type:"error",message:h.error}))}),(k=document.getElementById("ship-create-label-btn"))==null||k.addEventListener("click",()=>{const h=oe();h&&(Se(h,{save:!0}),n==null||n({type:"success",message:"Shipping label ready to print"}))}),wt({getOrders:e,addShipment:s,updateOrder:a,onSaved:()=>q==null?void 0:q()}),document.addEventListener("keydown",h=>{var u;h.key==="Escape"&&!((u=document.getElementById("ship-label-modal"))!=null&&u.hidden)&&le()}),{refreshOrderSelect:o}}const Ft={pending:"Pending","in-production":"In production",ready:"Ready",shipped:"Shipped",completed:"Completed","label-created":"Label created","in-transit":"In transit",delivered:"Delivered"};function I(e){return Ft[e]||e}const Ht={UPS:{src:"/assets/carriers/ups.svg",height:22},FedEx:{src:"/assets/carriers/fedex.svg",height:14},USPS:{src:"/assets/carriers/usps.svg",height:11},DHL:{src:"/assets/carriers/dhl.svg",height:13}};function Oe(e){const t=String(e.carrier).toLowerCase().replace(/\s+/g,""),s=Ht[e.carrier];return`${s?`<span class="ship-table-carrier ship-table-carrier--${t}"><img class="ship-table-carrier__logo" src="${s.src}" alt="${e.carrier}" width="32" height="${s.height}" style="height:${s.height}px" loading="lazy" /></span>`:`<span class="ship-table-carrier ship-table-carrier--${t}">${e.carrier}</span>`}${e.service?`<span class="admin-table__meta">${e.service}</span>`:""}`}function U(e){const t=ge(e);return t?`${t.company} (${t.name})`:"Unknown"}function x(e){return e?new Date(`${e}T12:00:00`).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"}):"—"}function fe(e){return`<span class="admin-badge admin-badge--${e.replace(/\s+/g,"-")}">${I(e)}</span>`}function Ne(e,t,{includeBlank:s=!1,blankLabel:a="Select…"}={}){e&&(e.innerHTML=s?`<option value="" disabled selected>${a}</option>`:"",t.forEach(({value:n,label:i})=>{const l=document.createElement("option");l.value=n,l.textContent=i,e.appendChild(l)}))}const j={pending:"#F59E0B","in-production":"#3B82F6",ready:"#10B981",shipped:"#6366F1",completed:"#94A3B8"},z={pending:"#F59E0B","label-created":"#F97316","in-transit":"#6366F1",delivered:"#10B981"};function Ut(e,t){const s=e.replace("#",""),a=parseInt(s.slice(0,2),16),n=parseInt(s.slice(2,4),16),i=parseInt(s.slice(4,6),16);return`rgba(${a}, ${n}, ${i}, ${t})`}function jt(e){const t=e.reduce((n,i)=>n+i.value,0);if(!t)return"conic-gradient(rgba(229, 231, 235, 0.45) 0deg 360deg)";let s=0;return`conic-gradient(${e.filter(n=>n.value>0).map(n=>{const i=s/t*360;s+=n.value;const l=s/t*360;return`${Ut(n.color,.62)} ${i}deg ${l}deg`}).join(", ")})`}function we({id:e,title:t,subtitle:s,segments:a,total:n,centerLabel:i}){const l=document.getElementById(e);l&&(l.innerHTML=`
    <header class="dash-card__head dash-card__head--compact">
      <div>
        <h2 class="dash-card__title">${t}</h2>
        <p class="dash-card__sub">${s}</p>
      </div>
    </header>
    <div class="dash-donut-wrap">
      <div class="dash-donut" style="background:${jt(a)}">
        <div class="dash-donut__center">
          <strong class="dash-donut__value">${n}</strong>
          <span class="dash-donut__label">${i}</span>
        </div>
      </div>
      <ul class="dash-legend">
        ${a.map(o=>`
          <li class="dash-legend__item" style="--seg-color:${o.color}">
            <span class="dash-legend__dot"></span>
            <span class="dash-legend__text">${o.label}</span>
            <strong class="dash-legend__val">${o.value}</strong>
          </li>
        `).join("")}
      </ul>
    </div>
  `)}function Wt(e){const t=document.getElementById("dash-pipeline");if(!t)return;const s=w.map(r=>e[r]||0),a=s.reduce((r,p)=>r+p,0),n=s.slice(0,4).reduce((r,p)=>r+p,0),i=e.ready||0,l=e["in-production"]||0;let o=`${a} job${a===1?"":"s"} tracked across all stages`;i>0?o=`${i} ready — schedule pickup or create shipping labels`:l>0?o=`${l} on the shop floor right now`:s[0]>0&&(o=`${s[0]} awaiting production start`);const c=w.map((r,p)=>{const g=s[p],m=g>0,f=p<w.length-1?`<div class="dash-pipeline__connector${g>0||s[p+1]>0?" is-live":""}" aria-hidden="true"><span></span></div>`:"";return`
      <div class="dash-pipeline__node${m?" is-active":""}" style="--step-color:${j[r]}">
        <div class="dash-pipeline__ring" aria-hidden="true">
          <strong class="dash-pipeline__count">${g}</strong>
        </div>
        <span class="dash-pipeline__label">${I(r)}</span>
      </div>
      ${f}
    `}).join("");t.innerHTML=`
    <header class="dash-card__head dash-card__head--compact dash-pipeline__head">
      <div>
        <h2 class="dash-card__title">Production pipeline</h2>
        <p class="dash-card__sub">Order flow from quote to completion</p>
      </div>
      <div class="dash-pipeline__stat">
        <strong>${n}</strong>
        <span>in progress</span>
      </div>
    </header>
    <div class="dash-pipeline">
      <div class="dash-pipeline__flow" role="list" aria-label="Production stages">
        ${c}
      </div>
      <p class="dash-pipeline__insight">${o}</p>
    </div>
  `}function qt(e){return{pending:14,"label-created":45,"in-transit":78,delivered:100}[e]??0}function ne(e,t){if(t==="label"){if(e==="pending")return"is-current";if(["label-created","in-transit","delivered"].includes(e))return"is-done"}if(t==="transit"){if(e==="in-transit")return"is-current";if(e==="delivered")return"is-done"}if(t==="delivered"){if(e==="delivered")return"is-done";if(e==="in-transit")return"is-current"}return""}function Gt(e){const t=L().find(s=>s.id===e);return(t==null?void 0:t.product)||e}function Yt(e){const t=document.getElementById("dash-tracking");if(!t)return;const a=ke().filter(r=>r.status!=="delivered"),n=e.shipByStatus["in-transit"]||0,i=e.shipByStatus.pending||0,l=e.shipByStatus["label-created"]||0,o=[{label:"In transit",value:n,color:z["in-transit"]},{label:"Labels ready",value:l,color:z["label-created"]},{label:"Awaiting label",value:i,color:z.pending},{label:"Active total",value:a.length,color:"#F97316"}],c=a.length?a.map(r=>{const p=qt(r.status);return`
        <li class="dash-track__item" style="--track-color:${z[r.status]||"#94A3B8"}">
          <div class="dash-track__item-head">
            <div class="dash-track__carrier">${Oe(r)}</div>
            <div class="dash-track__item-info">
              <strong class="dash-track__order">${Gt(r.orderId)}</strong>
              <span class="dash-track__client">${U(r.clientId)}</span>
            </div>
            ${fe(r.status)}
          </div>
          <div class="dash-track__progress" style="--progress:${p}%">
            <div class="dash-track__progress-track" aria-hidden="true">
              <div class="dash-track__progress-fill"></div>
              <span class="dash-track__progress-dot"></span>
            </div>
            <div class="dash-track__steps" aria-hidden="true">
              <span class="dash-track__step ${ne(r.status,"label")}">Label</span>
              <span class="dash-track__step ${ne(r.status,"transit")}">Transit</span>
              <span class="dash-track__step ${ne(r.status,"delivered")}">Delivered</span>
            </div>
          </div>
          <div class="dash-track__item-foot">
            ${r.tracking?`<code class="admin-tracking dash-track__tracking">${r.tracking}</code>`:'<span class="dash-track__tracking dash-track__tracking--empty">No tracking yet</span>'}
            <span class="dash-track__meta">${r.service||"—"}${r.shipDate?` · ${x(r.shipDate)}`:""}</span>
          </div>
        </li>
      `}).join(""):'<li class="dash-track__empty">No active shipments — create labels in Shipping.</li>';t.innerHTML=`
    <header class="dash-card__head dash-card__head--compact dash-track__head">
      <div>
        <h2 class="dash-card__title">Shipment tracking</h2>
        <p class="dash-card__sub">${a.length} package${a.length===1?"":"s"} being monitored</p>
      </div>
      <button type="button" class="dash-card__link" data-admin-panel="shipping">View all</button>
    </header>
    <div class="dash-track">
      <div class="dash-track__stats">
        ${o.map(r=>`
          <div class="dash-track__stat" style="--stat-color:${r.color}">
            <strong class="dash-track__stat-val">${r.value}</strong>
            <span class="dash-track__stat-label">${r.label}</span>
          </div>
        `).join("")}
      </div>
      <ul class="dash-track__list">${c}</ul>
    </div>
  `}function Zt(e,t){const s=w.map(i=>({label:I(i),value:e.orderByStatus[i]||0,color:j[i]})),a=Z.map(i=>({label:I(i),value:e.shipByStatus[i]||0,color:z[i]})),n=Z.reduce((i,l)=>i+(e.shipByStatus[l]||0),0);we({id:"dash-orders-chart",title:"Order status",subtitle:"Distribution across the shop floor",segments:s,total:t.totalOrders,centerLabel:"Orders"}),we({id:"dash-shipping-chart",title:"Shipment status",subtitle:"Labels, transit, and delivery",segments:a,total:n,centerLabel:"Shipments"}),Wt(e.orderByStatus),Yt(e)}function Kt(){const e=dt(),t=ct(),s=document.getElementById("admin-stats");if(!s)return;const a=[{label:"Open orders",value:e.openOrders,sub:`${e.totalOrders} total jobs`,panel:"orders",accent:"#3B82F6",icon:"◫"},{label:"Active revenue",value:D(e.revenue),sub:"In production pipeline",panel:"orders",accent:"#F97316",icon:"◈"},{label:"In transit",value:e.inTransit,sub:`${e.activeShipments} active shipments`,panel:"shipping",accent:"#6366F1",icon:"⬡"},{label:"Unread messages",value:e.unreadMessages,sub:t.dueSoon?`${t.dueSoon} due this week`:"Inbox clear",panel:"messages",accent:"#10B981",icon:"◎"}];s.innerHTML=a.map(n=>`
    <button type="button" class="dash-kpi" data-admin-panel="${n.panel}" style="--kpi-accent:${n.accent}">
      <span class="dash-kpi__icon" aria-hidden="true">${n.icon}</span>
      <span class="dash-kpi__body">
        <span class="dash-kpi__row">
          <span class="dash-kpi__label">${n.label}</span>
          <strong class="dash-kpi__value">${n.value}</strong>
        </span>
        <span class="dash-kpi__sub">${n.sub}</span>
      </span>
    </button>
  `).join(""),Zt(t,e)}function Vt(){const e=document.getElementById("admin-recent-orders");if(!e)return;const t=L().slice(0,5);if(!t.length){e.innerHTML='<p class="admin-empty dash-feed__empty">No orders yet.</p>';return}e.innerHTML=t.map(s=>`
    <article class="dash-feed__item">
      <span class="dash-feed__accent" style="--feed-color:${j[s.status]||"#94A3B8"}"></span>
      <div class="dash-feed__body">
        <strong class="dash-feed__title">${s.product}</strong>
        <span class="dash-feed__meta">${s.id} · ${U(s.clientId)}</span>
      </div>
      <div class="dash-feed__aside">
        ${fe(s.status)}
        <time class="dash-feed__date">${x(s.dueDate)}</time>
      </div>
    </article>
  `).join("")}let F="all",de="";function Jt(e){if(!e)return!1;const s=(new Date(`${e}T12:00:00`)-new Date)/864e5;return s>=0&&s<=7}function Qt(){let e=L();if(F!=="all"&&(e=e.filter(t=>t.status===F)),de){const t=de.toLowerCase();e=e.filter(s=>s.product.toLowerCase().includes(t)||s.id.toLowerCase().includes(t)||U(s.clientId).toLowerCase().includes(t)||(s.notes||"").toLowerCase().includes(t))}return e}function Xt(){const e=document.getElementById("orders-stats");if(!e)return;const t=L(),s=t.reduce((a,n)=>a+(n.total||0),0);e.innerHTML=`
    <div class="orders-stat orders-stat--total">
      <strong class="orders-stat__val">${t.length}</strong>
      <span class="orders-stat__label">Total orders</span>
    </div>
    ${w.map(a=>{const n=t.filter(i=>i.status===a).length;return`
        <div class="orders-stat" style="--stat-color:${j[a]}">
          <strong class="orders-stat__val">${n}</strong>
          <span class="orders-stat__label">${I(a)}</span>
        </div>
      `}).join("")}
    <div class="orders-stat orders-stat--revenue">
      <strong class="orders-stat__val">${D(s)}</strong>
      <span class="orders-stat__label">Booked value</span>
    </div>
  `}function es(){const e=document.getElementById("orders-filters");if(!e)return;const t=L(),s=[{id:"all",label:"All",count:t.length},...w.map(a=>({id:a,label:I(a),count:t.filter(n=>n.status===a).length}))];e.innerHTML=s.map(a=>`
    <button
      type="button"
      class="orders-filter${F===a.id?" is-active":""}"
      data-orders-filter="${a.id}"
      role="tab"
      aria-selected="${F===a.id}"
    >
      ${a.label}
      <span class="orders-filter__count">${a.count}</span>
    </button>
  `).join("")}function ce(){Xt(),es();const e=document.getElementById("admin-orders-table");if(!e)return;const t=Qt();if(!L().length){e.innerHTML='<p class="orders-empty">No orders yet. Click <strong>New order</strong> to add your first print job.</p>';return}if(!t.length){e.innerHTML='<p class="orders-empty">No orders match your filter. Try a different status or search term.</p>';return}e.innerHTML=t.map(s=>{const a=Jt(s.dueDate)&&!["completed","shipped"].includes(s.status);return`
      <article class="order-card" data-order-id="${s.id}" style="--status-color:${j[s.status]||"#94A3B8"}">
        <span class="order-card__accent" aria-hidden="true"></span>
        <div class="order-card__body">
          <header class="order-card__head">
            <div class="order-card__title-wrap">
              <h3 class="order-card__title">${s.product}</h3>
              <span class="order-card__id">${s.id} · Created ${x(s.createdAt)}</span>
            </div>
            ${fe(s.status)}
          </header>
          <p class="order-card__client">${U(s.clientId)}</p>
          ${s.notes?`<p class="order-card__note">${s.notes}</p>`:""}
          <div class="order-card__metrics">
            <div class="order-card__metric">
              <span class="order-card__metric-label">Quantity</span>
              <strong class="order-card__metric-val">${s.quantity.toLocaleString()}</strong>
            </div>
            <div class="order-card__metric">
              <span class="order-card__metric-label">Total</span>
              <strong class="order-card__metric-val">${D(s.total)}</strong>
            </div>
            <div class="order-card__metric${a?" order-card__metric--urgent":""}">
              <span class="order-card__metric-label">Due</span>
              <strong class="order-card__metric-val">${x(s.dueDate)}</strong>
            </div>
          </div>
        </div>
        <footer class="order-card__foot">
          <label class="order-card__status-field">
            <span class="order-card__status-label">Update status</span>
            <select class="order-card__status-select" data-order-status="${s.id}" aria-label="Order status for ${s.id}">
              ${w.map(n=>`
                <option value="${n}" ${s.status===n?"selected":""}>${I(n)}</option>
              `).join("")}
            </select>
          </label>
          <button type="button" class="order-card__delete" data-delete-order="${s.id}" aria-label="Delete order ${s.id}">Delete</button>
        </footer>
      </article>
    `}).join("")}const Ie=["#F97316","#3B82F6","#10B981","#6366F1","#EC4899","#14B8A6"];let pe="";function ts(e){return e.split(/\s+/).slice(0,2).map(t=>t[0]||"").join("").toUpperCase()}function ss(e){let t=0;for(let s=0;s<e.length;s+=1)t=e.charCodeAt(s)+((t<<5)-t);return Ie[Math.abs(t)%Ie.length]}function Fe(e){const t=L().filter(s=>s.clientId===e);return{count:t.length,revenue:t.reduce((s,a)=>s+(a.total||0),0),active:t.filter(s=>!["completed","shipped"].includes(s.status)).length}}function as(){const e=V();if(!pe)return e;const t=pe.toLowerCase();return e.filter(s=>s.company.toLowerCase().includes(t)||s.name.toLowerCase().includes(t)||s.email.toLowerCase().includes(t)||(s.phone||"").toLowerCase().includes(t))}function ns(){const e=document.getElementById("clients-stats");if(!e)return;const t=V(),s=L(),a=s.length,n=t.filter(l=>Fe(l.id).active>0).length,i=s.reduce((l,o)=>l+(o.total||0),0);e.innerHTML=`
    <div class="clients-stat clients-stat--total">
      <strong class="clients-stat__val">${t.length}</strong>
      <span class="clients-stat__label">Total clients</span>
    </div>
    <div class="clients-stat">
      <strong class="clients-stat__val">${n}</strong>
      <span class="clients-stat__label">With active jobs</span>
    </div>
    <div class="clients-stat">
      <strong class="clients-stat__val">${a}</strong>
      <span class="clients-stat__label">Linked orders</span>
    </div>
    <div class="clients-stat clients-stat--revenue">
      <strong class="clients-stat__val">${D(i)}</strong>
      <span class="clients-stat__label">Lifetime value</span>
    </div>
  `}function He(){ns();const e=document.getElementById("admin-clients-table");if(!e)return;const t=as();if(!V().length){e.innerHTML='<p class="clients-empty">No clients yet. Click <strong>New client</strong> to add your first account.</p>';return}if(!t.length){e.innerHTML='<p class="clients-empty">No clients match your search. Try a different name or company.</p>';return}e.innerHTML=t.map(s=>{const a=Fe(s.id),n=ss(s.company);return`
      <article class="client-card" data-client-id="${s.id}" style="--client-accent:${n}">
        <header class="client-card__head">
          <span class="client-card__avatar" aria-hidden="true">${ts(s.company)}</span>
          <div class="client-card__identity">
            <h3 class="client-card__company">${s.company}</h3>
            <span class="client-card__name">${s.name}</span>
          </div>
          ${a.count>0?`<span class="client-card__orders-badge">${a.count} order${a.count===1?"":"s"}</span>`:'<span class="client-card__orders-badge client-card__orders-badge--empty">No orders</span>'}
        </header>
        <div class="client-card__contact">
          <a class="client-card__link" href="mailto:${s.email}">${s.email}</a>
          ${s.phone?`<a class="client-card__link" href="tel:${s.phone.replace(/\D/g,"")}">${s.phone}</a>`:'<span class="client-card__link client-card__link--muted">No phone on file</span>'}
        </div>
        <div class="client-card__metrics">
          <div class="client-card__metric">
            <span class="client-card__metric-label">Active jobs</span>
            <strong class="client-card__metric-val">${a.active}</strong>
          </div>
          <div class="client-card__metric">
            <span class="client-card__metric-label">Booked</span>
            <strong class="client-card__metric-val">${D(a.revenue)}</strong>
          </div>
          <div class="client-card__metric">
            <span class="client-card__metric-label">Since</span>
            <strong class="client-card__metric-val">${x(s.createdAt)}</strong>
          </div>
        </div>
        <footer class="client-card__foot">
          <a class="client-card__action client-card__action--email" href="mailto:${s.email}">Email client</a>
          <button type="button" class="client-card__delete" data-delete-client="${s.id}" aria-label="Delete ${s.company}">Delete</button>
        </footer>
      </article>
    `}).join("")}function is(){const e=document.getElementById("admin-shipping-table");if(!e)return;const t=ke();if(!t.length){e.innerHTML='<p class="admin-empty">No labels created yet. Use rate shop above to create your first label.</p>';return}e.innerHTML=`
    <table class="admin-table admin-table--actions">
      <thead>
        <tr>
          <th>Order</th>
          <th>Carrier / service</th>
          <th>Tracking</th>
          <th>Rate</th>
          <th>Status</th>
          <th>Ship date</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        ${t.map(s=>`
          <tr data-shipment-id="${s.id}">
            <td>
              <strong>${s.orderId}</strong>
              <span class="admin-table__meta">${U(s.clientId)}</span>
            </td>
            <td>${Oe(s)}</td>
            <td>${s.tracking?`<code class="admin-tracking">${s.tracking}</code>`:"—"}</td>
            <td>${s.rate!=null?D(s.rate):"—"}</td>
            <td>
              <select class="admin-inline-select" data-ship-status="${s.id}" aria-label="Shipment status for ${s.id}">
                ${Z.map(a=>`
                  <option value="${a}" ${s.status===a?"selected":""}>${I(a)}</option>
                `).join("")}
              </select>
            </td>
            <td>${x(s.shipDate)}</td>
            <td>
              <button type="button" class="admin-table__delete" data-delete-shipment="${s.id}" aria-label="Delete shipment ${s.id}">Delete</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `}let A=null,ue=null;const Ue=[{id:"whatsapp",name:"WhatsApp",provider:"WhatsApp Business API",description:"Receive and reply to customer messages through WhatsApp Business.",webhook:"/api/webhooks/whatsapp",docsUrl:"https://developers.facebook.com/docs/whatsapp"},{id:"email",name:"Email",provider:"SendGrid / SMTP",description:"Sync inbound support mail and send templated replies from the dashboard.",webhook:"/api/webhooks/email",docsUrl:"https://docs.sendgrid.com"},{id:"sms",name:"SMS",provider:"Twilio Messaging",description:"Send order updates and capture two-way SMS conversations with clients.",webhook:"/api/webhooks/sms",docsUrl:"https://www.twilio.com/docs/messaging"},{id:"internal",name:"Internal Chat",provider:"PRIME Studio Chat",description:"Team-only threads for production notes, proofs, and handoffs.",webhook:"/api/webhooks/internal-chat",docsUrl:"#"}],ls={whatsapp:'<img class="msg-channel__icon-logo" src="/assets/channels/whatsapp.svg" alt="" width="28" height="28" loading="lazy" />',email:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',sms:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/><path d="M8 10h8M8 14h5"/></svg>',internal:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>'};function rs(e){if(!e)return"Never synced";const t=new Date(e);return Number.isNaN(t.getTime())?"Never synced":`Last sync ${t.toLocaleDateString("en-US",{month:"short",day:"numeric"})} · ${t.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}`}function os(e){const t=xe(e.id)||{connected:!1,lastSync:null,apiKey:""},s=ue===e.id,a=t.connected?"is-connected":"is-disconnected",n=t.connected?"Connected":"Not connected";return`
    <article class="msg-channel msg-channel--${e.id}${s?" is-expanded":""}" data-channel-card="${e.id}">
      <div class="msg-channel__main">
        <div class="msg-channel__top">
          <div class="msg-channel__icon" aria-hidden="true">${ls[e.id]}</div>
          <span class="msg-channel__status ${a}">${n}</span>
        </div>
        <h3 class="msg-channel__name">${e.name}</h3>
        <p class="msg-channel__provider">${e.provider}</p>
        <p class="msg-channel__desc">${e.description}</p>
        <p class="msg-channel__sync">${rs(t.lastSync)}</p>
        <div class="msg-channel__actions">
          <button
            type="button"
            class="btn btn-outline btn-thin msg-channel__toggle"
            data-channel-toggle="${e.id}"
          >${t.connected?"Disconnect":"Connect"}</button>
          <button
            type="button"
            class="btn btn-thin msg-channel__configure"
            data-channel-configure="${e.id}"
            aria-expanded="${s}"
          >${s?"Close":"Configure API"}</button>
        </div>
      </div>
      <div class="msg-channel__api" ${s?"":"hidden"}>
        <div class="msg-channel__api-grid">
          <label class="msg-channel__field">
            <span class="msg-channel__field-label">Webhook endpoint</span>
            <div class="msg-channel__field-row">
              <input type="text" class="msg-channel__input" value="${e.webhook}" readonly />
              <button type="button" class="btn btn-outline btn-thin" data-copy-value="${e.webhook}">Copy</button>
            </div>
          </label>
          <label class="msg-channel__field">
            <span class="msg-channel__field-label">API key</span>
            <input
              type="password"
              class="msg-channel__input"
              name="apiKey"
              placeholder="Enter API key or token"
              value="${t.apiKey||""}"
              autocomplete="off"
            />
          </label>
        </div>
        <div class="msg-channel__api-footer">
          <a href="${e.docsUrl}" class="msg-channel__docs" target="_blank" rel="noopener noreferrer">View API documentation</a>
          <button type="button" class="btn btn-thin" data-channel-save="${e.id}">Save configuration</button>
        </div>
      </div>
    </article>
  `}function je(){const e=document.getElementById("admin-channels-grid");e&&(e.innerHTML=Ue.map(os).join(""))}function ds(){const e=document.getElementById("admin-messages-badge");if(!e)return;const t=Ce();t>0?(e.textContent=t,e.hidden=!1):e.hidden=!0}function cs(){const e=document.getElementById("admin-messages-list");if(!e)return;const t=nt();if(!t.length){e.innerHTML='<li class="admin-empty">No messages yet.</li>';return}e.innerHTML=t.map(s=>`
    <li>
      <button
        type="button"
        class="admin-messages__item${s.read?"":" is-unread"}${s.id===A?" is-active":""}"
        data-message-id="${s.id}"
      >
        <span class="admin-messages__item-top">
          <strong class="admin-messages__item-name">${s.name}</strong>
          <span class="admin-messages__item-date">${x(s.createdAt)}</span>
        </span>
        <span class="admin-messages__item-preview">${s.body}</span>
      </button>
    </li>
  `).join("")}function ps(){const e=document.getElementById("admin-message-detail");if(!e)return;if(!A){e.innerHTML='<p class="admin-empty">Select a message to read.</p>';return}const t=Be(A);if(!t){e.innerHTML='<p class="admin-empty">Message not found.</p>';return}const s=t.clientId?ge(t.clientId):null;e.innerHTML=`
    <header class="admin-message-detail__header">
      <div>
        <h2 class="admin-message-detail__subject">${t.name}${s?` · ${s.company}`:""}</h2>
        <p class="admin-message-detail__meta">
          <a href="mailto:${t.email}">${t.email}</a>
          ${t.phone?` · <a href="tel:${t.phone.replace(/\D/g,"")}">${t.phone}</a>`:""}
          · ${x(t.createdAt)}
        </p>
      </div>
      <div class="admin-message-detail__actions">
        <a href="mailto:${t.email}" class="btn btn-outline btn-thin">Reply</a>
        <button type="button" class="admin-table__delete" data-delete-message="${t.id}">Delete</button>
      </div>
    </header>
    <div class="admin-message-detail__body">${t.body.replace(/\n/g,"<br />")}</div>
  `}function We(){je(),ds(),cs(),ps()}function qe(){const t=V().map(s=>({value:s.id,label:`${s.company} — ${s.name}`}));Ne(document.getElementById("order-client"),t,{includeBlank:!0,blankLabel:"Select client"})}function us(){Y==null||Y.refreshOrderSelect()}function hs(){Ne(document.getElementById("order-status"),w.map(e=>({value:e,label:I(e)})))}function X(){Kt(),Vt(),ce(),He(),is(),We(),qe(),us()}function ms(e){document.querySelectorAll(".admin-panel").forEach(t=>{const s=t.dataset.panel===e;t.classList.toggle("is-active",s),t.hidden=!s}),document.querySelectorAll("[data-admin-panel]").forEach(t=>{t.classList.toggle("is-active",t.dataset.adminPanel===e)})}function gs(){var e;(e=document.getElementById("clients-search"))==null||e.addEventListener("input",t=>{pe=t.target.value.trim(),He()})}function _s(){var e,t;(e=document.getElementById("orders-search"))==null||e.addEventListener("input",s=>{de=s.target.value.trim(),ce()}),(t=document.getElementById("admin-main"))==null||t.addEventListener("click",s=>{const a=s.target.closest("[data-orders-filter]");a&&(F=a.dataset.ordersFilter,ce())})}function fs(){var e;(e=document.querySelector(".admin-layout"))==null||e.addEventListener("click",t=>{const s=t.target.closest("[data-admin-panel]");s&&ms(s.dataset.adminPanel)})}function bs(){var e,t,s,a;hs(),(e=document.getElementById("admin-add-order-btn"))==null||e.addEventListener("click",()=>{var n;(n=document.getElementById("admin-order-form"))==null||n.removeAttribute("hidden"),qe()}),(t=document.getElementById("admin-add-client-btn"))==null||t.addEventListener("click",()=>{var n;(n=document.getElementById("admin-client-form"))==null||n.removeAttribute("hidden")}),document.querySelectorAll("[data-cancel-form]").forEach(n=>{n.addEventListener("click",()=>{const i=document.getElementById(n.dataset.cancelForm);i==null||i.reset(),i==null||i.setAttribute("hidden","")})}),(s=document.getElementById("admin-order-form"))==null||s.addEventListener("submit",n=>{n.preventDefault();const i=n.target;Xe({clientId:i.clientId.value,product:i.product.value.trim(),quantity:Number(i.quantity.value),total:Number(i.total.value),dueDate:i.dueDate.value,status:i.status.value,notes:i.notes.value.trim()}),i.reset(),i.setAttribute("hidden",""),v("Order saved","success")}),(a=document.getElementById("admin-client-form"))==null||a.addEventListener("submit",n=>{n.preventDefault();const i=n.target;Je({name:i.name.value.trim(),company:i.company.value.trim(),email:i.email.value.trim(),phone:i.phone.value.trim()}),i.reset(),i.setAttribute("hidden",""),v("Client saved","success")})}function vs(){var e,t;(e=document.getElementById("admin-main"))==null||e.addEventListener("change",s=>{const a=s.target.closest("[data-order-status]");if(a){Le(a.dataset.orderStatus,{status:a.value}),v("Order status updated","info");return}const n=s.target.closest("[data-ship-status]");n&&(st(n.dataset.shipStatus,{status:n.value}),v("Shipment status updated","info"))}),(t=document.getElementById("admin-main"))==null||t.addEventListener("click",s=>{var m,f,k;const a=s.target.closest("[data-delete-order]");if(a&&confirm("Delete this order and linked shipments?")){et(a.dataset.deleteOrder),v("Order deleted","info");return}const n=s.target.closest("[data-delete-client]");if(n&&confirm("Delete this client?")){Qe(n.dataset.deleteClient),v("Client deleted","info");return}const i=s.target.closest("[data-delete-shipment]");if(i&&confirm("Delete this shipment?")){at(i.dataset.deleteShipment),v("Shipment deleted","info");return}const l=s.target.closest("[data-message-id]");if(l){A=l.dataset.messageId,it(A),We();return}const o=s.target.closest("[data-delete-message]");if(o&&confirm("Delete this message?")){lt(o.dataset.deleteMessage),A===o.dataset.deleteMessage&&(A=null),v("Message deleted","info");return}const c=s.target.closest("[data-channel-toggle]");if(c){const h=c.dataset.channelToggle,u=xe(h),_=!(u!=null&&u.connected);rt(h,_),v(_?`${(m=Ue.find(T=>T.id===h))==null?void 0:m.name} connected`:"Channel disconnected",_?"success":"info");return}const r=s.target.closest("[data-channel-configure]");if(r){const h=r.dataset.channelConfigure;ue=ue===h?null:h,je();return}const p=s.target.closest("[data-copy-value]");if(p){(f=navigator.clipboard)==null||f.writeText(p.dataset.copyValue).then(()=>{v("Copied to clipboard","success")}).catch(()=>{v("Could not copy","error")});return}const g=s.target.closest("[data-channel-save]");if(g){const h=g.dataset.channelSave,u=g.closest("[data-channel-card]"),_=u==null?void 0:u.querySelector('input[name="apiKey"]');ot(h,{apiKey:((k=_==null?void 0:_.value)==null?void 0:k.trim())||""}),v("API configuration saved","success")}})}fs();bs();_s();gs();vs();let Y;Et(()=>X());Y=Nt({getOrders:L,getClientById:ge,addShipment:tt,updateOrder:Le,onShipmentCreated:({type:e,message:t})=>{t&&v(t,e==="error"?"error":"success"),X()}});Ve(X);X();
