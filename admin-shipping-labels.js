function renderLabelBarcode(seed = '') {
  const bars = [];
  for (let i = 0; i < 64; i += 1) {
    const w = 1 + (i % 4) + ((seed.charCodeAt(i % seed.length) || 0) % 2);
    const h = 28 + (i % 7) * 5;
    bars.push(`<span style="width:${w}px;height:${h}px"></span>`);
  }
  return `<div class="slabel__barcode">${bars.join('')}</div>`;
}

function routingCode(to) {
  const zip = String(to.zip || '').replace(/\D/g, '').slice(0, 5);
  if (zip.length < 5) return '—';
  return `${to.state || 'NY'} ${zip.slice(0, 3)} ${zip.slice(3)}`;
}

function buildLabelContext(shipment, rate, helpers) {
  const from = helpers.getStudioAddress();
  const to = helpers.parseShipToAddress();
  const pkg = helpers.getPackageSummary(helpers.getPackageInputs());
  const zone = helpers.getShippingZone(helpers.getPackageInputs().zipTo);
  const shipDate = shipment.shipDate || new Date().toISOString().slice(0, 10);
  const formattedDate = new Date(`${shipDate}T12:00:00`).toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
  });

  return {
    from,
    to,
    zone,
    weight: Number(shipment.weightLbs || pkg.billableWeight).toFixed(1),
    price: Number(shipment.rate || rate.price).toFixed(2),
    formattedDate,
    tracking: shipment.tracking,
    service: rate.service,
    orderId: shipment.orderId,
    meta: helpers.CARRIER_META[rate.carrier],
    routing: routingCode(to),
  };
}

function renderUpsLabel(ctx) {
  return `
    <div class="slabel slabel--ups" id="ship-label-print-area">
      <div class="slabel-ups__top">
        <img class="slabel-ups__logo" src="${ctx.meta.logo}" alt="UPS" />
        <div class="slabel-ups__service">${ctx.service.toUpperCase()}</div>
      </div>
      <div class="slabel-ups__routing">${ctx.routing}</div>
      <div class="slabel-ups__ship">
        <div class="slabel-ups__ship-label">SHIP TO:</div>
        <div class="slabel-ups__name">${ctx.to.name || 'RECIPIENT'}</div>
        <div class="slabel-ups__line">${ctx.to.line1 || '—'}</div>
        <div class="slabel-ups__line slabel-ups__line--city">${ctx.to.cityLine || '—'}</div>
      </div>
      <div class="slabel-ups__meta-row">
        <span>WT: ${ctx.weight} LBS</span>
        <span>${ctx.formattedDate}</span>
        <span>ZONE ${ctx.zone || '—'}</span>
      </div>
      ${renderLabelBarcode(ctx.tracking)}
      <div class="slabel-ups__tracking">
        <span class="slabel-ups__tracking-label">TRACKING #:</span>
        <span class="slabel-ups__tracking-num">${ctx.tracking}</span>
      </div>
      <div class="slabel-ups__from">
        <span>FROM:</span> ${ctx.from.name}, ${ctx.from.line1}, ${ctx.from.city}, ${ctx.from.state} ${ctx.from.zip}
      </div>
      <div class="slabel-ups__ref">REF: ${ctx.orderId} · POSTAGE $${ctx.price}</div>
    </div>
  `;
}

function renderFedExLabel(ctx) {
  return `
    <div class="slabel slabel--fedex" id="ship-label-print-area">
      <div class="slabel-fedex__brand">
        <img class="slabel-fedex__logo" src="${ctx.meta.logo}" alt="FedEx" />
        <div class="slabel-fedex__service">${ctx.service.toUpperCase()}</div>
      </div>
      <div class="slabel-fedex__billing">BILL SENDER · SHP#: ${ctx.orderId.replace(/\D/g, '').slice(0, 8) || '00000000'}</div>
      <div class="slabel-fedex__ship">
        <div class="slabel-fedex__ship-label">TO</div>
        <div class="slabel-fedex__name">${ctx.to.name || 'RECIPIENT'}</div>
        <div class="slabel-fedex__line">${ctx.to.line1 || '—'}</div>
        <div class="slabel-fedex__line slabel-fedex__line--city">${ctx.to.cityLine || '—'}</div>
      </div>
      <div class="slabel-fedex__grid">
        <div><span>TRK#</span><strong>${ctx.tracking}</strong></div>
        <div><span>WT</span><strong>${ctx.weight} LB</strong></div>
        <div><span>DATE</span><strong>${ctx.formattedDate}</strong></div>
        <div><span>AMT</span><strong>$${ctx.price}</strong></div>
      </div>
      ${renderLabelBarcode(ctx.tracking)}
      <div class="slabel-fedex__from">
        FROM: ${ctx.from.name} · ${ctx.from.line1} · ${ctx.from.city}, ${ctx.from.state} ${ctx.from.zip}
      </div>
    </div>
  `;
}

function renderUspsLabel(ctx) {
  const serviceBanner = ctx.service.toUpperCase().includes('EXPRESS')
    ? 'PRIORITY MAIL EXPRESS'
    : ctx.service.toUpperCase().includes('PRIORITY')
      ? 'PRIORITY MAIL'
      : 'USPS GROUND ADVANTAGE';

  return `
    <div class="slabel slabel--usps" id="ship-label-print-area">
      <div class="slabel-usps__banner">${serviceBanner}</div>
      <div class="slabel-usps__head">
        <img class="slabel-usps__logo" src="${ctx.meta.logo}" alt="USPS" />
        <div class="slabel-usps__postage">US POSTAGE PAID<br />${ctx.formattedDate}</div>
      </div>
      <div class="slabel-usps__ship">
        <div class="slabel-usps__ship-label">DELIVER TO:</div>
        <div class="slabel-usps__name">${ctx.to.name || 'RECIPIENT'}</div>
        <div class="slabel-usps__line">${ctx.to.line1 || '—'}</div>
        <div class="slabel-usps__line slabel-usps__line--city">${ctx.to.cityLine || '—'}</div>
      </div>
      <div class="slabel-usps__details">
        <span>W ${ctx.weight} LB</span>
        <span>ZONE ${ctx.zone || '—'}</span>
        <span>$${ctx.price}</span>
      </div>
      ${renderLabelBarcode(ctx.tracking)}
      <div class="slabel-usps__tracking">${ctx.tracking}</div>
      <div class="slabel-usps__from">
        RETURN ADDRESS: ${ctx.from.name}, ${ctx.from.line1}, ${ctx.from.city}, ${ctx.from.state} ${ctx.from.zip}
      </div>
    </div>
  `;
}

function renderDhlLabel(ctx) {
  return `
    <div class="slabel slabel--dhl" id="ship-label-print-area">
      <div class="slabel-dhl__head">
        <img class="slabel-dhl__logo" src="${ctx.meta.logo}" alt="DHL" />
        <div class="slabel-dhl__service">${ctx.service.toUpperCase()}</div>
      </div>
      <div class="slabel-dhl__waybill">
        <span>Waybill</span>
        <strong>${ctx.tracking}</strong>
      </div>
      <div class="slabel-dhl__cols">
        <div class="slabel-dhl__col">
          <span class="slabel-dhl__col-label">From</span>
          <strong>${ctx.from.name}</strong>
          <span>${ctx.from.line1}</span>
          <span>${ctx.from.city}, ${ctx.from.state} ${ctx.from.zip}</span>
        </div>
        <div class="slabel-dhl__col slabel-dhl__col--to">
          <span class="slabel-dhl__col-label">To</span>
          <strong>${ctx.to.name || 'Recipient'}</strong>
          <span>${ctx.to.line1 || '—'}</span>
          <span>${ctx.to.cityLine || '—'}</span>
        </div>
      </div>
      <div class="slabel-dhl__meta">
        <span>Weight: ${ctx.weight} kg/lb</span>
        <span>Date: ${ctx.formattedDate}</span>
        <span>Ref: ${ctx.orderId}</span>
        <span>Charges: $${ctx.price}</span>
      </div>
      ${renderLabelBarcode(ctx.tracking)}
      <div class="slabel-dhl__footer">DHL Express · ${ctx.routing}</div>
    </div>
  `;
}

export function renderCarrierLabelHtml(shipment, rate, helpers) {
  const ctx = buildLabelContext(shipment, rate, helpers);

  switch (rate.carrier) {
    case 'UPS':
      return renderUpsLabel(ctx);
    case 'FedEx':
      return renderFedExLabel(ctx);
    case 'USPS':
      return renderUspsLabel(ctx);
    case 'DHL':
      return renderDhlLabel(ctx);
    default:
      return renderFedExLabel(ctx);
  }
}

export const CARRIER_LABEL_PRINT_CSS = `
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
`;

export function buildLabelPrintDocument(labelHtml, { origin = '' } = {}) {
  const assetsOrigin = origin || (typeof window !== 'undefined' ? window.location.origin : '');
  const fixedLabel = assetsOrigin
    ? labelHtml.replace(/\ssrc="\/assets\//g, ` src="${assetsOrigin}/assets/`)
    : labelHtml;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Shipping Label</title>
    <style>${CARRIER_LABEL_PRINT_CSS}</style>
  </head>
  <body>${fixedLabel}
    <script>
      window.addEventListener('load', function () {
        setTimeout(function () { window.print(); }, 500);
      });
    <\/script>
  </body>
</html>`;
}
