import{b as i}from"./format.Vg4k8dc7.js";function r(t){const n=t.replace(/\D/g,"").replace(/^00/,"");return n.startsWith("0")?`92${n.slice(1)}`:n}function u(t,n=""){const o=r(t);return o?`https://wa.me/${o}${n?`?text=${encodeURIComponent(n)}`:""}`:""}const s=t=>[t.title,`Code: ${t.code}`,t.variantName&&`Option: ${t.variantName}`,t.stitching,t.size&&`Size: ${t.size}`,t.quantity&&`Quantity: ${t.quantity}`].filter(Boolean).join(`
`),l=t=>`Gift wrap: yes${t.giftNote?`, with the note "${t.giftNote}"`:""}`,a=t=>[t.personalisation&&`Personalisation: "${t.personalisation}"`,t.giftWrap&&l(t)].filter(Boolean);function p(t,n){const o=n.filter(e=>a(e).length>0).map(e=>`${e.title} (${e.code}) x ${e.quantity}. ${a(e).join(". ")}`);return[t,...o].filter(Boolean).join(`
`)}function $(t){return`Assalam o alaikum, I would like to order:

${[s(t),...a(t),t.url].join(`
`)}`}function f(t){const{url:n,...o}=t;return`Assalam o alaikum, please tell me when this is back in stock:

${s(o)}
${n}`}function h(t){return[`Assalam o alaikum, I would like to place this order (${t.orderId}):`,...t.items.map(s),`Total: ${i(t.totalAmount)}, Cash on Delivery`,[t.customerName,t.customerPhone,[t.deliveryAddress,t.city].filter(Boolean).join(", "),t.orderNotes&&`Notes: ${t.orderNotes}`].filter(Boolean).join(`
`)].join(`

`)}export{p as n,h as o,$ as p,f as r,u as w};
