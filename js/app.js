(function(){
"use strict";
var data=window.PII,cfg=data.CONFIG,page=document.getElementById("page-content").dataset.page;
var waLink="https://wa.me/91"+cfg.whatsapp;
var cart=[];
var ecardBrands=["Polar","Bajaj","Crompton","Havells","Sujata","Cinni","Omen","Pigeon","Maharaja","LivModern","JPM","IMEE","Kool India","Girish","SSK","Carryon","Hi-Tech","Tejas","Growtime","Orpat","Zanibo","Sunflow","Oreva","Usha","Philips"];
function h(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
var navItems=[["Home","index.html","home"],["Products","index.html#store-catalog","products"],["All Products","all-products.html","all-products"],["About & Brands","index.html#about-shop","about"],["Contact","index.html#contact-visit","contact"],["E-Card","index.html#digital-ecard","card"]];
var nav=navItems.map(function(x){return'<a href="'+x[1]+'"'+(x[2]===page?' aria-current="page"':"")+">"+x[0]+"</a>"}).join("");
document.getElementById("site-header").innerHTML=
'<a class="skip-link" href="#main">Skip to content</a><div class="notice">Retail & wholesale electrical shop · '+h(cfg.address)+' <a href="'+waLink+'?text='+encodeURIComponent("Hello Prakash International India, I have a product enquiry.")+'" target="_blank" rel="noopener">Message us</a> <span class="shop-status" id="shop-status" role="status" aria-live="polite" aria-atomic="true" data-no-translate></span></div>'+
'<header class="site-header"><div class="container header-main"><a class="brand-lockup" href="index.html" aria-label="Prakash International India home"><img class="brand-symbol-logo" src="images-part-1/prakash-international-logo.png" alt=""><span class="brand-copy"><strong>Prakash International India</strong><span>Electricals · Appliances · Agra</span></span></a>'+
'<label class="site-search"><span aria-hidden="true">⌕</span><input id="site-search" type="search" placeholder="Search products, brands and categories" aria-label="Search products, brands and categories"></label><div class="header-actions"><button id="language-toggle" class="icon-action" type="button" aria-label="Translate page to Hindi" aria-pressed="false">हिन्दी</button><button id="theme" class="icon-action" type="button" aria-label="Switch to dark night mode" aria-pressed="false"><span class="theme-glyph" aria-hidden="true">☾</span></button><button class="icon-action mobile-menu" id="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false">☰</button></div></div>'+
'<nav class="main-nav" id="main-nav" aria-label="Main navigation"><div class="container nav-inner">'+nav+'</div></nav></header>';
function updateShopStatus(){
var status=document.getElementById("shop-status");
if(!status)return;
var parts=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Kolkata",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()),values={};
parts.forEach(function(part){values[part.type]=part.value});
var minutes=Number(values.hour)*60+Number(values.minute),weekday=values.weekday,open=weekday!=="Sun"&&minutes>=660&&minutes<1260,hindi=document.documentElement.lang==="hi",label;
if(open)label=hindi?"अभी खुला · रात 9:00 बजे बंद होगा":"Open now · Closes at 9:00 PM";
else if(weekday==="Sun")label=hindi?"आज बंद · सोमवार सुबह 11:00 बजे खुलेगा":"Closed today · Opens Monday at 11:00 AM";
else if(minutes<660)label=hindi?"बंद · सुबह 11:00 बजे खुलेगा":"Closed · Opens at 11:00 AM";
else if(weekday==="Sat")label=hindi?"बंद · सोमवार सुबह 11:00 बजे खुलेगा":"Closed · Opens Monday at 11:00 AM";
else label=hindi?"बंद · कल सुबह 11:00 बजे खुलेगा":"Closed · Opens tomorrow at 11:00 AM";
if(status.textContent!==label)status.textContent=label;
status.classList.toggle("is-open",open);
status.classList.toggle("is-closed",!open);
}
document.addEventListener("DOMContentLoaded",function(){updateShopStatus();window.setInterval(updateShopStatus,60000)});
document.addEventListener("visibilitychange",function(){if(!document.hidden)updateShopStatus()});
document.getElementById("language-toggle").addEventListener("click",function(){window.setTimeout(updateShopStatus,0)});
document.getElementById("site-footer").innerHTML=
'<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand-lockup" href="index.html"><img class="brand-symbol-logo" src="images-part-1/prakash-international-logo.png" alt=""><span class="brand-copy"><strong>Prakash International India</strong><span>Multi-Brand Electrical & Home Appliance Shop</span></span></a><p>Electrical products, home appliances and personal service from our shop at '+h(cfg.address)+'.</p><a class="text-link" href="index.html#digital-ecard">Open digital visiting card →</a></div>'+
'<div class="footer-column"><h2>Quick Links</h2><a href="index.html">Home</a><a href="index.html#store-catalog">Products</a><a href="all-products.html">All Products</a><a href="index.html#about-shop">About & Brands</a></div><div class="footer-column"><h2>Visit Us</h2><a href="'+cfg.mapUrl+'" target="_blank" rel="noopener">'+h(cfg.address)+'</a>'+cfg.phones.map(function(n){return'<a href="tel:'+h(n)+'">'+h(n)+'</a>'}).join("")+'<span>Mon–Sat · 11:00 AM–9:00 PM</span></div>'+
'<div class="footer-column"><h2>Connect</h2><a href="'+waLink+'" target="_blank" rel="noopener">WhatsApp our counter</a><a href="index.html#contact-visit">Retail & wholesale enquiries</a><a href="index.html#digital-ecard">Save our contact</a></div></div><div class="footer-bottom container"><span>© '+new Date().getFullYear()+' Prakash International India</span><span class="credit">Website dev & design by Surya</span></div></footer>';
document.getElementById("back-top").addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
function categoryCard(c){return'<a class="category-card" href="index.html#store-catalog"><img src="'+h(c.image)+'" alt="" loading="lazy"><div class="category-card-copy"><h3>'+h(c.title)+'</h3><p>'+h(c.subtitle)+'</p></div></a>'}
function brandCards(){
var brands=data.BRANDS.concat([{name:data.OWN_BRAND.name,logo:data.OWN_BRAND.logo}]);
function list(copy){return'<ul class="brand-list"'+(copy?' aria-hidden="true"':"")+'>'+brands.map(function(b){var logo=b.logo?'<div class="brand-logo-box"><img class="brand-logo" src="'+h(b.logo)+'" alt="'+(copy?"":h(b.name))+'" decoding="async" data-no-translate></div>':'<strong data-no-translate>'+h(b.name)+'</strong>';return'<li class="brand-card">'+logo+'</li>'}).join("")+'</ul>'}
return'<div class="brand-viewport" aria-label="Moving strip of 21 stocked brands"><div class="brand-loop">'+list(false)+list(true)+'</div></div>'
}
function brandSection(id){id=id||"brands-heading";return'<section class="brand-section" aria-labelledby="'+id+'"><div class="container"><div class="section-head center"><span class="eyebrow">Top Brands</span><h2 id="'+id+'">Trusted Brands. Genuine Products.</h2><p>Our stocked brands, featured here.</p></div>'+brandCards()+'</div></section>'}
function whatsappAsk(label,message){return'<details class="call-options whatsapp-options product-whatsapp-options"><summary class="button button-ghost">'+label+'</summary><div class="call-options-list">'+cfg.phones.map(function(n){return'<a href="https://wa.me/91'+h(n)+'?text='+encodeURIComponent(message)+'" target="_blank" rel="noopener">'+h(n)+'</a>'}).join("")+'</div></details>'}
function addToCartButton(name,category){return '<div class="add-to-cart-controls"><label class="cart-quantity-field"><span>Qty</span><input class="cart-quantity-input" type="number" min="1" step="1" value="1" inputmode="numeric" aria-label="Quantity for '+h(name)+'" data-cart-quantity></label><button class="button button-primary add-to-cart-button" type="button" data-add-to-cart data-cart-name="'+h(name)+'" data-cart-category="'+h(category)+'">Add to cart</button></div>'}
function cartWidget(){return '<details class="cart-dock" id="shopping-cart" hidden><summary class="cart-dock-summary"><span>Shopping cart</span><span class="cart-count" id="cart-count">0</span></summary><div class="cart-panel"><div class="cart-panel-heading"><h2>Your order</h2><button class="cart-clear" type="button" data-cart-action="clear">Clear order</button></div><ul class="cart-items" id="cart-items"></ul><form id="cart-checkout-form"><label class="cart-shop-name-field" for="cart-shop-name">Your shop name <span aria-hidden="true">*</span><input id="cart-shop-name" name="shopName" type="text" autocomplete="organization" placeholder="Enter your shop name" required></label><p class="cart-checkout-note">Choose a number to send this order on WhatsApp.</p><div class="cart-whatsapp-links" id="cart-whatsapp-links"></div></form></div></details>'}
function renderCart(){
var dock=document.getElementById("shopping-cart");
if(!dock)return;
var count=cart.reduce(function(total,item){return total+item.quantity},0),countLabel=document.getElementById("cart-count"),items=document.getElementById("cart-items"),links=document.getElementById("cart-whatsapp-links");
dock.hidden=count===0;
if(countLabel)countLabel.textContent=String(count);var shopNameField=document.getElementById("cart-shop-name");if(count===0&&shopNameField)shopNameField.value="";
if(items)items.innerHTML=cart.map(function(item,index){
return '<li class="cart-line-item"><div class="cart-line-copy"><strong>'+h(item.name)+'</strong><span>'+h(item.category)+'</span></div><div class="cart-line-controls"><button type="button" data-cart-action="decrease" data-cart-index="'+index+'" aria-label="Remove one '+h(item.name)+'">−</button><span>'+item.quantity+'</span><button type="button" data-cart-action="increase" data-cart-index="'+index+'" aria-label="Add one '+h(item.name)+'">+</button><button class="cart-edit-trigger" type="button" data-cart-action="edit" data-cart-index="'+index+'">Edit</button><button class="cart-remove" type="button" data-cart-action="remove" data-cart-index="'+index+'" aria-label="Remove '+h(item.name)+' from cart">Remove</button></div><div class="cart-edit-form" hidden><label>Quantity<input type="number" min="1" step="1" value="'+item.quantity+'" data-cart-edit-quantity aria-label="Edit quantity for '+h(item.name)+'"></label><button class="cart-edit-save" type="button" data-cart-action="save" data-cart-index="'+index+'">Save</button><button type="button" data-cart-action="cancel" data-cart-index="'+index+'">Cancel</button></div></li>'
}).join("");
if(links){
links.innerHTML=cfg.phones.map(function(number){return'<button class="button button-primary" type="submit" data-order-phone="'+h(number)+'">WhatsApp '+h(number)+'</button>'}).join("")
}
}
function cta(title,copy){return'<section class="section"><div class="container"><div class="cta-panel"><div><h2>'+title+'</h2><p>'+copy+'</p></div><a class="button" href="index.html#contact-visit">Contact the shop →</a></div></div></section>'}
function pageHeading(kicker,title,copy,id){var tag=page==="home"?"h2":"h1",anchor=id?' id="'+h(id)+'"':"";return'<section class="page-hero"'+anchor+'><div class="container page-heading"><span class="eyebrow">'+kicker+'</span><'+tag+'>'+title+'</'+tag+'><p>'+copy+'</p></div></section>'}
var main=document.getElementById("main");
var showroomProductTypes=[
{title:"BLDC Fans",brands:["Polar","Bajaj","Crompton","Sujata"]},
{title:"Ceiling Fans",brands:["Polar","Bajaj","Crompton","Havells","Sujata","Cinni","Usha","Kool India"]},
{title:"Electric Geysers",brands:["Polar","Omen","Bajaj"]},
{title:"Gas Geysers",brands:["Omen"]},
{title:"R.O. Water Purifier Cartridges & Spares",brands:["Multi-Brand"]},
{title:"Air Fryer",brands:["Maharaja","Pigeon","Havells"]},
{title:"Extension Cords",brands:["Carryon","Girish"]},
{title:"Induction Cooktops",brands:["Pigeon","Bajaj","Maharaja","Polar","LivModern"]},
{title:"Lighting",brands:["JPM"]},
{title:"Juicer Mixer Grinders (JMG)",brands:["Maharaja","Sujata","Bajaj","Kool India","Polar"]},
{title:"Cables & Wires",brands:["Bajaj","Girish"]},
{title:"Accessories",brands:["SSK","Girish","Carryon","Hi-Tech","Tejas","Growtime","Topson Plast"]},
{title:"Exhaust Fans",brands:["Polar"]},
{title:"Table Fans",brands:["Polar","Cinni"]},
{title:"Pedestal Fans",brands:["Polar","Cinni"]},
{title:"Wall Fans",brands:["Polar","Cinni"]},
{title:"Hand Blenders",brands:["Sujata","Orpat","Zanibo"]},
{title:"Heaters",brands:["Orpat","Polar","Zanibo","Sunflow","Oreva"]},
{title:"Kettles",brands:["Maharaja","Zanibo","Pigeon"]},
{title:"Irons",brands:["Usha","Philips","Polar","Maharaja"]}
];
var productTypeImages={
"BLDC Fans":"images-part-2/product-types/images.jpg",
"Ceiling Fans":"images-part-2/product-types/kool-india-fan.jpg",
"Electric Geysers":"images-part-2/product-types/images-5.jpg",
"Gas Geysers":"images-part-2/product-types/images-2.jpg",
"R.O. Water Purifier Cartridges & Spares":"images-part-2/product-types/ro-water-filters.jpg",
"Air Fryer":"images-part-2/product-types/images-4.jpg",
"Extension Cords":"images-part-2/product-types/images-10.jpg",
"Induction Cooktops":"images-part-2/product-types/Silver_4.webp",
"Lighting":"images-part-2/product-types/download.jpg",
"Cables & Wires":"images-part-2/product-types/download-1.jpg",
"Accessories":"images-part-2/product-types/download-2.jpg",
"Exhaust Fans":"images-part-2/product-types/images-3.jpg",
"Table Fans":"images-part-2/product-types/images-6.jpg",
"Pedestal Fans":"images-part-2/product-types/shopping.webp",
"Wall Fans":"images-part-2/product-types/images-7.jpg",
"Hand Blenders":"images-part-2/product-types/kool-india-mathani.jpg",
"Heaters":"images-part-2/product-types/images-8.jpg",
"Kettles":"images-part-2/product-types/shopping-1.webp",
"Irons":"images-part-2/product-types/how-to-use-a-steam-iron-2026.webp",
"Juicer Mixer Grinders (JMG)":"images-part-2/product-types/jmg-crysta-juicer-mixer-grinder-550w.avif"
};
var productImageBackgrounds={
"images-part-1/kool-india-fan.jpg":"#171513",
"images-part-2/product-types/kool-india-fan.jpg":"#171513",
"images-part-1/kool-india-jmg-108.png":"#1a1917",
"images-part-1/kool-india-mathani.jpg":"#281c11",
"images-part-2/product-types/kool-india-mathani.jpg":"#281c11",
"images-part-1/kool-india-range.jpg":"#16120f",
"images-part-2/product-types/ro-water-filters.jpg":"#050505",
"images-part-2/product-types/download-1.jpg":"#cbb69b",
"images-part-2/product-types/download-2.jpg":"#252525",
"images-part-2/product-types/images-6.jpg":"#d8d0c2",
"images-part-2/product-types/images-7.jpg":"#ebe5de",
"images-part-2/product-types/how-to-use-a-steam-iron-2026.webp":"#aab3b8",
"images-part-2/brand-products/bajaj-electrical.jpg":"#14327a",
"images-part-2/brand-products/cables-bajaj.jpg":"#14327a",
"images-part-1/brands/hitech-clips.jpg":"#1c3e8f",
"images-part-1/brands/jpm-lighting.webp":"#161a1d",
"images-part-1/brands/livmodern-led.jpg":"#181818",
"images-part-1/brands/maharaja-appliances.jpg":"#4a3723",
"images-part-1/brands/omen-appliances.webp":"#222222",
"images-part-1/brands/orpat-appliance.jpg":"#8b7a68",
"images-part-1/brands/ssk-switch.webp":"#d8cdc0",
"images-part-1/brands/girish-switch.jpg":"#dcdcdc",
"images-part-1/brands/carryon-switch.jpg":"#d7c1a5",
"images-part-1/brands/topson-box.jpg":"#cfcfcf",
"images-part-1/brands/crompton-fan.webp":"#1b213b",
"images-part-2/brand-products/growtime-switch.jpg":"#9a9a9a",
"images-part-2/brand-products/accessories-tejas.jpg":"#e3e3e3",
"images-part-2/brand-products/air-fryer-maharaja.jpg":"#1c1612",
"images-part-2/brand-products/air-fryer-pigeon.jpg":"#d8d8d6",
"images-part-2/brand-products/cables-girish.jpg":"#d6d6d6",
"images-part-2/brand-products/ceiling-crompton.jpg":"#4f6177",
"images-part-2/brand-products/induction-livmodern.jpg":"#a7a39e",
"images-part-2/brand-products/jmg-bajaj.jpg":"#d5cbbd",
"images-part-2/brand-products/wall-fan-polar.jpg":"#e3eaf0"
};
function imageSlotBackground(src){return productImageBackgrounds[src]||"#ffffff"}
var showroomProductImages={
"BLDC Fans":{"Polar":"images-part-2/brand-products/bldc-polar.jpg","Bajaj":"images-part-2/brand-products/bldc-bajaj.jpg","Crompton":"images-part-2/brand-products/bldc-crompton.jpg","Sujata":"images-part-2/brand-products/bldc-sujata.jpg"},
"Ceiling Fans":{"Polar":"images-part-2/brand-products/ceiling-polar.jpg","Bajaj":"images-part-2/brand-products/bldc-bajaj.jpg","Crompton":"images-part-2/brand-products/ceiling-crompton.jpg","Havells":"images-part-1/brands/havells-fan.jpg","Sujata":"images-part-2/brand-products/ceiling-sujata.jpg","Cinni":"images-part-2/brand-products/ceiling-cinni.jpg","Usha":"images-part-1/brands/usha-fan.jpg","Kool India":"images-part-1/kool-india-fan.jpg"},
"Electric Geysers":{"Polar":"images-part-2/brand-products/electric-geyser-polar.jpg","Omen":"images-part-2/brand-products/electric-geyser-omen.webp","Bajaj":"images-part-2/brand-products/electric-geyser-bajaj.webp"},
"Gas Geysers":{"Omen":"images-part-2/brand-products/gas-geyser-omen.jpg"},
"R.O. Water Purifier Cartridges & Spares":{"Multi-Brand":"images-part-2/product-types/ro-water-filters.jpg"},
"Air Fryer":{"Maharaja":"images-part-2/brand-products/air-fryer-maharaja.jpg","Pigeon":"images-part-2/brand-products/air-fryer-pigeon.jpg","Havells":"images-part-2/brand-products/air-fryer-havells.webp"},
"Extension Cords":{"Carryon":"images-part-2/brand-products/extension-cord-carryon.jpg","Girish":"images-part-2/brand-products/extension-cord-girish.jpg"},
"Induction Cooktops":{"Pigeon":"images-part-2/brand-products/induction-pigeon.jpg","Bajaj":"images-part-2/brand-products/induction-bajaj.webp","Maharaja":"images-part-2/brand-products/induction-maharaja.webp","Polar":"images-part-2/brand-products/induction-polar.jpg","LivModern":"images-part-2/brand-products/induction-livmodern.jpg"},
"Lighting":{"JPM":"images-part-1/brands/jpm-lighting.webp"},
"Juicer Mixer Grinders (JMG)":{"Maharaja":"images-part-1/brands/maharaja-appliances.jpg","Sujata":"images-part-1/brands/sujata-mixer.jpg","Bajaj":"images-part-2/brand-products/jmg-bajaj.jpg","Kool India":"images-part-1/kool-india-jmg-108.png","Polar":"images-part-1/brands/polar-mixer.jpg"},
"Cables & Wires":{"Bajaj":"images-part-2/brand-products/bajaj-electrical.jpg","Girish":"images-part-2/brand-products/cables-girish.jpg"},
"Accessories":{"SSK":"images-part-1/brands/ssk-switch.webp","Girish":"images-part-1/brands/girish-switch.jpg","Carryon":"images-part-1/brands/carryon-switch.jpg","Hi-Tech":"images-part-1/brands/hitech-clips.jpg","Tejas":"images-part-2/brand-products/accessories-tejas.jpg","Growtime":"images-part-2/brand-products/growtime-switch.jpg","Topson Plast":"images-part-1/brands/topson-box.jpg"},
"Table Fans":{"Polar":"images-part-2/brand-products/table-fan-polar.jpg","Cinni":"images-part-2/brand-products/table-fan-cinni.jpg"},
"Pedestal Fans":{"Polar":"images-part-2/brand-products/pedestal-fan-polar.jpg","Cinni":"images-part-2/brand-products/pedestal-fan-cinni.jpg"},
"Wall Fans":{"Polar":"images-part-2/brand-products/wall-fan-polar.jpg","Cinni":"images-part-2/brand-products/wall-fan-cinni.jpg"},
"Hand Blenders":{"Sujata":"images-part-2/brand-products/hand-blender-sujata.webp","Orpat":"images-part-2/brand-products/hand-blender-orpat.webp","Zanibo":"images-part-2/brand-products/hand-blender-zanibo.webp"},
"Heaters":{"Orpat":"images-part-1/brands/orpat-appliance.jpg","Polar":"images-part-2/brand-products/heater-polar.jpg","Zanibo":"images-part-1/brands/zanibo-heater.jpg","Sunflow":"images-part-2/brand-products/heater-sunflow.jpg","Oreva":"images-part-2/brand-products/heater-oreva.jpg"},
"Kettles":{"Maharaja":"images-part-2/brand-products/kettle-maharaja.webp","Zanibo":"images-part-2/brand-products/kettle-zanibo.jpg","Pigeon":"images-part-2/brand-products/kettle-pigeon.jpg"},
"Irons":{"Usha":"images-part-2/brand-products/iron-usha.webp","Philips":"images-part-2/brand-products/iron-philips.webp","Polar":"images-part-2/brand-products/iron-polar.jpg","Maharaja":"images-part-1/brands/maharaja-iron.jpg"}
};

function productTypeCard(type,index){
var src=productTypeImages[type.title],bg=imageSlotBackground(src),image="";
if(page==="home"){
var photo=src?'<img src="'+h(src)+'" alt="" decoding="async">':"",
photoStyle=src?' style="--product-bg:'+h(bg||"#f4f4f4")+'"':"";
image='<span class="product-type-image-slot" data-product-type-image="'+index+'"'+photoStyle+' aria-hidden="true">'+photo+'</span>';
}
var brandCount=page==="home"?"":'<small>'+type.brands.length+(type.brands.length===1?' brand':' brands')+'</small>';
return'<button class="product-type-card" type="button" data-product-type="'+index+'" data-searchable="'+h([type.title].concat(type.brands).join(" ").toLowerCase())+'" aria-controls="product-type-results" aria-pressed="false">'+image+'<span class="product-type-label"><span class="product-type-title"><strong>'+h(type.title)+'</strong>'+brandCount+'</span><span class="product-type-arrow" aria-hidden="true">→</span></span></button>';
}
function productTypeStrip(){var list=showroomProductTypes.map(productTypeCard).join("");return'<div class="product-type-strip" id="product-type-grid" role="group" aria-label="Browse product types"><div class="product-type-list">'+list+'</div></div>'}
var brandSpecificationMap={
"BLDC Fans|Crompton":["1200 mm sweep","24–39 W models","5-star models available"],
"Ceiling Fans|Havells":["Samraat Neo · 1,200 mm sweep","55 W · 370 RPM","Double ball bearings"],
"Ceiling Fans|Kool India":["Copper-wound motor","High-thrust blades"],
"Electric Geysers|Omen":["Neon series: 6, 10, 15 or 25 L","8-bar pressure thermostat","Polyurethane insulation"],
"Gas Geysers|Omen":["Popular/Cozy: 6 L LPG models","8-bar models available"],
"Air Fryer|Maharaja":["CrispyChef Pro: 4.5 L","1,350 W","10 cooking presets","Digital touch interface"],
"Air Fryer|Pigeon":["Healthifry+ 3.3 L","1,200 W","8 presets","Digital display"],
"Cables & Wires|Bajaj":["99.9% copper purity","Flame-retardant","Heat-resistant","Halogen-free"],
"Juicer Mixer Grinders (JMG)|Sujata":["900 W motor","Double ball bearings","Up to 22,000 RPM","Up to 90-minute rating"],
"Juicer Mixer Grinders (JMG)|Kool India":["JMG 108 · 3-in-1","Dynamically balanced motor","Stainless-steel grinding jar","Food-grade polycarbonate blending jar"],
"Accessories|Growtime":["6 A, 16 A and 20 A socket options","Porcelain-core socket options","Polycarbonate switch bodies"],
"Accessories|Hi-Tech":["4–25 mm clip sizes","Wire nail clips","Nylon cable ties"],
"Accessories|SSK":["Lica DX and Topline series","Modular switches","MCBs and distribution"],
"Accessories|Girish":["Glisten and Shimmer series","Fan regulators","Bell-push switches","Circuit breakers"],
"Accessories|Carryon":["Wood and metallic plate finishes","Multi-plugs","Lamp holders"],
"Accessories|Topson Plast":["PVC surface and concealed boxes","1–12 module enclosures"],
"Pedestal Fans|Cinni":["Speed model: 450 mm","120 W","2,500 RPM","220–230 V, 50 Hz"],
"Heaters|Oreva":["ORQH-1207 quartz heater","800 W · two quartz tubes","400/800 W settings","Tip-over switch"],
"Kettles|Pigeon":["0.8–2.5 L models","Kettle and multi-cook kettle types"],
"Irons|Maharaja":["Glo dry iron · 1,100 W","1.5 kg","Non-stick soleplate","Thermostat and overheat protection"],
"Irons|Usha":["EI 3402 · 1,000 W","American Heritage-coated soleplate","360° swivel cord"]
};
function productBrandDescription(type,name){return brandSpecificationMap[type+"|"+name]||[]}
function specificationList(items,className){return items&&items.length?'<ul class="'+className+'">'+items.map(function(item){return'<li>'+h(item)+'</li>'}).join('')+'</ul>':''}
function productCardDescription(name,brand,category,detail,specs){var description=String(detail||"").trim(),specificationText=(specs||[]).join(" · ").trim();if(description&&description!==specificationText)return description;if(name===brand)return "Explore "+brand+" options in "+category.toLowerCase()+". Contact the shop for model details and current availability.";return name+" from "+brand+" is listed under "+category+". Contact the shop for current model details and availability."}
function hasNamedProductEquivalent(type,name){var image=(showroomProductImages[type.title]||{})[name];if(!image)return false;return data.PRODUCTS.some(function(product){if(product.brand!==name||product.image!==image)return false;var title=String(product.name||"").toLowerCase();switch(type.title){case "BLDC Fans":return /\bbldc\b/.test(title);case "Ceiling Fans":return /ceiling fan/.test(title);case "Table Fans":return /table fan/.test(title);case "Pedestal Fans":return /pedestal fan/.test(title);case "Wall Fans":return /wall fan/.test(title);case "Electric Geysers":return /electric geyser|electric water heater/.test(title);case "Gas Geysers":return /gas geyser/.test(title);case "R.O. Water Purifier Cartridges & Spares":return /r\.o\.|water purifier|cartridges/.test(title);case "Air Fryer":return /air fryer/.test(title);case "Extension Cords":return /extension cord/.test(title);case "Induction Cooktops":return /induction/.test(title);case "Lighting":return /lighting|led|spotlight|bulb/.test(title);case "Juicer Mixer Grinders (JMG)":return /juicer|mixer|grinder|\bjmg\b/.test(title);case "Cables & Wires":return /wire|cable/.test(title);case "Accessories":return product.category==="Accessories"||/switch|socket|clip|fastener|tie|pvc|box|fitting/.test(title);case "Exhaust Fans":return /exhaust fan/.test(title);case "Hand Blenders":return /hand blender/.test(title);case "Heaters":return /heater|radiator/.test(title);case "Kettles":return /kettle/.test(title);case "Irons":return /iron/.test(title);default:return false}})}
function productBrandCard(type,name){var slot=(type+'-'+name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/,''),mapped=(showroomProductImages[type]||{})[name],src=mapped||(type==="Ceiling Fans"?productTypeImages["BLDC Fans"]:productTypeImages[type]),bg=imageSlotBackground(src),photo=src?'<img src="'+h(src)+'" alt="'+h(mapped?name+' '+type+' product':type+' product image')+'" loading="lazy">':"",details=productBrandDescription(type,name),description=productCardDescription(name,name,type,"",details),specs=specificationList(details,"product-brand-specs");return'<article class="product-brand-card"><div class="product-brand-image-slot" data-image-slot="'+h(slot)+'" style="background:'+h(bg)+'">'+photo+'</div><h3 data-no-translate>'+h(name)+'</h3><p class="product-description">'+h(description)+'</p>'+specs+addToCartButton(name,type)+'</article>'}
function searchProductCard(p){var productSpecs=p.specs||[],specs=specificationList(productSpecs,"product-card-specs"),description=productCardDescription(p.name,p.brand,p.category,p.desc,productSpecs),bg=imageSlotBackground(p.image);return'<article class="product-card"><div class="product-media" style="background:'+h(bg)+'"><img src="'+h(p.image)+'" alt="'+h(p.name)+'" loading="lazy"></div><div class="product-info"><span class="product-tag">'+h(p.category)+'</span><h3>'+h(p.name)+'</h3><span class="product-brand" data-no-translate>'+h(p.brand)+'</span><p class="product-description">'+h(description)+'</p>'+specs+addToCartButton(p.name,p.category+" · "+p.brand)+'</div></article>'}
function searchBrandTypeCard(type,name){var src=(showroomProductImages[type.title]||{})[name]||(type.title==="Ceiling Fans"?productTypeImages["BLDC Fans"]:productTypeImages[type.title]),bg=imageSlotBackground(src),details=productBrandDescription(type.title,name),description=productCardDescription(name,name,type.title,"",details),specs=specificationList(details,"product-brand-specs");return'<article class="product-brand-card search-brand-card"><div class="product-brand-image-slot" style="background:'+h(bg)+'"><img src="'+h(src)+'" alt="'+h(type.title+' product image')+'" loading="lazy"></div><span class="product-tag">'+h(type.title)+'</span><h3 data-no-translate>'+h(name)+'</h3><p class="product-description">'+h(description)+'</p>'+specs+addToCartButton(name,type.title)+'</article>'}
function renderProductSearchResults(query){var results=document.getElementById("product-search-results");if(!results)return;var q=String(query||"").trim().toLowerCase();if(!q){results.hidden=true;results.innerHTML="";return}var terms=q.split(/\s+/).filter(Boolean),matches=data.PRODUCTS.filter(function(p){if(!(p.specs&&p.specs.length))return false;var haystack=[p.name,p.brand,p.category].concat(p.specs||[]).join(" ").toLowerCase();return terms.every(function(term){return haystack.indexOf(term)!==-1||(term.length>3&&haystack.indexOf(term.slice(0,-1))!==-1)})}),brandNames=[];showroomProductTypes.forEach(function(type){type.brands.forEach(function(name){if(brandNames.indexOf(name)===-1)brandNames.push(name)})});data.PRODUCTS.forEach(function(p){if(brandNames.indexOf(p.brand)===-1)brandNames.push(p.brand)});var brandMatches=brandNames.filter(function(name){var brand=name.toLowerCase();return q===brand||q.indexOf(brand+" ")===0||(q.length>=3&&brand.indexOf(q)===0)}),typeMatches=showroomProductTypes.filter(function(type){var title=type.title.toLowerCase();return terms.some(function(term){if(term.length<3||["and","the","for","with","from","our","home","products"].indexOf(term)!==-1)return false;return title.indexOf(term)!==-1||(term.length>3&&title.indexOf(term.slice(0,-1))!==-1)})}),typeGroups=[];showroomProductTypes.forEach(function(type){var selected=[];if(typeMatches.indexOf(type)!==-1)selected=type.brands.slice();brandMatches.forEach(function(name){if(type.brands.indexOf(name)!==-1&&selected.indexOf(name)===-1)selected.push(name)});if(selected.length)typeGroups.push({type:type,brands:selected})});var output='<div class="section-head"><div><span class="eyebrow">Search results</span><h2>Results for '+h(query)+'</h2></div></div>';if(matches.length)output+='<h3 class="search-results-label">Matching products</h3><div class="product-grid">'+matches.map(searchProductCard).join("")+'</div>';if(typeGroups.length){output+='<h3 class="search-results-label">'+(brandMatches.length?"Products and product types for these brands":"Brands available for this product type")+'</h3><div class="product-brand-grid">'+typeGroups.map(function(group){return group.brands.map(function(name){return searchBrandTypeCard(group.type,name)}).join("")}).join("")+'</div>'}if(!matches.length&&!typeGroups.length)output+='<p>No matching products or brands found. Try a brand name or product type.</p>';results.innerHTML=output;results.hidden=false}
function renderContent(target){
if(target==="home"){

main.innerHTML='<section class="hero"><div class="container"><div class="hero-grid"><div class="hero-copy"><span class="eyebrow">Complete Electricals · Agra Retail & Wholesale</span><h1>Everything electrical. All under one roof.</h1><p>Shop wires and cables, switchgear, fittings, fans, lighting and trusted home appliances—with retail and wholesale support for families, electricians and contractors.</p><div class="button-row"><a class="button button-primary" href="index.html#store-catalog">Browse the collection →</a><a class="button button-ghost" href="'+waLink+'" target="_blank" rel="noopener">WhatsApp the counter</a></div><p><strong>'+h(cfg.hoursLabel)+'</strong></p></div></div><div class="quick-facts"><div class="fact"><span class="fact-mark">21</span><div><strong>Stocked brands</strong><span>Partner brands + Kool India</span></div></div><div class="fact"><span class="fact-mark">⌂</span><div><strong>One local shop</strong><span>'+h(cfg.address)+'</span></div></div><div class="fact"><span class="fact-mark">↗</span><div><strong>Retail & wholesale</strong><span>Support for projects and homes</span></div></div></div></div></section>';

}else if(target==="all-products"){
var allBrandCategoryCards=showroomProductTypes.map(function(type){return type.brands.filter(function(name){return !hasNamedProductEquivalent(type,name)}).map(function(name){return searchBrandTypeCard(type,name)}).join("")}).join(""),namedProducts=data.PRODUCTS.map(searchProductCard).join(""),allCatalogCards=allBrandCategoryCards+namedProducts;
main.innerHTML=pageHeading("Complete Catalog","All products and brands.","Browse every product type, stocked brand and named product in one catalog, with specifications where available.","all-products")+'<section class="section"><div class="container"><div class="section-head"><div><span class="eyebrow">Product catalog</span><h2>Every stocked brand and named product.</h2></div></div><div class="all-products-grid">'+allCatalogCards+'</div></div></section>'+cartWidget();
}else if(target==="products"){
main.innerHTML=(page==="home"?"":pageHeading("Store Catalog","Electricals and appliances for every space.","Browse product types to see the brands and products available in the shop."))+
'<section class="section" id="store-catalog"><div class="container">'+(page==="home"?'<div class="section-head"><div><span class="eyebrow">STORE CATALOG</span><h2>Electricals and appliances for every space.</h2><p>Browse product types to see the brands and products available in the shop.</p></div><a class="button button-ghost" href="all-products.html">View all products →</a></div>':'<div class="section-head"><div><span class="eyebrow">Shop by type</span><h2>Browse product types.</h2><p>Select a category to see the brands we carry.</p></div></div>')+''+(page==="home"?productTypeStrip():'<div class="product-type-grid" id="product-type-grid">'+showroomProductTypes.map(productTypeCard).join("")+'</div>')+'<section id="product-search-results" class="product-search-results" aria-live="polite" hidden></section><section id="product-type-results" class="product-type-results" aria-live="polite" hidden><div class="section-head"><div><span class="eyebrow">Brands in the shop</span><h2 id="product-type-title"></h2><p id="product-type-count"></p></div></div><div class="product-brand-grid" id="product-type-brand-grid"></div></section></div></section>';
}else if(target==="about"){
main.innerHTML=pageHeading("About Prakash International India","A neighbourhood electrical shop built around helpful service.","We serve households, electricians, contractors and trade counters from our shop at "+h(cfg.address)+" with practical product guidance across electricals and home appliances.","about-shop")+
'<section class="section"><div class="container story-grid"><article class="panel"><span class="eyebrow">Our shop</span><h2>Local service. A wide choice.</h2><p>Prakash International India brings everyday electrical essentials and home appliances together under one roof. Visit us for switches, protection, wires, fans, lights, fittings, spares and appliance enquiries.</p><p>Our team supports both individual purchases and bulk requirements. Contact the counter with a brand, model, size or quantity and we will help with availability.</p><a class="button button-primary" href="index.html#contact-visit">Plan a visit</a></article><article class="panel"><span class="eyebrow">Our own brand</span><h2 data-no-translate>Kool India</h2><p>Our own range includes juicer mixer grinders, fans, electric mathani and home appliances. Ask us about current models and details.</p><ul class="detail-list"><li>Owners: '+h(cfg.owners)+'</li><li>Retail and wholesale enquiries</li><li>'+h(cfg.address)+'</li></ul></article></div></section>'+brandSection()+
(page==="home"?"":'<section class="section section-soft"><div class="container"><div class="section-head"><div><span class="eyebrow">Our departments</span><h2>Explore the range.</h2></div></div><div class="category-grid">'+data.CATEGORIES.map(categoryCard).join("")+'</div></div></section>');
}else if(target==="contact"){
main.innerHTML=pageHeading("Contact & Visit","Talk to the shop team.","Ask about stock, product specifications, retail orders or wholesale quantities. We will reply on WhatsApp.","contact-visit")+
'<section class="section"><div class="container contact-grid"><section class="panel"><h2>Shop details</h2><div class="contact-method"><span class="contact-dot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle></svg></span><div><strong>Visit us</strong><span>'+h(cfg.address)+'</span></div></div><div class="contact-method"><span class="contact-dot"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.3 1.7.57 2.49a2 2 0 0 1-.45 2.11L8 9.91a16 16 0 0 0 6 6l1.59-1.23a2 2 0 0 1 2.11-.45c.79.27 1.63.46 2.49.57A2 2 0 0 1 22 16.92Z"></path></svg></span><div><strong>Call the counter</strong>'+cfg.phones.map(function(n){return'<span><a href="tel:'+h(n)+'">'+h(n)+'</a></span>'}).join("")+'</div></div><div class="contact-method"><span class="contact-dot"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3.5 2"></path></svg></span><div><strong>Opening hours</strong><span>'+h(cfg.hoursLabel)+'</span></div></div><p><a class="button button-primary" href="'+waLink+'" target="_blank" rel="noopener">WhatsApp us</a></p><a href="'+cfg.mapUrl+'" target="_blank" rel="noopener"><span class="text-link">Open directions in Maps →</span></a></section>'+
'<section class="panel"><h2>Send an enquiry</h2><p>Fill this in and it will open a WhatsApp message addressed to our counter.</p><form id="contact-form"><div class="form-grid"><div class="form-field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div><div class="form-field"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" autocomplete="tel" required></div><div class="form-field"><label for="type">Enquiry type</label><select id="type" name="type"><option>Product enquiry</option><option>Retail order</option><option>Wholesale enquiry</option><option>Contractor / project</option></select></div><div class="form-field"><label for="qty">Items or quantity</label><input id="qty" name="qty"></div><div class="form-field full"><label for="message">What do you need?</label><textarea id="message" name="message" required></textarea></div><div class="form-field full"><button class="button button-primary" type="submit">Continue to WhatsApp →</button></div></div></form></section></div></section>';
}else if(target==="card"){
main.innerHTML=pageHeading("Digital E-Card","Prakash International India, Agra.","Save our contact details or share this visiting card with a friend, electrician or contractor.","digital-ecard")+
'<section class="section"><div class="container card-grid"><article class="digital-card"><div class="brand-lockup"><img class="brand-symbol-logo" src="images-part-1/prakash-international-logo.png" alt=""><span class="brand-copy"><strong>Prakash International India</strong><span>Multi-Brand Electrical & Home Appliance Shop</span></span></div><'+(page==="home"?"h2":"h1")+'>Electricals · Appliances · Agra</'+(page==="home"?"h2":"h1")+'><p>Owners: '+h(cfg.owners)+'</p><p>'+h(cfg.address)+'</p><p>'+h(cfg.hoursLabel)+'</p><ul class="detail-list"><li>Retail and wholesale purchases</li></ul><section class="ecard-brands" aria-label="Brands"><h2>Brands</h2><ul class="ecard-brand-list">'+ecardBrands.map(function(name){return name==="Kool India"?'<li><span data-no-translate>'+h(name)+'</span><small>Own Brand</small></li>':'<li data-no-translate>'+h(name)+'</li>'}).join("")+'</ul></section><div class="card-action-row"><details class="call-options"><summary class="button button-primary">Call</summary><div class="call-options-list">'+cfg.phones.map(function(n){return'<a href="tel:'+h(n)+'">'+h(n)+'</a>'}).join("")+'</div></details><details class="call-options whatsapp-options"><summary class="button button-ghost">WhatsApp</summary><div class="call-options-list">'+cfg.phones.map(function(n){return'<a href="https://wa.me/91'+h(n)+'" target="_blank" rel="noopener">'+h(n)+'</a>'}).join("")+'</div></details><button class="button button-ghost" id="save-contact" type="button">Save contact</button><button class="button button-ghost" id="share-card" type="button">Share card</button></div></article><aside class="panel"><h2>Find us</h2><p>'+h(cfg.address)+'</p><a class="button button-ghost" href="'+cfg.mapUrl+'" target="_blank" rel="noopener">Open directions →</a><p class="product-meta">For current selection and pricing, please call or message before visiting.</p></aside></div></section>';
}
return main.innerHTML;
}
var pageMarkup=renderContent(page);
if(page==="home")pageMarkup += ["products","about","contact"].map(renderContent).join("")+cta("Planning a purchase or project?","Tell us what you need and our Agra shop team will help you check availability.")+renderContent("card");
if(page==="home"||page==="products")pageMarkup += cartWidget();
main.innerHTML=pageMarkup;
if(page==="all-products"||page==="home"||page==="products"){var cartDock=document.getElementById("shopping-cart");main.addEventListener("click",function(e){var add=e.target.closest("[data-add-to-cart]");if(add){var name=add.dataset.cartName,category=add.dataset.cartCategory,controls=add.closest(".add-to-cart-controls"),quantityInput=controls&&controls.querySelector("[data-cart-quantity]"),quantity=quantityInput?Math.floor(Number(quantityInput.value)):1,found=-1;if(!isFinite(quantity)||quantity<1)quantity=1;for(var i=0;i<cart.length;i++){if(cart[i].name===name&&cart[i].category===category){found=i;break}}if(found<0)cart.push({name:name,category:category,quantity:quantity});else cart[found].quantity+=quantity;if(quantityInput)quantityInput.value="1";renderCart();return}var control=e.target.closest("[data-cart-action]");if(!control)return;var action=control.dataset.cartAction;if(action==="clear"){cart=[];renderCart();cartDock.open=false;return}var index=Number(control.dataset.cartIndex);if(index<0||index>=cart.length)return;var line=control.closest(".cart-line-item"),editForm=line&&line.querySelector(".cart-edit-form"),editInput=editForm&&editForm.querySelector("[data-cart-edit-quantity]");if(action==="edit"){if(!editForm)return;editForm.hidden=false;line.classList.add("is-editing");if(editInput){editInput.value=String(cart[index].quantity);editInput.focus();editInput.select()}return}if(action==="cancel"){if(editForm){editForm.hidden=true;line.classList.remove("is-editing");if(editInput)editInput.value=String(cart[index].quantity)}return}if(action==="save"){if(!editInput)return;var editedQuantity=Math.floor(Number(editInput.value));if(!isFinite(editedQuantity)||editedQuantity<1){editInput.value=String(cart[index].quantity);editInput.focus();return}cart[index].quantity=editedQuantity;renderCart();return}if(action==="increase")cart[index].quantity++;else if(action==="decrease"){cart[index].quantity--;if(cart[index].quantity<=0)cart.splice(index,1)}else if(action==="remove")cart.splice(index,1);renderCart()})}
if(page==="all-products"||page==="home"||page==="products"){var cartCheckoutForm=document.getElementById("cart-checkout-form");if(cartCheckoutForm)cartCheckoutForm.addEventListener("submit",function(e){e.preventDefault();var shopNameField=e.currentTarget.querySelector("[name=shopName]"),shopName=shopNameField.value.trim();if(!shopName){shopNameField.setCustomValidity(window.PII.translateText("Enter your shop name to place the order."));shopNameField.reportValidity();shopNameField.setCustomValidity("");return}var submitter=e.submitter||e.currentTarget.querySelector("[data-order-phone]"),number=submitter&&submitter.dataset.orderPhone;if(!number)return;var message="Hello Prakash International India, I would like to place an order.\nShop name: "+shopName+"\nItems:\n"+cart.map(function(item){return"- "+item.quantity+" × "+item.name+" ("+item.category+")"}).join("\n")+"\nPlease confirm availability and total price.";message=window.PII.translateText(message);window.open("https://wa.me/91"+number+"?text="+encodeURIComponent(message),"_blank","noopener,noreferrer")})}
if(page==="home"&&(window.location.hash==="#store-catalog"||window.location.hash==="#about-shop"||window.location.hash==="#contact-visit"||window.location.hash==="#digital-ecard")){var anchorId=window.location.hash==="#about-shop"?"about-shop":window.location.hash==="#contact-visit"?"contact-visit":window.location.hash==="#digital-ecard"?"digital-ecard":"store-catalog",anchorTarget=document.getElementById(anchorId);if(anchorTarget)window.setTimeout(function(){anchorTarget.scrollIntoView({behavior:"auto",block:"start"})},0)}

var theme=document.getElementById("theme");
function syncTheme(){var dark=document.documentElement.dataset.theme==="dark";theme.setAttribute("aria-pressed",String(dark));theme.setAttribute("aria-label",dark?"Switch to bright shop mode":"Switch to dark night mode");theme.querySelector(".theme-glyph").textContent=dark?"☀":"☾"}
syncTheme();
theme.addEventListener("click",function(){document.documentElement.classList.add("theme-transitioning");document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("pii_theme",document.documentElement.dataset.theme)}catch(e){}syncTheme();window.setTimeout(function(){document.documentElement.classList.remove("theme-transitioning")},280)});
var menu=document.getElementById("menu-toggle");
menu.addEventListener("click",function(){var nav=document.getElementById("main-nav"),open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
var siteSearch=document.getElementById("site-search"),searchParams=new URLSearchParams(window.location.search),initialProductQuery=searchParams.get("q")||"";
if(page==="home"){siteSearch.value=initialProductQuery;if(initialProductQuery){renderProductSearchResults(initialProductQuery);var searchResults=document.getElementById("product-search-results");if(searchResults)searchResults.scrollIntoView({behavior:"auto",block:"start"})}}
siteSearch.addEventListener("keydown",function(e){if(e.key==="Enter"&&this.value.trim()){var query=this.value.trim();if(page==="home"){renderProductSearchResults(query);var searchResults=document.getElementById("product-search-results");if(searchResults)searchResults.scrollIntoView({behavior:"smooth",block:"start"})}else window.location.href="index.html?q="+encodeURIComponent(query)}});
if(page==="products"||page==="home"){
var typeGrid=document.getElementById("product-type-grid"),typeResults=document.getElementById("product-type-results"),typeTitle=document.getElementById("product-type-title"),typeCount=document.getElementById("product-type-count"),brandGrid=document.getElementById("product-type-brand-grid");
if(typeGrid)typeGrid.addEventListener("click",function(e){var button=e.target.closest("[data-product-type]");if(!button)return;var selectedIndex=Number(button.dataset.productType),selected=showroomProductTypes[selectedIndex];if(!selected)return;Array.prototype.forEach.call(typeGrid.querySelectorAll("[data-product-type]"),function(item){item.setAttribute("aria-pressed",String(Number(item.dataset.productType)===selectedIndex))});typeGrid.classList.add("has-selection");typeTitle.textContent=selected.title;typeCount.textContent=selected.brands.length+(selected.brands.length===1?" brand":" brands");brandGrid.innerHTML=selected.brands.map(function(name){return productBrandCard(selected.title,name)}).join("");typeResults.hidden=false;typeResults.scrollIntoView({behavior:"smooth",block:"start"})});

}
if(page==="contact"||page==="home")document.getElementById("contact-form").addEventListener("submit",function(e){e.preventDefault();var v=new FormData(e.currentTarget),text="Hello Prakash International India, I have a "+v.get("type")+".\nName: "+v.get("name")+"\nPhone: "+v.get("phone")+"\nItems / quantity: "+(v.get("qty")||"Not specified")+"\nMessage: "+v.get("message");text=window.PII.translateText(text);window.open(waLink+"?text="+encodeURIComponent(text),"_blank","noopener")});
if(page==="card"||page==="home"){
document.getElementById("save-contact").addEventListener("click",function(){var card="BEGIN:VCARD\nVERSION:3.0\nFN:Prakash International India\nORG:Prakash International India\nTITLE:Electrical & Home Appliance Shop\n"+cfg.phones.map(function(n){return"TEL;TYPE=WORK,VOICE:+91"+n}).join("\n")+"\nADR;TYPE=WORK:;;"+cfg.address.replace(/[,;]/g," ")+"\nURL:"+cfg.mapUrl+"\nEND:VCARD",blob=new Blob([card],{type:"text/vcard;charset=utf-8"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="prakash-international-india.vcf";a.click();URL.revokeObjectURL(a.href)});
document.getElementById("share-card").addEventListener("click",function(){var d={title:"Prakash International India",text:cfg.address+" · "+cfg.phones.join(", "),url:window.location.href};if(navigator.share)navigator.share(d).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(window.location.href);else window.prompt("Copy this digital card link:",window.location.href)})
}
})();
