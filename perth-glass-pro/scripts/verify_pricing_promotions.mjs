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

  // Google doesn't allow rewards for reviews, so no offer may ask for a review or testimonial in return.
  const reviewConditions = [
    'Share a Customer Testimonial',
    'Trustpilot/Google review',
    'Customer Video/Trustpilot Review',
    'testimonial or verified Trustpilot review',
    'solar cleaning with customer review',
  ].filter(phrase => html.includes(phrase));
  console.log('No offer asks for a review in return:', reviewConditions.length === 0, reviewConditions);
}

checkPricing().catch(console.error);
