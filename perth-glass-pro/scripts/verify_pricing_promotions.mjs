import { readFileSync } from 'node:fs';

async function checkPricing() {
  const res = await fetch('http://localhost:3000/pricing');
  console.log('PRICING STATUS:', res.status);
  const html = await res.text();
  
  const offersFound = [
    'The Summer Biannual Agreement',
    'The Roof-to-Glass Gutter Combo',
    'The Luxury Interior Detailing Bonus',
    'The Summer Solar Bonus',
    'The Perth Summer Alfresco &amp; Pool Entertainer',
    'The Summer Solar &amp; Glass Power Combo',
    'Double-Storey Summer Refresh Guarantee'
  ].map(title => ({
    title,
    found: html.includes(title)
  }));
  console.log('OFFERS IN DOM:', offersFound);
  console.log('All 7 offers present:', offersFound.every(o => o.found));

  // Google doesn't allow rewards for reviews, so no offer may ask for a review or testimonial in return. The terms only
  // render once opened, so the offers' source file is checked as well as the page.
  const source = readFileSync(new URL('../components/SummerPromotions.tsx', import.meta.url), 'utf8');
  const reviewConditions = [
    ...(source.match(/[^\n]*(testimonial|trustpilot|google review)[^\n]*/gi) ?? []),
    ...['Customer Testimonial', 'Trustpilot/Google review', 'with customer review'].filter(phrase => html.includes(phrase)),
  ];
  console.log('No offer asks for a review in return:', reviewConditions.length === 0, reviewConditions);
}

checkPricing().catch(console.error);
