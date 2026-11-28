// Friday Verdict — deal data.
// Every deal below was found and price-checked by the agent on 2026-11-28
// against a live deals source (PC Guide, GaGadget, ComicBook.com, TradingView
// News/Benzinga, and a live-checked Walmart/Target/Best Buy roundup). Each
// entry keeps the product, store, store link, sale price, usual price, the
// time the price was checked, and the source that showed it. Prices are USD.
// Where a source published the exact store product page, the link is that
// page; otherwise the link is the store's own search for the exact product
// name. "recordLow" and "note" repeat only what the source itself said.

export const CHECKED_AT = '2026-11-28T01:05:00Z';

const amz = (q) => 'https://www.amazon.com/s?k=' + encodeURIComponent(q);
const wmt = (q) => 'https://www.walmart.com/search?q=' + encodeURIComponent(q);
const bby = (q) => 'https://www.bestbuy.com/site/searchpage.jsp?st=' + encodeURIComponent(q);
const tgt = (q) => 'https://www.target.com/s?searchTerm=' + encodeURIComponent(q);
const fan = (q) => 'https://www.fanatical.com/en/search?search=' + encodeURIComponent(q);

export const DEALS = [
  // ---- TVs ----
  { product: 'TCL 65" QM8L Mini-LED 4K TV', store: 'Amazon', link: amz('TCL 65 QM8L Mini LED TV'), salePrice: 998, usualPrice: 2500, category: 'TVs', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Hisense 85" U6 Pro 4K TV', store: 'Amazon', link: amz('Hisense 85 U6 Pro'), salePrice: 947.99, usualPrice: 1999.99, category: 'TVs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Sony 77" BRAVIA 6 OLED 4K TV', store: 'Amazon', link: amz('Sony 77 BRAVIA 6 OLED'), salePrice: 1798, usualPrice: 2999.99, category: 'TVs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'LG 77" C6 OLED evo 4K TV', store: 'Amazon', link: amz('LG 77 C6 OLED evo'), salePrice: 1899.99, usualPrice: 2499.99, category: 'TVs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '$600 off list price.' },
  { product: 'Hisense 75" U6 Pro Mini-LED 4K TV', store: 'Amazon', link: amz('Hisense 75 U6 Pro Mini LED'), salePrice: 699.99, usualPrice: 1399.99, category: 'TVs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: 'Half price.' },
  { product: 'LG 65" B6 OLED TV', store: 'Amazon', link: amz('LG 65 B6 OLED'), salePrice: 900, usualPrice: 2000, category: 'TVs', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Lowest on record, but its usual street price has been closer to $1,050 than list.', caveat: true },
  { product: 'TCL 98" QM7L Mini-LED TV', store: 'Amazon', link: amz('TCL 98 QM7L'), salePrice: 1998, usualPrice: 4000, category: 'TVs', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Hisense 65" U7SG Gaming TV', store: 'Amazon', link: amz('Hisense 65 U7SG'), salePrice: 798, usualPrice: 1498, category: 'TVs', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Lowest Amazon price on record.' },
  { product: 'Hisense 65" H5R1 4K Roku TV', store: 'Walmart', link: wmt('Hisense 65 H5R1 4K Roku TV'), salePrice: 228, usualPrice: 398, category: 'TVs', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '' },
  { product: 'TCL 65" 4K Fire TV (2026)', store: 'Best Buy', link: bby('TCL 65 4K Fire TV'), salePrice: 229.99, usualPrice: 469.99, category: 'TVs', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '$240 off.' },
  { product: 'VIZIO 75" Quantum QLED TV', store: 'Walmart', link: 'https://www.walmart.com/ip/19310915562', salePrice: 348, usualPrice: 428, category: 'TVs', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },

  // ---- Laptops & PCs ----
  { product: 'HP OmniBook 5 14" OLED Touchscreen Laptop', store: 'Best Buy', link: bby('HP OmniBook 5 14 OLED'), salePrice: 449.99, usualPrice: 799.99, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '$350 off.' },
  { product: 'Apple MacBook Air 13" (M5)', store: 'Best Buy', link: bby('MacBook Air 13 M5'), salePrice: 1049, usualPrice: 1299, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '$250 reduction.' },
  { product: 'Dell 15.6" Touch Laptop', store: 'Walmart', link: 'https://www.walmart.com/ip/15828702851', salePrice: 449, usualPrice: 849.99, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
  { product: 'HP HyperX OMEN 16 OLED Gaming Laptop', store: 'Amazon', link: amz('HP HyperX OMEN 16 OLED'), salePrice: 2399, usualPrice: 3199, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'CyberPowerPC RTX 5060 Ti Gaming PC', store: 'Amazon', link: amz('CyberPowerPC RTX 5060 Ti'), salePrice: 1299.99, usualPrice: 1629.99, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'MSI Prestige 16 Flip Laptop', store: 'Amazon', link: amz('MSI Prestige 16 Flip'), salePrice: 1789, usualPrice: 2149, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'Lenovo Legion Pro 7i Gaming Laptop', store: 'B&H Photo', link: 'https://www.bhphotovideo.com/c/search?Ntt=' + encodeURIComponent('Lenovo Legion Pro 7i'), salePrice: 3999.99, usualPrice: 5299.99, category: 'Laptops & PCs', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '$1,300 cut from regular price.' },

  // ---- Monitors & PC parts ----
  { product: 'Acer Predator X32 X 32" 4K QD-OLED 240Hz', store: 'Amazon', link: 'https://www.amazon.com/dp/B0D8LFHH4D', salePrice: 649.99, usualPrice: 999.99, category: 'Monitors', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'Samsung 49" Odyssey Gaming Monitor', store: 'Amazon', link: amz('Samsung 49 Odyssey gaming monitor'), salePrice: 854.98, usualPrice: 1268.29, category: 'Monitors', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'AOC AGON Pro 27" QD-OLED 240Hz', store: 'Amazon', link: amz('AOC AGON Pro 27 QD-OLED 240Hz'), salePrice: 297.49, usualPrice: 499.99, category: 'Monitors', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'LG UltraGear 32GX850A 4K OLED', store: 'Amazon', link: amz('LG UltraGear 32GX850A'), salePrice: 699, usualPrice: 1300, category: 'Monitors', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'Was about $30 cheaper in June.', caveat: true },
  { product: 'Samsung Odyssey OLED G7 27"', store: 'Amazon', link: amz('Samsung Odyssey OLED G7 27'), salePrice: 650, usualPrice: 1000, category: 'Monitors', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Acer Nitro 27" 4K Monitor', store: 'Amazon', link: amz('Acer Nitro 27 4K monitor'), salePrice: 209, usualPrice: 350, category: 'Monitors', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Samsung 9100 PRO 2TB PCIe 5.0 SSD', store: 'Amazon', link: amz('Samsung 9100 PRO 2TB'), salePrice: 349.99, usualPrice: 679.97, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'Lexar NM1090 PRO 4TB PCIe 5.0 SSD', store: 'Amazon', link: amz('Lexar NM1090 PRO 4TB'), salePrice: 719.99, usualPrice: 999.99, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '$280 off list price.' },
  { product: 'MSI PRO A1000PL 1000W Platinum PSU', store: 'Amazon', link: amz('MSI PRO A1000PL 1000W'), salePrice: 119.99, usualPrice: 179.99, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '$60 off list price.' },
  { product: 'Thermaltake View 600 TG Full Tower Case', store: 'Amazon', link: amz('Thermaltake View 600 TG'), salePrice: 89.99, usualPrice: 169.99, category: 'PC Parts', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '$80 off list price.' },

  // ---- Gaming ----
  { product: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Amazon', link: amz('Nintendo Switch 2 Mario Kart World bundle'), salePrice: 499, usualPrice: 549.99, category: 'Gaming', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: 'Includes 3-month NSO Individual membership.' },
  { product: 'Sony INZONE H9 Wireless Headset', store: 'Amazon', link: amz('Sony INZONE H9'), salePrice: 138, usualPrice: 330, category: 'Gaming', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Logitech G502 X Gaming Mouse', store: 'Amazon', link: amz('Logitech G502 X'), salePrice: 39.99, usualPrice: 99.99, category: 'Gaming', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'Logitech G502 HERO Gaming Mouse', store: 'Amazon', link: amz('Logitech G502 HERO'), salePrice: 30, usualPrice: 70, category: 'Gaming', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'Was about $1.50 cheaper last year.', caveat: true },
  { product: 'CORSAIR K65 PLUS WIRELESS 75% Keyboard', store: 'Amazon', link: amz('CORSAIR K65 PLUS WIRELESS'), salePrice: 99.99, usualPrice: 159.99, category: 'Gaming', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '$60 off list price.' },
  { product: 'PlayStation DualSense Wireless Controller', store: 'Amazon', link: amz('PlayStation DualSense controller'), salePrice: 54, usualPrice: 74.99, category: 'Gaming', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Turtle Beach Atlas 200 Headset', store: 'Amazon', link: amz('Turtle Beach Atlas 200'), salePrice: 30, usualPrice: 60, category: 'Gaming', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Logitech G733 Wireless Headset', store: 'Amazon', link: amz('Logitech G733'), salePrice: 80, usualPrice: 130, category: 'Gaming', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },

  // ---- Games ----
  { product: 'Elden Ring (PS5)', store: 'Amazon', link: amz('Elden Ring PS5'), salePrice: 15, usualPrice: 49.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Metaphor: ReFantazio Launch Edition (PS5)', store: 'Amazon', link: amz('Metaphor ReFantazio Launch Edition PS5'), salePrice: 19.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Donkey Kong Bananza (Switch 2)', store: 'Amazon', link: amz('Donkey Kong Bananza Switch 2'), salePrice: 49.99, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Final Fantasy VII Rebirth (PS5)', store: 'Walmart', link: 'https://www.walmart.com/ip/11279947008', salePrice: 15, usualPrice: 19.93, category: 'Games', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
  { product: 'Borderlands 4 Super Deluxe Edition (PC)', store: 'Fanatical', link: fan('Borderlands 4 Super Deluxe Edition'), salePrice: 44.19, usualPrice: 129.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Ghost of Tsushima Director\'s Cut (PC)', store: 'Fanatical', link: fan('Ghost of Tsushima Director\'s Cut'), salePrice: 26.99, usualPrice: 59.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Starfield Premium Edition (PC)', store: 'Fanatical', link: fan('Starfield Premium Edition'), salePrice: 30.09, usualPrice: 69.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },
  { product: 'Stray (PC)', store: 'Fanatical', link: fan('Stray'), salePrice: 11.39, usualPrice: 29.99, category: 'Games', checkedAt: CHECKED_AT, source: 'ComicBook.com', recordLow: false, note: '' },

  // ---- Smart home & robot vacuums ----
  { product: 'Shark PowerDetect NeverTouch Robot Vacuum', store: 'Amazon', link: amz('Shark PowerDetect NeverTouch'), salePrice: 350, usualPrice: 900, category: 'Robot Vacuums', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'roborock Q10 S5+ Robot Vacuum', store: 'Amazon', link: amz('roborock Q10 S5+'), salePrice: 230, usualPrice: 550, category: 'Robot Vacuums', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'iRobot Roomba 105', store: 'Amazon', link: amz('iRobot Roomba 105'), salePrice: 139, usualPrice: 300, category: 'Robot Vacuums', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'A third-party seller had it $4 less in April.', caveat: true },
  { product: 'Blink Mini 2K+ Indoor Camera', store: 'Amazon', link: amz('Blink Mini 2K+'), salePrice: 16, usualPrice: 40, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Echo Pop Kids Smart Speaker', store: 'Amazon', link: amz('Echo Pop Kids'), salePrice: 20, usualPrice: 50, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Echo Spot Smart Alarm Clock', store: 'Amazon', link: amz('Echo Spot'), salePrice: 45, usualPrice: 110, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'Was about $5 cheaper in June.', caveat: true },
  { product: 'Ring Indoor Cam 2K', store: 'Amazon', link: amz('Ring Indoor Cam 2K'), salePrice: 25, usualPrice: 60, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'TP-Link Archer BE550 Wi-Fi 7 Router', store: 'Amazon', link: amz('TP-Link Archer BE550'), salePrice: 150, usualPrice: 250, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Fire TV Stick 4K Plus', store: 'Amazon', link: amz('Fire TV Stick 4K Plus'), salePrice: 30, usualPrice: 70, category: 'Smart Home', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'Hit about $25 last year, so this is not its best price.', caveat: true },

  // ---- Audio ----
  { product: 'LG S95TR Dolby Atmos Soundbar System', store: 'Amazon', link: amz('LG S95TR'), salePrice: 680, usualPrice: 1600, category: 'Audio', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Lowest Amazon price on record.' },
  { product: 'Apple AirPods Pro 3', store: 'Target', link: tgt('Apple AirPods Pro 3'), salePrice: 149.99, usualPrice: 249.99, category: 'Audio', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '' },
  { product: 'Beats Studio Pro Headphones', store: 'Walmart', link: wmt('Beats Studio Pro'), salePrice: 99, usualPrice: 299, category: 'Audio', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '' },
  { product: 'Beats Solo 4 Headphones', store: 'Target', link: tgt('Beats Solo 4'), salePrice: 79.99, usualPrice: 199.99, category: 'Audio', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: '' },
  { product: 'Samsung HW-B400F Soundbar', store: 'Amazon', link: amz('Samsung HW-B400F'), salePrice: 70, usualPrice: 140, category: 'Audio', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Sonos Beam (Gen 2) Soundbar', store: 'Amazon', link: amz('Sonos Beam Gen 2'), salePrice: 339, usualPrice: 499, category: 'Audio', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Bose Smart Ultra Soundbar', store: 'Amazon', link: amz('Bose Smart Ultra Soundbar'), salePrice: 629, usualPrice: 999, category: 'Audio', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'JBL Flip 6 Bluetooth Speaker', store: 'Walmart', link: 'https://www.walmart.com/ip/5037017627', salePrice: 89.95, usualPrice: 129.95, category: 'Audio', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
  { product: 'JBL Go 4 Bluetooth Speaker', store: 'Amazon', link: amz('JBL Go 4'), salePrice: 32, usualPrice: 50, category: 'Audio', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },

  // ---- Phones, e-readers, accessories, home ----
  { product: 'Samsung Galaxy S26 Ultra 256GB', store: 'Amazon', link: amz('Samsung Galaxy S26 Ultra 256GB'), salePrice: 949.99, usualPrice: 1399.99, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'PC Guide', recordLow: false, note: '' },
  { product: 'Samsung Galaxy S26 FE', store: 'Best Buy', link: bby('Samsung Galaxy S26 FE'), salePrice: 499.99, usualPrice: 699.99, category: 'Phones & Tablets', checkedAt: CHECKED_AT, source: 'TradingView News', recordLow: false, note: 'Saving $200.' },
  { product: 'Kindle Paperwhite', store: 'Amazon', link: amz('Kindle Paperwhite'), salePrice: 130, usualPrice: 200, category: 'E-readers', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: false, note: 'Hit $125 last year.', caveat: true },
  { product: 'Apple AirTag (2nd Gen)', store: 'Amazon', link: amz('Apple AirTag 2nd Gen'), salePrice: 18, usualPrice: 29, category: 'Accessories', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Lowest Amazon price on record.' },
  { product: 'Apple Pencil (USB-C)', store: 'Amazon', link: amz('Apple Pencil USB-C'), salePrice: 49, usualPrice: 79, category: 'Accessories', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'UGREEN Nexode 65W Charger', store: 'Amazon', link: amz('UGREEN Nexode 65W'), salePrice: 22, usualPrice: 40, category: 'Accessories', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'BLUETTI Elite 100 mini Power Station', store: 'Amazon', link: amz('BLUETTI Elite 100 mini'), salePrice: 380, usualPrice: 799, category: 'Power', checkedAt: CHECKED_AT, source: 'GaGadget', recordLow: true, note: 'Matches the lowest Amazon price on record.' },
  { product: 'Keurig K-Express Coffee Maker', store: 'Walmart', link: 'https://www.walmart.com/ip/53986352', salePrice: 35, usualPrice: 68.99, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
  { product: 'Shark Detect Lift-Away LA490 Vacuum', store: 'Walmart', link: 'https://www.walmart.com/ip/19810256956', salePrice: 144, usualPrice: 379.99, category: 'Home & Kitchen', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
  { product: 'LEGO Technic Koenigsegg Jesko', store: 'Walmart', link: 'https://www.walmart.com/ip/9230892086', salePrice: 24.99, usualPrice: 49.99, category: 'Toys', checkedAt: CHECKED_AT, source: 'Live-checked roundup', recordLow: false, note: 'Price checked live on the store page, Nov 27.' },
];
