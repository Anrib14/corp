import {calculate} from './metrics.mjs?v=0.2.1';
export function parseCSV(text) {
 text=text.replace(/^\uFEFF/,''); const rows=[];let row=[],field='',quoted=false,closed=false;
 for(let i=0;i<text.length;i++){const c=text[i];
  if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
  if(c==='"'&&field===''&&!closed){quoted=true;continue;}
  if(c===','||c==='\r'||c==='\n'){row.push(field);field='';closed=false;if(c!==','){if(c==='\r'&&text[i+1]==='\n')i++;if(row.some(x=>x.trim()!==''))rows.push(row);row=[];}continue;}
  if(closed||c==='"')throw new Error('Invalid CSV quoting.');field+=c;
 }
 if(quoted)throw new Error('Unclosed quoted field.');
 row.push(field);if(row.some(x=>x.trim()!==''))rows.push(row);return rows;
}
export function analyzeCSV(text){
 const rows=parseCSV(text);const fields=['spend','impressions','clicks','conversions','revenue','variableCost'];
 const headers=rows.shift()?.map(x=>x.trim())||[];
 if(headers.length!==7||new Set(headers).size!==7||!['name',...fields].every(x=>headers.includes(x)))throw new Error('Use the seven template headers.');
 if(!rows.length)throw new Error('No data rows.');
 if(rows.length>10000)throw new Error('Use up to 10,000 rows.');
 const totals=Object.fromEntries(fields.map(k=>[k,0]));
 const results=rows.map((row,i)=>{if(row.length!==headers.length)throw new Error('Incorrect column count in row '+(i+2));const obj=Object.fromEntries(headers.map((h,j)=>[h,row[j]]));if(!obj.name.trim())throw new Error('Missing name in row '+(i+2));const nums=Object.fromEntries(fields.map(k=>[k,obj[k].trim()===''?NaN:Number(obj[k])]));const metrics=calculate(nums);for(const k of fields)totals[k]+=nums[k];return {name:obj.name,spend:nums.spend,...metrics};});
 return {rows:results.sort((a,b)=>b.profit-a.profit),totals:{...totals,...calculate(totals)}};
}
export function pacing({budget,spent,days,elapsed}){
 if([budget,spent,days,elapsed].some(x=>!Number.isFinite(x)||x<0)||!Number.isInteger(days)||!Number.isInteger(elapsed)||days<1||elapsed>days)throw new Error('Use a valid budget and completed days between zero and total days.');
 const planned=budget*elapsed/days;const remaining=budget-spent;
 return {planned,variance:spent-planned,remaining,requiredDaily:elapsed<days?Math.max(0,remaining)/(days-elapsed):null,projected:elapsed>0?spent/elapsed*days:null};
}