# Check log: how each deal was found and checked

All checks were made on **2026-11-28 between 00:36 and 00:42 UTC (09:36–09:42 JST)** with `curl` from the build session.
Times are in JST. Prices are in USD.

## Sources fetched

| Time (JST) | Source | URL | What it showed |
|---|---|---|---|
| 09:36 | Slickdeals front-page RSS | https://slickdeals.net/newsearch.php?mode=frontpage&searcharea=deals&searchin=first&rss=1 | 25 live front-page deals. Thread pages hide store URLs behind encrypted redirects, so none are listed as deals here. |
| 09:37 | Tom's Guide, "Black Friday 2026 deals" roundup (page stamped updated 2026-11-27T21:16:18Z) | https://www.tomsguide.com/black-friday-deals-and-sales | About 95 deal widgets, each with `data-editorial-price`, `data-editorial-was-price`, `data-merchant-name` and a store link carrying the direct product URL (affiliate wrappers and tracking tags removed). |
| 09:39 | Dell.com product page | https://www.dell.com/en-us/shop/cty/spd/xps13dx13260 | "Dell Price $549.99", list $749.99, $200 off. |
| 09:39 | Therabody.com product page | https://www.therabody.com/products/theragun-prime-plus | Offer JSON `"price": 349.99`, shown as $349.99, struck through at $429.99. No coupon was needed when checked. |
| 09:39 | Walmart, Amazon, HOKA, Brooks product pages | (store URLs below) | Bot wall or 403 (Walmart and Amazon served captcha pages). For these deals the price was read from Tom's Guide, which names the store. |
| 09:40–09:42 | Slickdeals search RSS, one query per product | `https://slickdeals.net/newsearch.php?q=<product>&searcharea=deals&searchin=first&rss=1` | Dated earlier posts and prices, used as the evidence for each deal signal. |

## One line per deal

Format: deal · price read (sale / usual) · where · evidence for the signal (Slickdeals search, dated posts)

1. Apple AirPods Pro 3 · Walmart $149 / $249 · Tom's Guide (store link walmart.com/ip/AirPods-Pro-3/17835006350) · Tom's Guide price check: Amazon $149, Best Buy $179. Slickdeals 27 Nov: Best Buy $150. → STRONG PRICE
2. Beats Studio Pro · Walmart $99 / $299 · Tom's Guide (walmart.com/ip/…/20630967817) · Tom's Guide calls it an all-time low. Slickdeals: $139.95 on 19 Nov, $99 on 23 Nov. → NEW LOW
3. Beats 360 · Walmart $249 / $349 · Tom's Guide (walmart.com/ip/…/20763163994) · Slickdeals: $349.99 at Best Buy on 11 Oct, $249.95 on 19 Nov. → STRONG PRICE
4. Hisense 65" M7 (65M7SR) · Best Buy $399 / $699 · Tom's Guide (bestbuy.com …/J3Z9Z424S3/sku/6686980) · Slickdeals: $700 on 31 Oct, $409.99 on 16 Nov, $399.99 on 20 Nov. → STRONG PRICE
5. LG 48" B6 OLED · Best Buy $599 / $1,199 · Tom's Guide (bestbuy.com …/JJ8VPZZCTJ) · Slickdeals: $599.99 on 30 Oct and on 20 Nov. → ROUTINE SALE
6. LG 55" C6 OLED · Best Buy $999 / $1,999 · Tom's Guide (bestbuy.com …/JJ8VPZKKP3). Tom's Guide says "lowest price ever", but Slickdeals shows $949.99 on 15 Nov, $799.99 on 16 Nov and Amazon at $999.99 on 27 Nov. → INFLATED
7. TCL 98" Q-Series (98Q51BG) · Walmart $898 / $1,499 · Tom's Guide (walmart.com/ip/…/20226268028) · Slickdeals: same $898 at Walmart on 12 Nov. → ROUTINE SALE
8. Sony 65" Bravia 6 OLED (K-65A60) · Amazon $1,198 / $1,999 · Tom's Guide (amazon.com/dp/B0HB8PKJG4) · Slickdeals: $1,198 on 27 Oct, $958.40 on 26 Nov. → ROUTINE SALE
9. TCL 65" QM64L · Amazon $499 / $649 · Tom's Guide (amazon.com/dp/B0GP9YQ4TS) · Slickdeals: $529.99 in Jun–Jul, $499.99 on 26 Nov. → STRONG PRICE
10. Dell XPS 13 (2026) · Dell $549.99 / $749.99 · **Dell.com product page, read directly** · Tom's Guide: cheapest all year. Slickdeals: $549.99 on 23 Nov. → NEW LOW
11. LG gram Book 15 · Best Buy $599 / $999 · Tom's Guide (bestbuy.com …/JJ8VPZZFYL/sku/6680726) · Slickdeals: $599.99 at Best Buy on 17 Oct and 12 Nov. Tom's Guide notes the pre-hike MSRP was $749. → INFLATED
12. MSI Vector 16 HX AI (RTX 5070 Ti) · Newegg $1,599 / $1,999 · Tom's Guide (newegg.com …/2WC-000C-0JJ10) · Slickdeals: $1,399 at Walmart on 21 Sep. Tom's Guide says the MSRP was padded. → INFLATED
13. Apple 13" MacBook Air M5 · Amazon $1,049 / $1,299 · Tom's Guide (amazon.com/dp/B0GR19X8DC) · Slickdeals: Best Buy $999 on 26 Nov. → ROUTINE SALE
14. Sony WH-1000XM6 · Amazon $348 / $459 · Tom's Guide (amazon.com/dp/B0G6J3SV7P) · Slickdeals: $348 on 19 Nov, $293 on 20 Nov, $278.40 on 27 Nov. → ROUTINE SALE
15. Bose QuietComfort Headphones · Amazon $169 / $359 · Tom's Guide (amazon.com/dp/B0FLYG9C4N) · Slickdeals: Bose.com $169 on 26 Nov. → STRONG PRICE
16. KitchenAid Deluxe 4.5-Qt (KSM97CU) · Walmart $279 / $449 · Tom's Guide (walmart.com/ip/…/5152138331) · Slickdeals: $279 on 7 Oct 2025 and 6 Jan 2026, $170 on 30 Jan 2026. → ROUTINE SALE
17. Ninja Air Fryer Pro AF141 · Amazon $78 / $129 · Tom's Guide (amazon.com/dp/B0CSZ7WBYW) · Slickdeals: $71.99 at Target on 13 Jul, $79.99 on 25 Oct and 20 Nov. → ROUTINE SALE
18. Roborock Saros 20 · Amazon $989 / $1,599 · Tom's Guide (amazon.com/dp/B0G64MM1HM) · Slickdeals: $1,200 on 29 Aug, $1,180 on 6 Oct, $989.99 on 19 Nov. → STRONG PRICE
19. Gotham Steel 20-Piece set (Graphite) · The Home Depot $139 / $199 · Tom's Guide (homedepot.com/p/…/307959072) · Slickdeals: other 20-piece Gotham Steel sets at $95.99 (Nov 2024) and $89.99 (Dec 2025). → ROUTINE SALE
20. Blink Mini 2K+ · Amazon $15 / $39 · Tom's Guide (amazon.com/dp/B0F3BC8661) · Slickdeals: $14.39 on 17 Nov, Best Buy $15.99 on 19 Nov. → ROUTINE SALE
21. Ring Battery Doorbell 2K (2nd gen) · Amazon $39 / $99 · Tom's Guide (amazon.com/dp/B0FHJ7TKZM) · Slickdeals: $38.99 on 26 Nov. → STRONG PRICE
22. Amazon Fire TV Stick 4K (2026) · Amazon $19 / $59 · Tom's Guide (amazon.com/dp/B0G4XRP464) · Slickdeals: $24.99 on 7 Nov and 13 Nov. → NEW LOW
23. Nintendo Switch 2 + Mario Kart World bundle · Amazon $499 / $549 · Tom's Guide (amazon.com/dp/B0HGHB3V16) · Slickdeals: Walmart $499 and Best Buy $499.99 on 22 Nov, Target $499.99 from 22 Nov. → ROUTINE SALE
24. PS5 DualSense controller · Amazon $54 / $74 · Tom's Guide (amazon.com/dp/B0FY6Y9WZT) · Slickdeals: QVC from $44.98 on 26 Nov, $48.59 on 27 Nov. → ROUTINE SALE
25. The Last of Us Part I (PS5) · Amazon $28 / $69 · Tom's Guide (amazon.com/dp/B0B3QWRQL8) · Slickdeals: $30 on 26 Oct, $28.49 on 16 Nov. → ROUTINE SALE
26. LG UltraGear 34" OLED (34GS95QE-B) · LG $699 / $1,299 · Tom's Guide (lg.com/us/monitors/lg-34gs95qe-b-gaming-monitor). LG's page loads its price by script, so it could not be read with curl. Slickdeals: $699.97 on 17 Nov. → STRONG PRICE
27. Apple Watch SE 3 (GPS, 42mm) · Amazon $179 / $249 · Tom's Guide (amazon.com/dp/B0HJ9ZNRKT) · Slickdeals: 40mm $169 on 22 Nov, 40mm $179 on 27 Nov. → ROUTINE SALE
28. Oura Ring 5 · Amazon $299 / $399 · Tom's Guide (amazon.com/dp/B0GRJZZ885) · Slickdeals: $299 on 21, 23 and 26 Nov. Sam's Club $299 plus $40 Sam's Cash. → ROUTINE SALE
29. Google Fitbit Inspire 3 · Best Buy $69 / $99 · Tom's Guide (bestbuy.com …/J3GWJ6S29F/sku/6514030) · Slickdeals: Amazon $69.95 on 6 Oct and 29 Oct. → ROUTINE SALE
30. Theragun Prime Plus · Therabody $349.99 / $429.99 · **Therabody.com product page, read directly** · Slickdeals: Costco bundle with charging stand $319.99 on 9 Oct and 26 Nov. → ROUTINE SALE
31. HOKA Tecton X 3 (women's) · HOKA $165 / $275 · Tom's Guide (hoka.com …/1155114.html). HOKA's page timed out for curl. Tom's Guide's tester has "never seen it this cheap", and Slickdeals has no earlier post for this shoe. → NEW LOW
32. Kindle Colorsoft (16 GB) · Amazon $169 / $289 · Tom's Guide (amazon.com/dp/B0CGVSKR1G) · Slickdeals: $183.97 bundle on 21 Nov, $169.99 on 24 Nov. → STRONG PRICE

## Left out on purpose

- Slickdeals front-page deals (Samsung Odyssey G5 at Walmart, RYOBI 10-tool kit, Milwaukee M12 battery and others): the threads hide the store URL, and one Odyssey G5 comment already reported $279. No store link could be confirmed without guessing.
- Apple MacBook Neo: Tom's Guide listed it at both $599 and $649 on the same page, so its price was unclear.
- Whoop 5.0, Garmin Forerunner 170, Leesa: no price history could be found to support a signal.
