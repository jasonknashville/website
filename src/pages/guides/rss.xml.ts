import type { APIRoute } from 'astro';

export const prerender = true;

const site = 'https://jasonknashville.com';
const guides = [
{"title":"Nashville’s Housing Market Is Slowing, but Prices Are Holding. What Does That Mean for 2027?","description":"Nashville contracts are slowing, inventory is still ample, and mortgage rates are squeezing buying power. Here’s what buyers and sellers should watch entering 2027.","path":"/guides/nashville-housing-market-year-end-2026/","published":"Mon, 28 Dec 2026 15:00:00 GMT"},
{"title":"Builders May Be Finding the Buyers. Here’s Why Nashville Resale Sellers Should Care.","description":"New-home sales jumped even as builder sentiment stayed weak. Price cuts, incentives, and financing help may be converting buyers that resale sellers are struggling to capture.","path":"/guides/builders-finding-buyers-november-2026/","published":"Fri, 27 Nov 2026 15:00:00 GMT"},
{"title":"Nashville Builders Are Cutting Prices. Resale Sellers Should Pay Attention.","description":"Builder price cuts and incentives are becoming more common as buyer traffic weakens. Here is what Nashville-area resale sellers should watch heading into winter 2026.","path":"/guides/nashville-builder-price-cuts-november-2026/","published":"Fri, 20 Nov 2026 20:00:00 GMT"},
{"title":"Mortgage Rates Hit 7.4%. You May Not Have to Settle for That.","description":"Some Nashville-area builders offer mortgage rate incentives on select homes. Find out what to compare and request a list.","path":"/guides/nashville-builder-mortgage-rate-incentives-october-2026/","published":"Wed, 14 Oct 2026 18:00:00 GMT"},
{"title": "63% of Nashville Sales Include Seller Concessions. Plan for the Whole Deal.", "description": "What Nashville\u2019s 63.1% seller-concession rate means for pricing, negotiating offers, and protecting your net proceeds this fall.", "path": "/guides/nashville-seller-concessions-september-2026/", "published": "Sat, 19 Sep 2026 13:00:00 GMT"},
{"title": "Wilson Closings Up 15%, Rutherford Down 13%: What the Split Means for Your Next Move", "description": "Closing activity is moving in different directions in Wilson and Rutherford. Here is what the county comparison can—and cannot—tell buyers and sellers.", "path": "/guides/wilson-rutherford-housing-market-split-2026/", "published": "Tue, 15 Sep 2026 13:00:00 GMT"},
{"title": "Mortgage Rates Crossed 7%. What Should Nashville Sellers Do This Fall?", "description": "What higher mortgage rates mean for Nashville pricing, seller concessions, builder competition, and the usual return to activity after Labor Day.", "path": "/guides/nashville-7-percent-mortgage-rates-fall-2026/", "published": "Mon, 14 Sep 2026 14:30:00 GMT"},
  {
    title: 'Canebrake at Hickory Hills: A Resident’s Guide',
    description: 'A firsthand guide to this Old Hickory new-construction neighborhood, including current prices, market history, the pool, Wilson County schools, and what buyers should compare.',
    path: '/guides/canebrake-old-hickory-tn/',
    published: 'Mon, 31 Aug 2026 19:00:00 GMT',
  },
  {
    title: 'Nashville Condos Are Repricing—and Buyers Are Responding',
    description: 'A recent-buyer resale sample shows Nashville condo sellers increasingly accepting losses while condo contract activity rises. That may be the market’s clearest example of price discovery beginning to work.',
    path: '/guides/nashville-condos-repricing-buyers-responding/',
    published: 'Mon, 31 Aug 2026 13:00:00 GMT',
  },
  {
    title: 'Nashville Buyers Have Leverage—Here’s How to Use It',
    description: 'Seller concessions are unusually common in Nashville. Here is how buyers can compare a price cut, closing-cost credit, rate buydown, and repair credit.',
    path: '/guides/nashville-seller-concessions-2026/',
    published: 'Fri, 28 Aug 2026 13:00:00 GMT',
  },
  {
    title: 'Nashville Homeowners May Have More Options Than They Think',
    description: 'Mortgage rates can make moving feel like a nonstarter. Record homeowner equity may give some Nashville owners more flexibility than the rate alone suggests.',
    path: '/guides/nashville-home-equity-options/',
    published: 'Wed, 26 Aug 2026 13:00:00 GMT',
  },
  {
    title: 'Could Nashville’s Housing Standoff Turn Into a Crash?',
    description: 'Florida and Las Vegas share pieces of Nashville’s post-boom setup. The differences show which warning signs matter—and what would have to change before “slow” becomes “crash.”',
    path: '/guides/could-nashville-housing-market-crash/',
    published: 'Tue, 25 Aug 2026 13:00:00 GMT',
  },
  {
    title: 'Nashville’s Contract Pipeline Is Getting Weaker.',
    description: 'Detached-house contracts under $300,000 are down at least 21% from each of the past three years. Here’s why that leading signal matters more than the latest closing data.',
    path: '/guides/nashville-contract-pipeline-weaker/',
    published: 'Mon, 24 Aug 2026 13:00:00 GMT',
  },
  {
    title: 'The Market Isn’t Crashing. It’s Stuck.',
    description: 'More inventory, longer days on market, fewer contracts—and prices that still are not falling very much. Here’s why Greater Nashville looks more like a bid/ask standoff than a classic housing crash.',
    path: '/guides/why-the-market-feels-stuck/',
    published: 'Fri, 21 Aug 2026 13:00:00 GMT',
  },
];

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

export const GET: APIRoute = () => {
  const items = guides.map((guide) => {
    const url = `${site}${guide.path}`;
    return `
      <item>
        <title>${escapeXml(guide.title)}</title>
        <link>${url}</link>
        <guid isPermaLink="true">${url}</guid>
        <pubDate>${guide.published}</pubDate>
        <description>${escapeXml(guide.description)}</description>
      </item>`;
  }).join('');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
    <rss version="2.0">
      <channel>
        <title>Jason Kaczmarski Guides</title>
        <link>${site}/guides/</link>
        <description>Plain-English market notes and Middle Tennessee real estate guidance from Jason Kaczmarski.</description>
        <language>en-us</language>
        <lastBuildDate>${guides[0].published}</lastBuildDate>${items}
      </channel>
    </rss>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
