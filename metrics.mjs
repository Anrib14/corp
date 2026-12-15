export function calculate({spend,impressions,clicks,conversions,revenue,variableCost}) {
 const inputs=[spend,impressions,clicks,conversions,revenue,variableCost];
 if (![impressions, clicks, conversions].every(Number.isSafeInteger)) throw new Error("Use whole numbers for impressions, clicks and conversions.");
 if(inputs.some(x=>!Number.isFinite(x)||x<0)) throw new Error('Enter non-negative, finite values.');
 const div=(a,b)=>b>0?a/b:null;
 const contribution=revenue-variableCost;
 return {profit:contribution-spend,roas:div(revenue,spend),roi:div(contribution-spend,spend),cpa:div(spend,conversions),cpc:div(spend,clicks),cpm:div(spend*1000,impressions),ctr:div(clicks,impressions),cvr:div(conversions,clicks),breakEvenCpa:div(contribution,conversions),breakEvenRoas:contribution>0?revenue/contribution:null};
}
export function forecast({payout,cpa,goal}) {
 if([payout,cpa,goal].some(x=>!Number.isFinite(x)||x<0)) throw new Error('Enter non-negative, finite values.');
 const margin=payout-cpa;
 if(margin<=0) return {margin,conversions:null,budget:null,revenue:null};
 const conversions=Math.ceil(goal/margin);
 return {margin,conversions,budget:conversions*cpa,revenue:conversions*payout};
}
export function utm(base, fields) {
 const url=new URL(base);
 if(!['http:','https:'].includes(url.protocol)) throw new Error('Use an HTTP or HTTPS URL.');
 for(const [key,value] of Object.entries(fields)) if(value.trim()) url.searchParams.set('utm_'+key,value.trim());
 return url.toString();
}

export function formatMetric(value, type = 'money', currency = 'USD') {
  if (!Number.isFinite(value)) return '—';
  const style = type === 'money' ? 'currency' : type === 'percent' ? 'percent' : 'decimal';
  return new Intl.NumberFormat('en-US', {
    style, currency, maximumFractionDigits: 2
  }).format(value) + (type === 'multiple' ? '×' : '');
}
