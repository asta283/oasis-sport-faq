'use strict';
// Freigabelink des Microsoft-Forms-Schulformulars.
const TICKET_URL = 'https://forms.cloud.microsoft/e/yG60ikHaRD';
const search = document.querySelector('#search');
const clear = document.querySelector('#clear');
const filters = [...document.querySelectorAll('.filter')];
const sections = [...document.querySelectorAll('.faq-category')];
const counter = document.querySelector('#result-count');
const expand = document.querySelector('#expand');
let active = 'all';
const normalize = text => text.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss');
function visibleQuestions(){return sections.filter(s=>!s.hidden).flatMap(s=>[...s.querySelectorAll('details')].filter(d=>!d.hidden));}
function updateExpand(){const items=visibleQuestions();expand.hidden=!items.length;expand.textContent=items.length&&items.every(d=>d.open)?'Alle zuklappen':'Alle aufklappen';}
function update(){const terms=normalize(search.value.trim()).split(/\s+/).filter(Boolean);let total=0;for(const section of sections){let count=0;const matchesCategory=active==='all'||active===section.dataset.category;for(const item of section.querySelectorAll('details')){const haystack=normalize(item.textContent+' '+section.querySelector('h2').textContent);const match=matchesCategory&&terms.every(t=>haystack.includes(t));item.hidden=!match;if(match)count++;}section.hidden=count===0;section.querySelector('.category-count').textContent=count===1?'1 Frage':`${count} Fragen`;total+=count;}counter.textContent=total===1?'1 passende Frage':`${total} passende Fragen`;document.querySelector('#empty').hidden=total!==0;clear.hidden=!search.value;updateExpand();}
function setFilter(value){active=value;filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));update();}
filters.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));search.addEventListener('input',update);clear.addEventListener('click',()=>{search.value='';update();search.focus();});document.querySelector('#reset').addEventListener('click',()=>{search.value='';setFilter('all');search.focus();});expand.addEventListener('click',()=>{const items=visibleQuestions();const open=!items.every(d=>d.open);items.forEach(d=>d.open=open);updateExpand();});document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',updateExpand));
if(TICKET_URL){try{const url=new URL(TICKET_URL);if(url.protocol==='https:'){const link=document.querySelector('#ticket-link');link.href=url.href;link.hidden=false;document.querySelector('#ticket-placeholder').hidden=true;document.querySelector('#ticket-note').textContent='Hinweis: Dieses Servicecenter dient Demonstrationszwecken. Bitte verwenden Sie nur fiktive Testdaten.';}}catch(e){console.warn('Ungültiger Formularlink.');}}
update();
