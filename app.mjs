import {formatMetric,calculate,forecast,utm} from './metrics.mjs?v=0.2.1';
import {analyzeCSV,pacing} from './analytics.mjs?v=0.2.1';
const $=id=>document.getElementById(id);
const numbers=form=>Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v===''?NaN:Number(v)]));
const fmt = (value, type) => formatMetric(value, type, $('currency').value);
let rows=[],generated='';
function render(el,entries){el.replaceChildren();for(const [label,value] of entries){const d=document.createElement('div');d.className='metric';const s=document.createElement('span');s.textContent=label;const b=document.createElement('strong');b.textContent=value;d.append(s,b);el.append(d);}}
function campaign(){$('export').disabled=true;rows=[];const r=calculate(numbers($('campaign')));rows=[['Net profit',fmt(r.profit)],['ROAS',fmt(r.roas,'multiple')],['ROI on ad spend',fmt(r.roi,'percent')],['CPA',fmt(r.cpa)],['CPC',fmt(r.cpc)],['CPM',fmt(r.cpm)],['CTR',fmt(r.ctr,'percent')],['Conversion rate',fmt(r.cvr,'percent')],['Break-even CPA',fmt(r.breakEvenCpa)],['Break-even ROAS',fmt(r.breakEvenRoas,'multiple')]];render($('campaign-results'),rows);$('export').disabled=false;}
function plan(){const r=forecast(numbers($('plan')));render($('plan-results'),[['Profit per conversion',fmt(r.margin)],['Required conversions',fmt(r.conversions,'count')],['Ad budget',fmt(r.budget)],['Net payout total',fmt(r.revenue)]]);if(r.conversions===null){const p=document.createElement('p');p.textContent='Positive target profit is not achievable at this CPA and payout.';$('plan-results').append(p);}}
function pace(){const r=pacing(numbers($('pace-form')));render($('pace-results'),[['Planned spend',fmt(r.planned)],['Spend above plan',fmt(r.variance)],['Remaining budget',fmt(r.remaining)],['Required daily spend',fmt(r.requiredDaily)],['Projected total',fmt(r.projected)]]);}
function bind(form,output,fn){$(form).addEventListener('submit',e=>{e.preventDefault();try{fn();}catch(err){$(output).textContent=err.message;}});}
bind('campaign','campaign-results',campaign);bind('plan','plan-results',plan);bind('pace-form','pace-results',pace);
bind('utm','utm-result',()=>{generated='';$('copy').disabled=true;const {base,...fields}=Object.fromEntries(new FormData($('utm')));generated=utm(base,fields);$('utm-result').textContent=generated;$('copy').disabled=false;$('copy').textContent='Copy link';});
$('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(generated);$('copy').textContent='Copied';}catch{$('copy').textContent='Select and copy the link manually';}});
$('export').addEventListener('click',()=>{const csv=[['Metric','Value'],...rows].map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='corp-performance.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$('csv-file').addEventListener('change',async()=>{const f=$('csv-file').files[0];if(!f)return;try{if(f.size>2000000)throw new Error('File exceeds 2 MB.');$('csv-text').value=await f.text();}catch(e){$('csv-summary').textContent=e.message;}});
function report(){const table=$('csv-table');table.hidden=true;const tbody=table.querySelector('tbody');tbody.replaceChildren();try{const source=$('csv-text').value;if(new Blob([source]).size>2000000)throw new Error('CSV exceeds 2 MB.');const r=analyzeCSV(source);render($('csv-summary'),[['Total spend',fmt(r.totals.spend)],['Total profit',fmt(r.totals.profit)],['Overall ROAS',fmt(r.totals.roas,'multiple')],['Overall CPA',fmt(r.totals.cpa)],['Rows',fmt(r.rows.length,'count')]]);const fragment=document.createDocumentFragment();for(const row of r.rows){const tr=document.createElement('tr');for(const v of [row.name,fmt(row.spend),fmt(row.profit),fmt(row.roas,'multiple'),fmt(row.cpa),fmt(row.ctr,'percent'),fmt(row.cvr,'percent')]){const td=document.createElement('td');td.textContent=v;tr.append(td);}fragment.append(tr);}tbody.append(fragment);table.hidden=false;}catch(e){$('csv-summary').textContent=e.message;}}
$('analyze').addEventListener('click',report);
for(const b of document.querySelectorAll('[data-tab]'))b.addEventListener('click',()=>{for(const t of document.querySelectorAll('[data-tab]')){const active=t===b;t.setAttribute('aria-pressed',String(active));$(t.dataset.tab).hidden=!active;}});
const calculators = [
  ['campaign', 'campaign-results', campaign],
  ['plan', 'plan-results', plan],
  ['pace-form', 'pace-results', pace]
];

function refresh() {
  for (const [id, output, run] of calculators) {
    if ($(id).checkValidity()) {
      try { run(); }
      catch (error) { $(output).textContent = error.message; }
    }
  }
  report();
}

for (const [id, output] of calculators) {
  $(id).addEventListener('input', () => {
    $(output).replaceChildren();
    if (id === 'campaign') $('export').disabled = true;
  });
}

const samples = [
  [1000, 1800, 200, 100000, 2000, 40],
  [600, 1200, 0, 48000, 960, 60],
  [1500, 1400, 350, 80000, 1200, 20]
];
for (const button of document.querySelectorAll('[data-sample]')) {
  button.onclick = () => {
    const values = samples[button.dataset.sample];
    ['spend', 'revenue', 'variableCost', 'impressions', 'clicks', 'conversions']
      .forEach((key, i) => { $('campaign').elements[key].value = values[i]; });
    campaign();
  };
}
$('currency').onchange = refresh;
refresh();