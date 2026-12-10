# Growth Meister AI — website

Website of **Avik Chattopadhyay & Jaideep Singh GbR** (Growth Meister AI): growth and profitability services for independent restaurants. The services cover delivery platform optimization (DoorDash, Uber Eats, Grubhub), local SEO & GEO, video content and Meta/TikTok ads, influencer partnerships, human-in-the-loop review responses, menu engineering, sales and profit analytics, direct ordering websites, catering and new revenue channels, and operations consulting.

## Structure
| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | All services (with anchors `#delivery`, `#reviews`, `#menu`, `#analytics`, `#direct`, `#seo`, `#video`, `#influencers`, `#catering`, `#operations`, `#consulting`) |
| `case-studies.html` | Case studies (Lotus Cuisine of India, Indian Spices & Groceries, Lotus Market, Café Leila) |
| `how-it-works.html` | Process |
| `about.html` | About & team |
| `pricing.html` | Pricing: Lehrling $599, Geselle $1,299, Meister $2,499 (+$600/mo per extra location), à la carte from $99, plan calculator |
| `contact.html` | Free introductory call with direct Calendly booking |
| `grocers.html` | Online ordering for independent grocers |
| `restaurant-profit-analysis.html` | Channel profitability analysis for restaurants |
| `impressum.html` | Impressum (§ 5 DDG) |
| `datenschutz.html` | Datenschutzerklärung / privacy policy |
| `terms.html` | Terms of service (AGB) |
| `assets/` | Stylesheet, script, favicon |

Plain static HTML/CSS, no build step and no external fonts or trackers (GDPR-friendly).

## Publishing on GitHub Pages
Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)`.
Live at https://www.growth-meister.com (custom domain set via the `CNAME` file; DNS at Porkbun).

## Legal entity
Avik Chattopadhyay & Jaideep Singh GbR · Berner Weg 67b, 22393 Hamburg, Germany · growth.meister.ai@gmail.com


## Measuring acquisition

Verify the domain in Google Search Console and submit `https://www.growth-meister.com/sitemap.xml`. Search Console reports search impressions and clicks.

Use campaign links such as `https://www.growth-meister.com/grocers.html?utm_source=instagram&utm_medium=social&utm_campaign=grocery_outreach`. The site passes standard UTM labels through page links and into Calendly without storing them in the browser. Use a test booking to confirm the labels appear in your Calendly account before relying on them for reporting. Count completed bookings separately from search clicks and calendar visits.
