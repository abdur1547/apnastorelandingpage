import{i as l}from"./productGrid.DADCG3IR.js";const s=(e="")=>/best\s*-?seller/i.test(e);l(document.querySelector("[data-bestsellers]"),e=>[...e].sort((t,r)=>Number(s(r.badge))-Number(s(t.badge))));
