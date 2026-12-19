"use strict";
/* ReThread Vintage — one-of-one vintage & thrift marketplace */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>"$"+Number(n).toFixed(2).replace(/\.00$/,"");
const CATS=["Denim & Workwear","Dresses","Outerwear","Knitwear","Tees & Sweatshirts","Skirts & Trousers","Accessories"];
const ERAS=["1960s","1970s","1980s","1990s","2000s"];
const SELLERS=[
{id:"s1",name:"Moth & Maple",owner:"June Hartley",city:"Portland, Oregon",since:2019,rating:4.9,sales:1284,specialty:"Denim & workwear",img:"images/17139455.jpg",bio:"June spent a decade repairing workwear for a logging-town tailor before opening Moth & Maple. Every pair of jeans is measured flat, photographed in daylight, and graded with the flaws circled — never hidden.",response:"within a few hours"},
{id:"s2",name:"The Sunday Rail",owner:"Priya Nair",city:"Austin, Texas",since:2020,rating:5.0,sales:862,specialty:"Dresses & occasion pieces",img:"images/19938757.jpg",bio:"Priya hunts estate sales across central Texas for dresses with a story: prom gowns, tea dresses and the occasional hand-sewn wedding piece. She steams, mends loose hems, and dates each label by hand.",response:"same day"},
{id:"s3",name:"Copperline Vintage",owner:"Marcus Webb",city:"Chicago, Illinois",since:2018,rating:4.8,sales:1976,specialty:"Leather & outerwear",img:"images/374677.jpg",bio:"Marcus conditions every leather jacket with balm, checks every zipper tooth by tooth, and will tell you plainly when a coat has one winter left in it. No surprises, ever.",response:"within a day"},
{id:"s4",name:"Fern & Fable",owner:"Elena Rossi",city:"Burlington, Vermont",since:2021,rating:4.9,sales:543,specialty:"Knitwear & natural fibres",img:"images/5710036.jpg",bio:"Elena is a former knitwear designer who can date a sweater by its shoulder seam. She darns moth nibbles visibly, in matching yarn, and notes every repair on the listing.",response:"within a few hours"},
{id:"s5",name:"Static Bloom",owner:"Dana Whitfield",city:"Nashville, Tennessee",since:2019,rating:4.7,sales:1108,specialty:"Tees, sweatshirts & tour merch",img:"images/28292566.jpg",bio:"Dana toured as a merch seller in the nineties and kept everything. Static Bloom is single-stitch tees, faded sweatshirts and the softest shirts you will ever own.",response:"same day"},
{id:"s6",name:"Alder & Hem",owner:"Ruth Okafor",city:"Minneapolis, Minnesota",since:2022,rating:4.9,sales:391,specialty:"Skirts, trousers & tailoring",img:"images/6461120.jpg",bio:"Ruth trained as a pattern cutter, so Alder & Hem listings read like fitting notes: rise, sweep, drape, and exactly how a waistband will sit. Alterations advice is free with every order.",response:"within a few hours"},
{id:"s7",name:"The Brass Key",owner:"Tomás Herrera",city:"Santa Fe, New Mexico",since:2017,rating:4.8,sales:1540,specialty:"Bags & accessories",img:"images/6650009.jpg",bio:"Tomás restores leather goods the slow way — saddle soap, edge paint, hand-stitched handles. A Brass Key bag arrives ready for another thirty years of daily use.",response:"within a day"},
{id:"s8",name:"Golden Hour Goods",owner:"Sadie Lindqvist",city:"Marfa, Texas",since:2020,rating:5.0,sales:726,specialty:"1970s western & prairie",img:"images/13003509.jpg",bio:"Sadie drives the desert estate circuit in a pickup with a clothing rail bolted in the back. Golden Hour Goods is prairie dresses, pearl snaps and sun-faded denim.",response:"same day"}
];
/* id,title,cat,era,year,grade,labelSize,fit,price,compareAt,colour,fabric,seller,img,flaws,story,clues,measurements */
const RAW=[
["p01","Stonewash Trucker Jacket","Denim & Workwear","1980s",1986,"A","L","Modern M–L, boxy",86,148,"Mid stonewash blue","12.5oz cotton denim","s1","36647222","Light fade at elbows; one replaced cuff button.","Bought new in Spokane in 1986 and worn on a wheat farm every harvest until 2004. The fade map is honest farm work, not a wash effect.","Brass shank buttons, single-needle yoke stitching, care label with pre-1990 washing symbols.","Pit to pit 22in · Length 25in · Sleeve 24.5in · Shoulder 18in"],
["p02","Indigo Chore Coat","Denim & Workwear","1970s",1974,"B","42","Modern L, relaxed",118,210,"Deep indigo","Cotton twill denim","s1","6770037","Small darn at left pocket corner; cuff wear.","A railroad worker's chore coat from Duluth, with a pencil pocket worn smooth by forty years of timetables.","Metal tack buttons, chain-stitched hems, union-made label inside the placket.","Pit to pit 23in · Length 29in · Sleeve 25in · Shoulder 19in"],
["p03","Pale Wash Denim Jacket","Denim & Workwear","1990s",1993,"A+","M","Modern M, slightly cropped",74,128,"Pale sky blue","Cotton denim","s8","6764727","No flaws found; appears worn only a handful of times.","Found folded in a cedar chest in Alpine, Texas, still holding its original creases. A true time capsule from 1993.","Matte nickel buttons, boxy cropped cut, printed (not woven) size label.","Pit to pit 21in · Length 23.5in · Sleeve 23in · Shoulder 17.5in"],
["p04","Straight-Leg Selvedge Jeans","Denim & Workwear","1990s",1996,"A","32×32","Modern 32 waist, straight",92,165,"Mid blue","Selvedge cotton denim","s1","1235692","Honeycomb fade behind knees; hems intact, never shortened.","One owner, a Seattle bike mechanic, who rotated three pairs for a decade. The fades are earned, the denim still crisp.","Redline selvedge outseam, button fly, leather patch with 1990s lettering.","Waist 32in · Inseam 32in · Rise 11in · Leg opening 8in"],
["p05","Rail of Faded Work Jeans — Pick Your Pair","Denim & Workwear","1980s",1984,"B","30–36","Modern 30–36, straight",58,110,"Assorted faded blues","Cotton denim","s1","17139455","Varies by pair; each photographed and graded before dispatch.","June's famous rail: forty pairs of work jeans sorted by waist. Tell us your size at checkout and she pulls the best-graded pair in it.","Mixed brass and copper rivets; all pre-1990 chain-stitched hems.","Waist 30–36in · Inseam 30–34in · Rise 11–12in"],
["p06","Scarlet Polka-Dot Swing Dress","Dresses","1960s",1962,"A","12","Modern UK 10 / US 6",145,260,"Scarlet & cream","Cotton sateen","s2","8725199","One tiny pin mark at waist seam; zip runs smoothly.","Worn to a 1962 Austin dance hall by a woman who kept the ticket stub in the pocket. The stub stays with the dress.","Metal side zip, pinked seam allowances, hand-finished hem.","Bust 36in · Waist 28in · Length 41in · Skirt sweep 96in"],
["p07","Navy Polka-Dot Tea Dress","Dresses","1960s",1965,"A+","10","Modern UK 8 / US 4",132,235,"Navy & white","Rayon crepe","s2","12282638","No flaws found; colours remain deep and even.","An estate piece from Galveston, stored in tissue since the seventies. The rayon still drapes like water.","Back metal zip, bound buttonholes, woven label with 1960s care wording.","Bust 34in · Waist 26in · Length 42in"],
["p08","Ivory Puff-Sleeve Dress","Dresses","1970s",1978,"B","14","Modern UK 12 / US 8",98,180,"Ivory","Cotton voile & lace","s2","31770679","Faint age spots at hem (photographed); lace intact.","Sewn by a home dressmaker in San Marcos for her daughter's graduation. The hand-rolled hems are better than factory work.","Home-sewn construction, French seams, vintage pattern envelope included.","Bust 38in · Waist 30in · Length 44in"],
["p09","Pink Floral Garden Dress","Dresses","1970s",1976,"A","12","Modern UK 10 / US 6",88,155,"Pink floral","Polyester chiffon","s8","18488531","One replaced sash loop; otherwise excellent.","A Marfa garden-party dress that survived fifty summers in a cedar wardrobe. The sash still ties in a perfect bow.","Plastic coil zip (post-1974), serged seams, sash in matching fabric.","Bust 36in · Waist 28in · Length 40in"],
["p10","Slate Blue Day Dress","Dresses","1960s",1968,"B","14","Modern UK 12 / US 8",76,140,"Slate blue","Wool crepe","s2","29899920","Light underarm fade; small moth repair at back skirt, darned invisibly.","An office dress from a Chicago secretary who labelled every garment with the year she bought it. This one says 1968.","Metal zip, lined bodice, hand-set sleeves.","Bust 38in · Waist 30in · Length 43in"],
["p11","Black Leather Café Jacket","Outerwear","1980s",1985,"A","L","Modern L, tailored",240,430,"Black","Full-grain cowhide","s3","14790656","Creasing at elbows; lining replaced in 2019 (noted honestly).","Ridden across Route 66 twice by its first owner, then retired to a closet in Flagstaff. The leather is broken in exactly right.","YKK brass zips of the era, quilted shoulder panels, snap collar.","Pit to pit 22.5in · Length 26in · Sleeve 25in · Shoulder 18.5in"],
["p12","Cognac Leather Racer","Outerwear","1990s",1994,"A+","M","Modern M, slim",215,390,"Cognac brown","Lambskin leather","s3","15037845","No flaws found; leather still has its original sheen.","A gift that never fit its recipient, kept in its garment bag since 1994. Effectively unworn, with thirty years of softness.","Satin lining, matte snaps, 1990s woven brand label.","Pit to pit 21in · Length 25.5in · Sleeve 24.5in"],
["p13","Camel Wool Wrap Coat","Outerwear","1980s",1982,"A","12","Modern UK 10–12",168,320,"Camel","Wool & cashmere blend","s3","16115835","One belt loop restitched; no moth damage.","From a Minneapolis department-store buyer who kept her coats in rotation and her receipts in a hatbox. Receipt copy included.","Hand-finished buttonholes, raglan sleeve, horn buttons.","Pit to pit 22in · Length 44in · Sleeve 23in (raglan)"],
["p14","Belted Camel Overcoat","Outerwear","1970s",1977,"B","14","Modern UK 12–14",142,275,"Warm camel","Wool melton","s3","7237193","Light pilling at cuffs, brushed out; belt shows gentle wear.","A Vermont schoolteacher's winter coat, worn for twenty school years and always hung on a wooden hanger.","Wide 1970s lapels, patch pockets, half-belt back detail.","Pit to pit 23in · Length 46in · Sleeve 24in"],
["p15","Deep Teal Wool Coat","Outerwear","1960s",1966,"A","12","Modern UK 10 / US 6",156,290,"Deep teal","Wool bouclé","s3","19099688","Tiny repair at pocket edge; colour remains rich.","Bought in 1966 for a honeymoon in Quebec City and worn every winter since, sparingly. The bouclé texture is superb.","Bound buttonholes, bracelet sleeves, silk-blend lining.","Pit to pit 21in · Length 42in · Sleeve 22in"],
["p16","Oatmeal Ribbed Turtleneck","Knitwear","1970s",1973,"A","M","Modern M, close fit",64,118,"Oatmeal","Lambswool","s4","6995898","No flaws found; ribbing still springy.","Knitted in a small Scottish mill and sold through a Burlington boutique. Elena calls it 'the platonic turtleneck'.","Fully-fashioned seams, 1970s mill label, natural horn-tone care tag.","Pit to pit 19in (stretches to 22) · Length 25in · Sleeve 23in"],
["p17","Cream Hand-Knit Sweater","Knitwear","1980s",1984,"B","L","Modern M–L, relaxed",72,135,"Cream","Wool & alpaca","s4","5789008","Two visible darns at hem in matching yarn (photographed).","Hand-knitted by a Vermont grandmother for a granddaughter who outgrew it in one winter. The darns are Elena's, done visibly and proudly.","Hand-knit construction, no side seams, yarn tails woven by hand.","Pit to pit 22in · Length 26in · Sleeve 22in"],
["p18","Chunky Cable Cardigan","Knitwear","1990s",1991,"A","L","Modern L, oversized",84,150,"Ecru","Cotton & wool","s4","8989603","Slight stretch at cuffs; buttons all original.","The cardigan every 1991 film heroine wore, sourced from a single-owner wardrobe in Duluth. Heavy, warm, perfect.","Chunky cable knit, wooden toggle buttons, drop shoulders.","Pit to pit 24in · Length 28in · Sleeve 21in (drop shoulder)"],
["p19","Stack of Folded Knits — Sweater Bundle","Knitwear","1980s",1987,"B","M–L","Modern M–L",96,175,"Cream, rust & sage","Mixed wool blends","s4","5710036","Each knit graded B or better; one small darn in the set.","Elena's sweater bundle: three knits that work as a capsule — cream crew, rust V-neck, sage roll-neck. Sold together, priced as one.","Mixed 1980s labels; all natural-fibre dominant.","Pit to pit 20–23in · Lengths 24–27in"],
["p20","1980 Graphic Tee","Tees & Sweatshirts","1980s",1980,"B","M","Modern S–M, slim",48,92,"White & red","Cotton jersey","s5","1730772","Soft thinning at collar; print crackle consistent with age.","A genuine 1980 print, not a reissue. Dana found it in a Tulsa thrift bin in 1998 and has been waiting for the right rail.","Single-stitch hems, paper-thin jersey, screen print sunk into the fabric.","Pit to pit 19in · Length 26in · Shoulder 16.5in"],
["p21","Faded Graphic Tee","Tees & Sweatshirts","1990s",1995,"B","L","Modern M–L, boxy",44,85,"Washed white","Cotton jersey","s5","32597626","Even fade throughout; one pinhole at hem.","Ninety-five, the summer of a thousand gigs. The fade is the point — no new tee will ever feel like this.","Tubular knit body, single-stitch sleeves, 1990s neck label.","Pit to pit 21.5in · Length 27in"],
["p22","Striped Western Shirt","Tees & Sweatshirts","1970s",1975,"A","M","Modern M, tailored",58,108,"Rust & navy stripe","Cotton-poly blend","s8","3967060","No flaws found; pearl snaps all present.","A dance-hall shirt from a Fort Worth honky-tonk regular. Sadie swears it still smells faintly of cedar and Saturday nights.","Pearl snap buttons, pointed yoke, 1970s collar shape.","Pit to pit 20.5in · Length 28in · Sleeve 24in"],
["p23","Striped Ringer Tee","Tees & Sweatshirts","2000s",2003,"A+","M","Modern M",36,68,"White & navy stripe","Cotton jersey","s5","28292566","No flaws found; appears unworn.","Early-2000s ringer from a Nashville merch deadstock box. The collar ribbing is still tight — a small miracle.","Ringer collar, side-seamed body, 2000s printed label.","Pit to pit 20in · Length 27in"],
["p24","White Pleated Maxi Skirt","Skirts & Trousers","1970s",1979,"A","12","Modern UK 10 / US 6",78,145,"White","Polyester chiffon","s6","4690507","Hem freshly pressed; one faint mark near waistband, hidden when worn.","A disco-era pleated skirt that moves like poured milk. Ruth re-pressed every pleat by hand.","Accordion pleats, elastic-back waistband, 1970s care label.","Waist 28in (stretches to 32) · Length 38in"],
["p25","Lilac Circle Skirt","Skirts & Trousers","1960s",1964,"B","10","Modern UK 8 / US 4",66,122,"Lilac print","Cotton poplin","s6","16922816","Slight fade at fold lines; waistband button replaced.","A full circle skirt made for spinning, from a Memphis dance teacher's wardrobe. It still spins beautifully.","Metal waist zip, hand-stitched hem, circle cut from a single width.","Waist 26in · Length 27in · Sweep 180in"],
["p26","Cobalt Prairie Maxi Skirt","Skirts & Trousers","1970s",1976,"A","14","Modern UK 12 / US 8",82,152,"Cobalt blue","Cotton gauze","s8","13003509","No flaws found; gauze remains strong.","Prairie skirt from a Taos artist who wore it to every market day for a decade. Sun-faded at the hem in the best way.","Tiered construction, drawstring waist, hand-dyed appearance.","Waist 30in (drawstring, 26–34) · Length 40in"],
["p27","Black Leather Mini Skirt","Skirts & Trousers","1990s",1997,"A","10","Modern UK 8 / US 4",94,175,"Black","Lambskin leather","s6","2343734","Light creasing at front; zip perfect.","Nineties minimalism in lambskin so soft it folds like cloth. From a Chicago boutique owner's own closet.","Concealed back zip, fully lined, 1990s slim cut.","Waist 27in · Hip 36in · Length 16in"],
["p28","Two-Tone Structured Handbag","Accessories","1960s",1963,"A","One size","—",128,240,"Rose & chestnut","Leather","s7","4830926","Corner scuffs polished out; clasp works crisply.","A 1963 structured bag that held opera programmes and, once, a very small dog. Tomás has conditioned every panel.","Brass frame clasp, suede lining, hand-stitched handle.","Width 10in · Height 8in · Depth 3.5in · Strap drop 5in"],
["p29","Chestnut Top-Handle Bag","Accessories","1970s",1972,"A+","One size","—",146,270,"Chestnut brown","Vegetable-tanned leather","s7","6650009","No flaws found; patina even and rich.","Bought in Florence in 1972 and carried daily for thirty years. The patina is the kind money cannot buy new.","Saddle stitching, solid brass hardware, unlined interior.","Width 11in · Height 9in · Depth 4in · Strap drop 6in"],
["p30","Tan Leather Satchel","Accessories","1980s",1988,"B","One size","—",112,205,"Tan","Bridle leather","s7","35095779","Water mark on flap (photographed); straps restitched by Tomás.","A school satchel that graduated to carrying manuscripts. The restitched straps will outlast us all.","Buckle straps, hand-stitched seams, 1980s maker's stamp.","Width 13in · Height 10in · Depth 4.5in · Strap drop 18in"]
];
const PIECES=RAW.map(r=>({id:r[0],title:r[1],cat:r[2],era:r[3],year:r[4],grade:r[5],size:r[6],fit:r[7],price:r[8],was:r[9],colour:r[10],fabric:r[11],seller:r[12],img:"images/"+r[13]+".jpg",flaws:r[14],story:r[15],clues:r[16],meas:r[17]}));
const JUST_SOLD_SEED=[
{title:"1970s Suede Fringe Jacket",price:188,img:"images/19938757.jpg",when:"Rehomed Tuesday",seller:"Golden Hour Goods"},
{title:"1960s Cashmere Twinset",price:124,img:"images/5710036.jpg",when:"Rehomed Monday",seller:"Fern & Fable"},
{title:"1980s Railroad Denim Overalls",price:96,img:"images/374677.jpg",when:"Rehomed Sunday",seller:"Moth & Maple"}];
const ALTERATIONS=[
{name:"Hem trousers or skirt",price:18,days:3,note:"Original hem kept on denim for +$6"},
{name:"Take in / let out waist",price:24,days:5,note:"Up to 2 inches, lining included"},
{name:"Shorten sleeves",price:22,days:4,note:"Cuffs and vents re-finished by hand"},
{name:"Replace zipper",price:28,days:6,note:"Metal or coil, matched to era"},
{name:"Invisible moth darning",price:15,days:7,note:"Per hole, yarn matched from our archive"},
{name:"Leather jacket relining",price:85,days:14,note:"Cotton twill or satin, pockets rebuilt"},
{name:"Dress restyling consultation",price:35,days:2,note:"45 minutes with Ruth, credited toward work"},
{name:"Full garment restoration",price:120,days:21,note:"Clean, repair, press — quoted after inspection"}];
const PROMOS={RETHREAD10:{pct:10,label:"10% off your order"},FIRSTTHREAD:{pct:15,label:"15% off your first order"},RAILFRIEND:{amt:12,label:"$12 off orders over $80",min:80}};

/* ---------- state ---------- */
const KEY="rethread_v1";
let S;
function defaults(){return{users:[],session:null,cart:[],wishlist:[],compare:[],sold:[],orders:[],offers:[],messages:[],following:[],listings:[],consignments:[],alterations:[],notify:[],points:{},credit:{},theme:"light",reset:null,contacts:[]};}
function load(){try{S=Object.assign(defaults(),JSON.parse(localStorage.getItem(KEY)||"{}"));}catch(e){S=defaults();} pruneHolds();}
function save(){localStorage.setItem(KEY,JSON.stringify(S));}
function pruneHolds(){const now=Date.now();const before=S.cart.length;S.cart=S.cart.filter(c=>c.expires>now&&!S.sold.includes(c.id));if(S.cart.length!==before)save();}
function hashPw(pw,salt){let h=5381;const str=salt+"::"+pw;for(let r=0;r<4000;r++){for(let i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))>>>0;}h=(h^ (h>>>13))>>>0;}return h.toString(16);}
function me(){return S.users.find(u=>u.email===S.session)||null;}
function allPieces(){return [...S.listings,...PIECES];}
function piece(id){return allPieces().find(p=>p.id===id);}
function seller(id){return SELLERS.find(s=>s.id===id)||{name:"You",owner:"Your rail",city:"",rating:5,sales:0,specialty:"Your listings",bio:"",response:"—"};}
function isSold(id){return S.sold.includes(id);}
function holdOf(id){pruneHolds();return S.cart.find(c=>c.id===id);}
function points(){return me()? (S.points[me().email]||0):0;}
function toast(msg){let w=$(".toast-wrap");if(!w){w=document.createElement("div");w.className="toast-wrap";document.body.appendChild(w);}const t=document.createElement("div");t.className="toast";t.textContent=msg;w.appendChild(t);setTimeout(()=>t.remove(),4200);}
function stars(r){return "★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r));}
function fmtCountdown(ms){if(ms<0)ms=0;const s=Math.floor(ms/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
function nextDrop(){const d=new Date();d.setHours(19,0,0,0);let add=(5-d.getDay()+7)%7;if(add===0&&Date.now()>d.getTime())add=7;d.setDate(d.getDate()+add);return d;}
function gradeNote(g){return{"A+":"Near mint — appears barely worn","A":"Excellent vintage condition","B":"Good, with honest wear noted","C":"Well loved — flaws photographed"}[g]||g;}

/* ---------- chrome ---------- */
function header(active){
 const u=me();pruneHolds();
 const links=[["index.html","Home","index"],["shop.html","The Rail","shop"],["drops.html","Friday Drop","drops"],["sellers.html","Sellers","sellers"],["sell.html","Sell With Us","sell"],["alterations.html","Alterations","alterations"],["about.html","Our Story","about"]];
 return `<div class="topbar">One of one, always. When a piece sells, it leaves the rail for good · Free shipping over $75 · Friday Drop every week at 7pm</div>
 <header class="site"><div class="wrap nav">
 <a class="logo" href="index.html"><span class="mark">R</span>Re<em>Thread</em>&nbsp;Vintage</a>
 <nav class="navlinks">${links.map(l=>`<a href="${l[0]}" class="${active===l[2]?"on":""}">${l[1]}</a>`).join("")}</nav>
 <button class="iconbtn" data-act="theme" aria-label="Toggle theme">${S.theme==="dark"?"☀ Light":"☾ Dark"}</button>
 <button class="iconbtn" data-act="bag">Bag${S.cart.length?`<span class="badge">${S.cart.length}</span>`:""}</button>
 ${u?`<a class="iconbtn" href="dashboard.html">${esc(u.name.split(" ")[0])}'s rail</a>`:`<a class="iconbtn" href="login.html">Sign in</a>`}
 </div></header>`;
}
function footer(){
 return `<footer class="site"><div class="wrap">
 <div class="footgrid">
 <div><div class="logo" style="color:#f7ead2"><span class="mark">R</span>Re<em>Thread</em>&nbsp;Vintage</div>
 <p style="opacity:.85;max-width:22rem">A marketplace of independent vintage sellers. Every piece is one of one, measured flat, graded honestly, and rehomed with its story intact.</p>
 <p class="small">ThreadPoints: earn 1 point per $1 · 500 points = $10 credit</p></div>
 <div><h3>Shop</h3><ul>${CATS.map(c=>`<li><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join("")}</ul></div>
 <div><h3>ReThread</h3><ul><li><a href="about.html">Our story</a></li><li><a href="sellers.html">Meet the sellers</a></li><li><a href="drops.html">The Friday Drop</a></li><li><a href="sell.html">Sell / consign</a></li><li><a href="alterations.html">Alterations & repairs</a></li></ul></div>
 <div><h3>Help</h3><ul><li><a href="faq.html">FAQ & grading guide</a></li><li><a href="contact.html">Contact us</a></li><li><a href="dashboard.html">Your dashboard</a></li><li><a href="checkout.html">Checkout</a></li><li><a href="forgot.html">Reset password</a></li></ul></div>
 </div>
 <p class="small" style="opacity:.7;margin-top:36px;border-top:1px dashed #5a4632;padding-top:18px">© ${new Date().getFullYear()} ReThread Vintage · Every garment here had a first life. Thank you for giving it a second.</p>
 </div></footer>`;
}
function pieceCard(p){
 const sold=isSold(p.id),hold=holdOf(p.id),wish=S.wishlist.includes(p.id),cmp=S.compare.includes(p.id);
 return `<article class="card piece">
 <div class="ph"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.title)}" loading="lazy"></a>
 <span class="pricetag">${money(p.price)}</span><span class="gradechip">Grade ${p.grade}</span>
 ${sold?`<div class="soldstamp"><span>SOLD</span></div>`:hold?`<span class="heldchip">Held for you · <span data-hold="${p.id}">${fmtCountdown(hold.expires-Date.now())}</span></span>`:""}
 <button class="heart ${wish?"on":""}" data-act="wish" data-id="${p.id}" aria-label="Wishlist">${wish?"♥":"♡"}</button></div>
 <div class="body"><span class="eyebrow">${p.era} · ${p.year}</span>
 <h3><a href="product.html?id=${p.id}">${esc(p.title)}</a></h3>
 <span class="meta">${esc(p.cat)} · Label ${esc(p.size)} · Fits ${esc(p.fit)}</span>
 <span class="meta">by <a href="seller.html?id=${p.seller}" style="text-decoration:underline">${esc(seller(p.seller).name)}</a> · ${esc(p.colour)}</span>
 <div class="price-row"><span class="price">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)} new equivalent</span><span class="save">save ${Math.round((1-p.price/p.was)*100)}%</span>`:""}</div></div>
 <div class="actions">
 ${sold?`<button class="btn ghost small" disabled>Rehomed</button>`:hold?`<a class="btn olive small" href="checkout.html">Checkout · held</a>`:`<button class="btn small" data-act="add" data-id="${p.id}">Add to bag</button>`}
 <button class="btn ghost small" data-act="compare" data-id="${p.id}">${cmp?"✓ Compare":"Compare"}</button>
 </div></article>`;
}
function justSold(){
 const mine=S.orders.flatMap(o=>o.items.map(i=>({title:i.title,price:i.price,img:i.img,when:"Rehomed just now",seller:i.sellerName})));
 const list=[...mine,...JUST_SOLD_SEED].slice(0,4);
 return `<div class="grid">${list.map(j=>`<article class="card piece"><div class="ph"><img src="${j.img}" alt="${esc(j.title)}" loading="lazy"><div class="soldstamp"><span>SOLD</span></div></div>
 <div class="body"><h3>${esc(j.title)}</h3><span class="meta">${esc(j.when)} · ${esc(j.seller)}</span><div class="price-row"><span class="price">${money(j.price)}</span></div></div></article>`).join("")}</div>`;
}
function compareBar(){
 if(!S.compare.length)return"";
 return `<div class="comparebar"><span>${S.compare.length} piece${S.compare.length>1?"s":""} to compare</span>
 <button class="btn small" data-act="show-compare">Compare now</button>
 <button class="btn ghost small" data-act="clear-compare" style="color:#f7ead2;border-color:#7a6248">Clear</button></div>`;
}
function render(html){$("#app").innerHTML=html+compareBar();window.scrollTo(0,0);}

/* ---------- pages ---------- */
function pageIndex(){
 const fresh=allPieces().filter(p=>!isSold(p.id)).slice(0,8);
 const drop=nextDrop();
 render(`${header("index")}<main class="wrap">
 <section class="hero"><div>
 <span class="eyebrow">One-of-one vintage · est. 2019</span>
 <h1>Clothes with a first life, ready for their second.</h1>
 <p class="lead">ReThread is a rail of singular pieces from eight independent vintage sellers — measured flat, graded honestly, flaws photographed, stories kept. When a piece sells, it is gone. That is the whole point.</p>
 <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn" href="shop.html">Browse the rail</a><a class="btn ghost" href="drops.html">This Friday's drop</a></div>
 <div class="stats"><div><b>${allPieces().filter(p=>!isSold(p.id)).length}</b><span>pieces on the rail</span></div><div><b>8</b><span>independent sellers</span></div><div><b>1962–2003</b><span>eras covered</span></div><div><b>4.9★</b><span>average seller rating</span></div></div>
 </div>
 <div class="heroimg"><img src="images/374677.jpg" alt="Browsing the rails at a vintage shop">
 <div class="swingtag"><b>Grade A · 1980s</b><br><span class="small">Every tag tells the truth: era, grade, flaws, measurements.</span></div></div>
 </section>

 <section class="section" style="padding-top:10px"><span class="eyebrow">Shop by decade</span><h2>Pick your era</h2>
 <div class="era-row">${ERAS.map((e,i)=>`<a class="era-tile" href="shop.html?era=${e}"><b>${e.slice(2)}</b><span>${["Swing dresses & structured bags","Prairie, denim & platform energy","Stonewash, leather & big shoulders","Minimalism & single-stitch tees","Y2K ringers & low-rise everything"][i]}</span><span>${allPieces().filter(p=>p.era===e&&!isSold(p.id)).length} pieces →</span></a>`).join("")}</div></section>

 <section class="section" style="padding-top:0"><div style="display:flex;justify-content:space-between;align-items:end;flex-wrap:wrap;gap:12px">
 <div><span class="eyebrow">Fresh on the rail</span><h2>Newly rehomed-able</h2></div><a class="btn ghost" href="shop.html">See everything →</a></div>
 <div class="grid">${fresh.map(pieceCard).join("")}</div></section>

 <section class="section" style="padding-top:0"><div class="split">
 <div class="stitch"><span class="eyebrow">The Friday Drop</span><h2>40 new pieces, every Friday at 7pm</h2>
 <p class="muted">Sellers hold their best finds for the drop. The good denim goes in minutes — set a reminder and be on the rail when it opens.</p>
 <div class="dropclock" data-dropclock></div>
 <p style="margin-top:18px"><a class="btn olive" href="drops.html">Preview the drop & get notified</a></p></div>
 <div class="panel"><span class="eyebrow">60-second style quiz</span><h2>What era are you?</h2>
 <form id="quiz">
 ${[["Your ideal Saturday",["q1","Estate sale at dawn","60s","Record store & coffee","70s","Thrift haul with friends","90s","Gallery, then a long lunch","80s"]],
 ["Pick a fabric",["q2","Crisp cotton sateen","60s","Broken-in denim","70s","Soft single-stitch jersey","90s","Wool & cashmere","80s"]],
 ["Your silhouette",["q3","Fitted waist, full skirt","60s","Flared & flowing","70s","Boxy & oversized","90s","Tailored & structured","80s"]],
 ["Your colour story",["q4","Scarlet & navy","60s","Sun-faded indigo","70s","Washed white & black","90s","Camel & cognac","80s"]]].map(q=>`
 <p><b>${q[0]}</b></p><div class="quizopt">${[0,1,2,3].map(i=>`<label><input type="radio" name="${q[1][0]}" value="${q[1][2+i*2]}" required>${q[1][1+i*2]}</label>`).join("")}</div>`).join("")}
 <p style="margin-top:18px"><button class="btn" type="submit">Reveal my era</button></p>
 <div id="quiz-result"></div></form></div>
 </div></section>

 <section class="section" style="padding-top:0"><span class="eyebrow">Just sold</span><h2>Recently rehomed</h2>
 <p class="muted">These found their people. Yours is still on the rail — for now.</p>${justSold()}</section>

 <section class="section" style="padding-top:0"><div class="split">
 <div><img src="images/19938757.jpg" alt="A rail of colourful vintage clothing" style="border-radius:22px;height:440px;width:100%;object-fit:cover"></div>
 <div><span class="eyebrow">How ReThread works</span><h2>Honest tags, held pieces, no restocks</h2>
 <p><b>1 · Measured & graded.</b> Every piece lists flat measurements, a modern fit estimate, a condition grade from A+ to C, and its flaws in plain words.</p>
 <p><b>2 · Held for 20 minutes.</b> Add a piece to your bag and it is yours alone while the clock runs — nobody else can take it.</p>
 <p><b>3 · Offers welcome.</b> Make a seller an offer on any piece. They answer fast, and accepted offers hold the piece at your price.</p>
 <p><b>4 · Alterations in-house.</b> Hems, waists, darning and relining by our own tailors, booked in two minutes.</p>
 <p><a class="btn" href="sell.html">Sell your vintage with us</a> <a class="btn ghost" href="alterations.html">Book alterations</a></p></div>
 </div></section>

 <section class="section" style="padding-top:0"><span class="eyebrow">The sellers</span><h2>Eight rails, eight obsessions</h2>
 <div class="grid">${SELLERS.slice(0,4).map(sellerCard).join("")}</div>
 <p class="center" style="margin-top:22px"><a class="btn ghost" href="sellers.html">Meet all eight sellers →</a></p></section>
 </main>${footer()}`);
 tickDrop();
 $("#quiz").addEventListener("submit",e=>{e.preventDefault();
  const fd=new FormData(e.target);const counts={};["q1","q2","q3","q4"].forEach(k=>counts[fd.get(k)]=(counts[fd.get(k)]||0)+1);
  const win=Object.entries(counts).sort((a,b)=>b[1]-a[1])[0][0];const era="19"+win+"s";
  const recs=allPieces().filter(p=>p.era===era&&!isSold(p.id)).slice(0,3);
  $("#quiz-result").innerHTML=`<div class="notice" style="margin-top:16px"><b>You are a ${era} soul.</b> ${{"1960s":"Structured, polished, a little bit dance-hall.","1970s":"Sun-faded, flowing, free.","1980s":"Bold shoulders, honest denim, big energy.","1990s":"Boxy, minimal, effortlessly cool."}[era]}</div>
  <div class="grid3" style="margin-top:16px">${recs.map(pieceCard).join("")}</div>
  <p><a class="btn olive" href="shop.html?era=${era}">Shop the ${era} rail →</a></p>`;});
}
function sellerCard(s){
 const n=allPieces().filter(p=>p.seller===s.id&&!isSold(p.id)).length;
 const fol=S.following.includes(s.id);
 return `<article class="card seller-card"><div style="display:flex;gap:14px;align-items:center"><span class="avatar">${esc(s.name[0])}</span>
 <div><h3 style="margin:0"><a href="seller.html?id=${s.id}">${esc(s.name)}</a></h3><span class="meta">${esc(s.owner)} · ${esc(s.city)}</span></div></div>
 <span class="stars">${stars(s.rating)}</span><span class="meta">${s.rating} · ${s.sales.toLocaleString()} sales · since ${s.since}</span>
 <p class="muted" style="margin:0">${esc(s.specialty)} · ${n} pieces on the rail now</p>
 <div style="display:flex;gap:8px;margin-top:auto"><a class="btn small" href="seller.html?id=${s.id}" style="flex:1">View rail</a>
 <button class="btn ghost small" data-act="follow" data-id="${s.id}">${fol?"✓ Following":"Follow"}</button></div></article>`;
}
function pageShop(){
 const q=new URLSearchParams(location.search);
 render(`${header("shop")}<main class="wrap"><section class="section" style="padding-bottom:20px">
 <span class="eyebrow">The rail</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Every piece, one of one</h1>
 <p class="muted" style="max-width:42rem">Search the rail, filter by era, grade, size or seller. Adding a piece holds it for you for 20 minutes. Sold pieces leave the rail the moment they are rehomed.</p>
 <div class="chiprow" id="cat-chips">${["All",...CATS].map(c=>`<button class="chip ${(q.get("cat")||"All")===c?"on":""}" data-cat="${esc(c)}">${c}</button>`).join("")}</div>
 <div class="toolbar">
 <div class="field"><label>Search</label><input id="f-q" placeholder="Denim, polka dot, camel…" value="${esc(q.get("q")||"")}"></div>
 <div class="field"><label>Era</label><select id="f-era"><option value="">All eras</option>${ERAS.map(e=>`<option ${q.get("era")===e?"selected":""}>${e}</option>`).join("")}</select></div>
 <div class="field"><label>Grade</label><select id="f-grade"><option value="">Any grade</option>${["A+","A","B","C"].map(g=>`<option>${g}</option>`).join("")}</select></div>
 <div class="field"><label>Size contains</label><input id="f-size" placeholder="M, 12, 32…"></div>
 <div class="field"><label>Sort</label><select id="f-sort"><option value="new">Freshest first</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="old">Oldest era first</option><option value="grade">Best grade first</option></select></div>
 </div>
 <div class="toolbar" style="grid-template-columns:repeat(4,1fr);margin-top:0">
 <div class="field"><label>Colour</label><input id="f-colour" placeholder="Blue, camel, black…"></div>
 <div class="field"><label>Max price ($)</label><input id="f-price" type="number" min="0" placeholder="Any"></div>
 <div class="field"><label>Seller</label><select id="f-seller"><option value="">All sellers</option>${SELLERS.map(s=>`<option value="${s.id}" ${q.get("seller")===s.id?"selected":""}>${esc(s.name)}</option>`).join("")}</select></div>
 <div class="field"><label>&nbsp;</label><button class="btn ghost" id="f-clear">Clear all filters</button></div>
 </div>
 <p id="shop-count" class="muted"></p><div class="grid" id="shop-grid"></div>
 <div id="shop-empty"></div>
 </section>
 <section class="section" style="padding-top:10px"><span class="eyebrow">Just sold</span><h2>Off the rail, into wardrobes</h2>${justSold()}</section>
 </main>${footer()}`);
 let cat=q.get("cat")||"All";
 function apply(){
  const query=$("#f-q").value.trim().toLowerCase(),era=$("#f-era").value,grade=$("#f-grade").value,
  size=$("#f-size").value.trim().toLowerCase(),colour=$("#f-colour").value.trim().toLowerCase(),
  max=parseFloat($("#f-price").value),sel=$("#f-seller").value,sort=$("#f-sort").value;
  let list=allPieces().filter(p=>!isSold(p.id));
  if(cat!=="All")list=list.filter(p=>p.cat===cat);
  if(era)list=list.filter(p=>p.era===era);
  if(grade)list=list.filter(p=>p.grade===grade);
  if(sel)list=list.filter(p=>p.seller===sel);
  if(size)list=list.filter(p=>(p.size+" "+p.fit).toLowerCase().includes(size));
  if(colour)list=list.filter(p=>p.colour.toLowerCase().includes(colour));
  if(!isNaN(max))list=list.filter(p=>p.price<=max);
  if(query)list=list.filter(p=>(p.title+" "+p.cat+" "+p.colour+" "+p.fabric+" "+p.era+" "+seller(p.seller).name).toLowerCase().includes(query));
  const gr={"A+":0,"A":1,"B":2,"C":3};
  if(sort==="low")list.sort((a,b)=>a.price-b.price);else if(sort==="high")list.sort((a,b)=>b.price-a.price);
  else if(sort==="old")list.sort((a,b)=>a.year-b.year);else if(sort==="grade")list.sort((a,b)=>gr[a.grade]-gr[b.grade]);
  $("#shop-count").textContent=list.length+" piece"+(list.length===1?"":"s")+" on the rail"+(cat!=="All"?" in "+cat:"");
  $("#shop-grid").innerHTML=list.map(pieceCard).join("");
  $("#shop-empty").innerHTML=list.length?"":`<div class="stitch center"><h3>Nothing on this part of the rail</h3><p class="muted">Try widening the filters — or check Friday's drop for fresh stock.</p><a class="btn" href="drops.html">Preview the drop</a></div>`;
 }
 $$("#cat-chips .chip").forEach(ch=>ch.addEventListener("click",()=>{cat=ch.dataset.cat;$$("#cat-chips .chip").forEach(x=>x.classList.toggle("on",x===ch));apply();}));
 ["f-q","f-era","f-grade","f-size","f-colour","f-price","f-seller","f-sort"].forEach(id=>{$("#"+id).addEventListener("input",apply);$("#"+id).addEventListener("change",apply);});
 $("#f-clear").addEventListener("click",()=>{location.href="shop.html";});
 apply();
}
function pageProduct(){
 const id=new URLSearchParams(location.search).get("id");const p=piece(id)||PIECES[0];const s=seller(p.seller);
 const sold=isSold(p.id),hold=holdOf(p.id),wish=S.wishlist.includes(p.id),fol=S.following.includes(p.seller);
 const related=allPieces().filter(x=>x.id!==p.id&&!isSold(x.id)&&(x.cat===p.cat||x.era===p.era)).slice(0,4);
 render(`${header("shop")}<main class="wrap"><section class="section">
 <p class="small"><a href="shop.html">The Rail</a> · <a href="shop.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> · <a href="shop.html?era=${p.era}">${p.era}</a></p>
 <div class="split wide">
 <div style="position:relative"><img src="${p.img}" alt="${esc(p.title)}" style="width:100%;height:640px;object-fit:cover;border-radius:24px;box-shadow:var(--shadow)">
 <span class="pricetag" style="font-size:1.15rem;padding:8px 18px 8px 26px">${money(p.price)}</span>
 ${sold?`<div class="soldstamp" style="border-radius:24px"><span>SOLD — REHOMED</span></div>`:""}
 <div class="swingtag" style="left:18px"><b>Grade ${p.grade} · ${p.year}</b><br><span class="small">${gradeNote(p.grade)}</span></div></div>
 <div><span class="eyebrow">${p.era} · ${esc(p.cat)} · one of one</span><h1 style="font-size:clamp(1.9rem,4vw,3rem)">${esc(p.title)}</h1>
 <p class="meta">by <a href="seller.html?id=${p.seller}" style="text-decoration:underline"><b>${esc(s.name)}</b></a> · ${esc(s.city)} · <span class="stars">${stars(s.rating)}</span> ${s.rating}</p>
 <div class="price-row"><span class="price" style="font-size:2rem">${money(p.price)}</span>${p.was?`<span class="was">${money(p.was)} new equivalent</span><span class="save">you save ${money(p.was-p.price)}</span>`:""}</div>
 <p class="small muted">Earn ${Math.round(p.price)} ThreadPoints with this piece · Free shipping over $75 · 14-day fit returns</p>
 ${sold?`<div class="notice"><b>This piece has been rehomed.</b> One-of-one means one of one — but the rail is full of singular things.</div><p><a class="btn" href="shop.html">Keep browsing the rail</a></p>`
 :hold?`<div class="notice"><b>Held for you.</b> This piece is reserved in your bag for <span class="count" data-hold="${p.id}">${fmtCountdown(hold.expires-Date.now())}</span> more minutes.</div>
 <p style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn olive" href="checkout.html">Go to checkout</a><button class="btn ghost" data-act="remove" data-id="${p.id}">Release hold</button></p>`
 :`<p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="add" data-id="${p.id}">Add to bag — hold 20 min</button>
 <button class="btn ghost" data-act="wish" data-id="${p.id}">${wish?"♥ Wishlisted":"♡ Wishlist"}</button>
 <button class="btn ghost" data-act="compare" data-id="${p.id}">Compare</button></p>`}
 <div class="panel" style="margin-top:18px"><h3>Make an offer</h3>
 <p class="muted small">${esc(s.name)} answers ${esc(s.response)}. Accepted offers hold the piece at your price for 20 minutes.</p>
 <form id="offer-form" style="display:flex;gap:10px"><input type="number" id="offer-amt" min="5" step="1" placeholder="Your offer ($)" required><button class="btn olive" type="submit">Send offer</button></form>
 <div id="offer-result"></div></div>
 <dl class="kv" style="margin-top:22px">
 <dt>Era & year</dt><dd>${p.era}, dated to ${p.year}</dd>
 <dt>Condition</dt><dd><b>Grade ${p.grade}</b> — ${gradeNote(p.grade)}</dd>
 <dt>Honest flaws</dt><dd>${esc(p.flaws)}</dd>
 <dt>Label size</dt><dd>${esc(p.size)}</dd>
 <dt>Modern fit</dt><dd>${esc(p.fit)}</dd>
 <dt>Flat measurements</dt><dd>${esc(p.meas)}</dd>
 <dt>Fabric</dt><dd>${esc(p.fabric)}</dd>
 <dt>Colour</dt><dd>${esc(p.colour)}</dd>
 <dt>Dating clues</dt><dd>${esc(p.clues)}</dd>
 </dl>
 <div class="stitch" style="margin-top:20px"><span class="eyebrow">Its story</span><p style="margin-bottom:0">${esc(p.story)}</p></div>
 <div class="panel" style="margin-top:18px"><div style="display:flex;gap:14px;align-items:center"><span class="avatar">${esc(s.name[0])}</span>
 <div><b><a href="seller.html?id=${p.seller}">${esc(s.name)}</a></b><br><span class="meta">${esc(s.specialty)} · ${s.sales.toLocaleString()} sales</span></div></div>
 <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"><button class="btn ghost small" data-act="follow" data-id="${p.seller}">${fol?"✓ Following seller":"Follow seller"}</button>
 <a class="btn ghost small" href="seller.html?id=${p.seller}#message">Message seller</a>
 <a class="btn ghost small" href="alterations.html">Alterations for this piece</a></p></div>
 </div></div>
 <section class="section" style="padding-bottom:0"><h2>You may also love</h2><div class="grid">${related.map(pieceCard).join("")}</div></section>
 </section></main>${footer()}`);
 const of=$("#offer-form");
 if(of)of.addEventListener("submit",e=>{e.preventDefault();
  const amt=parseFloat($("#offer-amt").value);
  if(isNaN(amt)||amt<5){toast("Enter an offer of at least $5.");return;}
  const ratio=amt/p.price;let status,reply;
  if(ratio>=0.85){status="Accepted";reply=`${s.owner} accepted your ${money(amt)} offer. The piece is held for you at that price for 20 minutes.`;}
  else if(ratio>=0.68){status="Countered";const counter=Math.round((amt+p.price)/2);reply=`${s.owner} countered at ${money(counter)}. Accept it in your dashboard and the piece is held at that price.`;var counterAmt=counter;}
  else{status="Declined";reply=`${s.owner} passed on ${money(amt)} — this one is priced close to its worth. Try a little higher.`;}
  const offer={id:"of"+Date.now(),pieceId:p.id,title:p.title,img:p.img,seller:p.seller,sellerName:s.name,amount:amt,counter:typeof counterAmt!=="undefined"?counterAmt:null,status,reply,date:new Date().toISOString(),email:me()?me().email:"guest"};
  S.offers.unshift(offer);
  if(status==="Accepted"){S.cart=S.cart.filter(c=>c.id!==p.id);S.cart.push({id:p.id,price:amt,expires:Date.now()+20*60*1000});}
  save();$("#offer-result").innerHTML=`<div class="notice" style="margin-top:14px"><b>${status}.</b> ${esc(reply)} ${status==="Accepted"?'<a href="checkout.html" style="text-decoration:underline"><b>Checkout now →</b></a>':""}</div>`;
  toast("Offer "+status.toLowerCase()+" — saved to your dashboard.");});
}
function pageSellers(){
 render(`${header("sellers")}<main class="wrap"><section class="section">
 <span class="eyebrow">Independent sellers</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Eight rails, eight obsessions</h1>
 <p class="muted" style="max-width:42rem">Every ReThread seller grades, measures and photographs their own finds. Follow a rail and new pieces from that seller surface first in your dashboard.</p>
 <div class="toolbar" style="grid-template-columns:2fr 1fr"><div class="field"><label>Search sellers</label><input id="s-q" placeholder="Denim, Portland, knitwear…"></div>
 <div class="field"><label>Sort</label><select id="s-sort"><option value="rating">Highest rated</option><option value="sales">Most sales</option><option value="name">Name A–Z</option></select></div></div>
 <div class="grid" id="s-grid"></div>
 <div class="stitch center" style="margin-top:36px"><h2>Have a rail of your own?</h2><p class="muted">Consign single pieces or open a seller rail. You keep 70% of every sale, we handle payments and shipping labels.</p>
 <a class="btn" href="sell.html">Start selling</a></div>
 </section></main>${footer()}`);
 function apply(){const q=$("#s-q").value.toLowerCase(),sort=$("#s-sort").value;
  let list=SELLERS.filter(s=>(s.name+s.owner+s.city+s.specialty).toLowerCase().includes(q));
  if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);else if(sort==="sales")list.sort((a,b)=>b.sales-a.sales);else list.sort((a,b)=>a.name.localeCompare(b.name));
  $("#s-grid").innerHTML=list.length?list.map(sellerCard).join(""):`<p class="muted">No sellers match that search yet.</p>`;}
 $("#s-q").addEventListener("input",apply);$("#s-sort").addEventListener("change",apply);apply();
}
function pageSeller(){
 const id=new URLSearchParams(location.search).get("id");const s=SELLERS.find(x=>x.id===id)||SELLERS[0];
 const pieces=allPieces().filter(p=>p.seller===s.id&&!isSold(p.id));
 const fol=S.following.includes(s.id);
 const reviews=[["Maren K.","Measurements were exact to the half inch. The jacket fits like it was cut for me.",5],
 ["Devon P.","Flaws were photographed so honestly the piece arrived looking better than expected.",5],
 ["Alba R.","Fast shipping, tissue-wrapped, with a handwritten note about the piece's history.",5]];
 render(`${header("sellers")}<main class="wrap"><section class="section">
 <div class="split wide"><div>
 <span class="eyebrow">Seller rail · since ${s.since}</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">${esc(s.name)}</h1>
 <p class="meta">${esc(s.owner)} · ${esc(s.city)} · responds ${esc(s.response)}</p>
 <p><span class="stars">${stars(s.rating)}</span> <b>${s.rating}</b> · ${s.sales.toLocaleString()} pieces rehomed · ${pieces.length} on the rail now</p>
 <p class="muted" style="max-width:38rem">${esc(s.bio)}</p>
 <p style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" data-act="follow" data-id="${s.id}">${fol?"✓ Following this rail":"Follow this rail"}</button>
 <a class="btn ghost" href="shop.html?seller=${s.id}">Filter the rail to ${esc(s.name)}</a></p>
 </div><img src="${s.img}" alt="${esc(s.name)} rail" style="width:100%;height:360px;object-fit:cover;border-radius:22px;box-shadow:var(--shadow)"></div>
 <h2 style="margin-top:40px">On ${esc(s.name)}'s rail now</h2>
 <div class="grid">${pieces.length?pieces.map(pieceCard).join(""):`<p class="muted">This rail is between drops — follow it to hear about new pieces first.</p>`}</div>
 <div class="split" style="margin-top:44px">
 <div class="panel" id="message"><h3>Message ${esc(s.owner.split(" ")[0])}</h3>
 <p class="muted small">Ask about fit, fabric, or a piece you missed. Replies land in your dashboard.</p>
 <form id="msg-form"><div class="field"><label>Your name</label><input id="msg-name" required value="${me()?esc(me().name):""}" placeholder="Your name"></div>
 <div class="field" style="margin-top:12px"><label>Message</label><textarea id="msg-text" rows="4" required placeholder="Hi — is the waist measurement taken flat or around?"></textarea></div>
 <p><button class="btn" type="submit">Send message</button></p><div id="msg-result"></div></form></div>
 <div><h3>Recent reviews</h3>${reviews.map(r=>`<div class="panel" style="margin-bottom:14px"><span class="stars">${stars(r[2])}</span><p style="margin:6px 0">“${r[1]}”</p><span class="meta">— ${r[0]}, verified buyer</span></div>`).join("")}</div>
 </div></section></main>${footer()}`);
 $("#msg-form").addEventListener("submit",e=>{e.preventDefault();
  const name=$("#msg-name").value.trim(),text=$("#msg-text").value.trim();
  if(name.length<2||text.length<5){toast("Please add your name and a short message.");return;}
  S.messages.unshift({id:"m"+Date.now(),seller:s.id,sellerName:s.name,from:name,text,reply:`Thanks for writing, ${name.split(" ")[0]} — ${s.owner.split(" ")[0]} here. Great question; I measure everything flat and double it, and I am happy to send extra photos before you decide.`,date:new Date().toISOString(),email:me()?me().email:"guest"});
  save();$("#msg-result").innerHTML=`<div class="notice"><b>Message sent.</b> ${esc(s.name)} typically responds ${esc(s.response)} — the reply will appear in your dashboard messages.</div>`;
  e.target.reset();toast("Message sent to "+s.name);});
}
function estimatePayout(cat,tier,grade,age){
 const base={"Denim & Workwear":78,"Dresses":96,"Outerwear":150,"Knitwear":64,"Tees & Sweatshirts":42,"Skirts & Trousers":62,"Accessories":88}[cat]||70;
 const tm={"Everyday label":0.8,"Beloved heritage label":1.25,"Designer / couture":1.9,"Handmade / one-off":1.1}[tier]||1;
 const gm={"A+":1.25,"A":1,"B":0.72,"C":0.45}[grade]||1;
 const am=age>=50?1.35:age>=40?1.2:age>=30?1.05:age>=20?0.9:0.7;
 const mid=Math.round(base*tm*gm*am);
 return{low:Math.round(mid*0.82),high:Math.round(mid*1.18),payout:Math.round(mid*0.7)};
}
function pageSell(){
 render(`${header("sell")}<main class="wrap"><section class="section">
 <span class="eyebrow">Consignment</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Your closet is someone's grail</h1>
 <p class="muted" style="max-width:44rem">Consign a piece and keep <b>70% of the sale price</b>. We photograph, measure, grade and ship. Or list it yourself below and it appears on the rail instantly, under your name.</p>
 <div class="split">
 <div class="panel"><h2>Payout estimator</h2>
 <div class="field"><label>Category</label><select id="e-cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div class="field" style="margin-top:12px"><label>Label tier</label><select id="e-tier"><option>Everyday label</option><option>Beloved heritage label</option><option>Designer / couture</option><option>Handmade / one-off</option></select></div>
 <div class="field" style="margin-top:12px"><label>Condition grade</label><select id="e-grade"><option>A+</option><option selected>A</option><option>B</option><option>C</option></select></div>
 <div class="field" style="margin-top:12px"><label>Age of piece (years)</label><input id="e-age" type="number" min="5" max="90" value="40"></div>
 <div class="notice" id="e-result" style="margin-top:18px"></div>
 <p class="small muted">Estimates use the last 12 months of ReThread sale prices for similar pieces. Final pricing is agreed with you before listing.</p></div>
 <div class="panel"><h2>List a piece on the rail</h2>
 <form id="list-form">
 <div class="field"><label>Title</label><input id="l-title" required placeholder="1970s suede fringe jacket"></div>
 <div class="grid2" style="gap:12px;margin-top:12px">
 <div class="field"><label>Category</label><select id="l-cat">${CATS.map(c=>`<option>${c}</option>`).join("")}</select></div>
 <div class="field"><label>Era</label><select id="l-era">${ERAS.map(e=>`<option>${e}</option>`).join("")}</select></div>
 <div class="field"><label>Grade</label><select id="l-grade"><option>A+</option><option selected>A</option><option>B</option><option>C</option></select></div>
 <div class="field"><label>Label size</label><input id="l-size" required placeholder="M, 12, 32×32…"></div>
 <div class="field"><label>Colour</label><input id="l-colour" required placeholder="Rust brown"></div>
 <div class="field"><label>Fabric</label><input id="l-fabric" required placeholder="Suede leather"></div>
 <div class="field"><label>Asking price ($)</label><input id="l-price" type="number" min="5" step="1" required placeholder="95"></div>
 <div class="field"><label>Photo style</label><select id="l-img">
 <option value="images/374677.jpg">Vintage rail</option><option value="images/36647222.jpg">Denim jacket</option>
 <option value="images/8725199.jpg">Swing dress</option><option value="images/16115835.jpg">Camel coat</option>
 <option value="images/6995898.jpg">Knitwear</option><option value="images/4830926.jpg">Leather bag</option>
 <option value="images/4690507.jpg">Pleated skirt</option><option value="images/1730772.jpg">Graphic tee</option></select></div>
 </div>
 <div class="field" style="margin-top:12px"><label>Its story & honest flaws</label><textarea id="l-story" rows="3" required placeholder="Where it lived, what it saw, and every flaw a buyer should know…"></textarea></div>
 <p><button class="btn" type="submit">Publish to the rail</button></p><div id="list-result"></div></form></div>
 </div>
 <div class="grid3" style="margin-top:36px">
 ${[["70% to you","Consignors keep 70% of the sale price, paid out every Friday by bank transfer or ThreadPoints credit at 75%."],
 ["We do the fiddly bits","Photography, flat measurements, grading, listings, shipping labels and buyer messages — handled."],
 ["Unsold after 90 days?","Choose a price drop, a return shipment at our cost, or donation to our community wardrobe partner."]].map(x=>`<div class="card seller-card"><h3>${x[0]}</h3><p class="muted" style="margin:0">${x[1]}</p></div>`).join("")}
 </div></section></main>${footer()}`);
 function est(){const r=estimatePayout($("#e-cat").value,$("#e-tier").value,$("#e-grade").value,parseInt($("#e-age").value)||40);
  $("#e-result").innerHTML=`<b>Likely sale price: ${money(r.low)} – ${money(r.high)}</b><br>Your 70% payout at the midpoint: <b>${money(r.payout)}</b>`;}
 ["e-cat","e-tier","e-grade","e-age"].forEach(id=>{$("#"+id).addEventListener("input",est);$("#"+id).addEventListener("change",est);});est();
 $("#list-form").addEventListener("submit",e=>{e.preventDefault();
  const title=$("#l-title").value.trim(),price=parseFloat($("#l-price").value);
  if(title.length<5||isNaN(price)||price<5){toast("Give your piece a clear title and a price of at least $5.");return;}
  const era=$("#l-era").value,year=parseInt(era)+Math.floor(Math.random()*9);
  const p={id:"u"+Date.now(),title,cat:$("#l-cat").value,era,year,grade:$("#l-grade").value,size:$("#l-size").value.trim(),
   fit:"See measurements — ask the seller",price,was:Math.round(price*1.8),colour:$("#l-colour").value.trim(),fabric:$("#l-fabric").value.trim(),
   seller:"you",img:$("#l-img").value,flaws:"As described by the seller in the story below; ask for extra photos any time.",
   story:$("#l-story").value.trim(),clues:"Dated by the seller from label, construction and fabric.",meas:"Flat measurements available from the seller on request."};
  S.listings.unshift(p);
  S.consignments.unshift({id:p.id,title,price,estPayout:Math.round(price*0.7),status:"Live on the rail",date:new Date().toISOString(),email:me()?me().email:"guest"});
  save();
  $("#list-result").innerHTML=`<div class="notice"><b>Your piece is live.</b> “${esc(title)}” is now on the rail at ${money(price)}. <a href="product.html?id=${p.id}" style="text-decoration:underline"><b>View listing →</b></a> · <a href="shop.html" style="text-decoration:underline">See it in the shop</a></div>`;
  toast("Listing published to the rail.");e.target.reset();});
}
function pageDrops(){
 const drop=nextDrop();
 const preview=[["1970s patchwork prairie dress","images/18488531.jpg","Golden Hour Goods"],["1980s railroad chore coat","images/6770037.jpg","Moth & Maple"],
 ["1960s scarlet swing dress","images/8725199.jpg","The Sunday Rail"],["1990s single-stitch tour tee","images/32597626.jpg","Static Bloom"],
 ["1970s chestnut top-handle bag","images/6650009.jpg","The Brass Key"],["1980s camel wrap coat","images/16115835.jpg","Copperline Vintage"]];
 render(`${header("drops")}<main class="wrap"><section class="section">
 <span class="eyebrow">Every Friday · 7pm</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">The Friday Drop</h1>
 <p class="muted" style="max-width:44rem">All eight sellers hold their best finds for Friday. Forty fresh pieces hit the rail at once, and the grails rarely survive the hour. Next drop: <b>${drop.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})} at 7:00pm</b>.</p>
 <div class="dropclock" data-dropclock></div>
 <div class="split" style="margin-top:36px">
 <div class="panel"><h3>Get the drop alert</h3><p class="muted small">One email at 6:45pm on Friday, with the preview list. No other noise, ever.</p>
 <form id="notify-form" style="display:flex;gap:10px"><input type="email" id="notify-email" required placeholder="you@example.com" value="${me()?esc(me().email):""}"><button class="btn olive" type="submit">Notify me</button></form>
 <div id="notify-result"></div>
 <p class="small muted" style="margin-top:14px">${S.notify.length} collector${S.notify.length===1?"":"s"} already on the list from this browser.</p></div>
 <div class="stitch"><h3>How to win the drop</h3>
 <p><b>1.</b> Preview below and note your targets.<br><b>2.</b> Sign in before 7pm so checkout is one tap.<br><b>3.</b> Adding to bag holds a piece for 20 minutes — grab first, deliberate second.<br><b>4.</b> Missed it? Follow the seller; similar pieces surface in their next drop.</p>
 ${me()?`<p><a class="btn ghost small" href="dashboard.html">Your dashboard is ready</a></p>`:`<p><a class="btn small" href="signup.html">Create your account before Friday</a></p>`}</div>
 </div>
 <h2 style="margin-top:44px">Sneak preview — this Friday</h2>
 <div class="grid3">${preview.map(p=>`<article class="card piece"><div class="ph"><img src="${p[1]}" alt="${esc(p[0])}" loading="lazy"><span class="heldchip">Drops Friday 7pm</span></div>
 <div class="body"><h3>${esc(p[0])}</h3><span class="meta">from ${esc(p[2])} · price revealed at the drop</span></div></article>`).join("")}</div>
 <h2 style="margin-top:44px">Last Friday, rehomed</h2>${justSold()}
 </section></main>${footer()}`);
 tickDrop();
 $("#notify-form").addEventListener("submit",e=>{e.preventDefault();
  const email=$("#notify-email").value.trim();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Enter a valid email for the drop alert.");return;}
  if(!S.notify.includes(email))S.notify.push(email);save();
  $("#notify-result").innerHTML=`<div class="notice" style="margin-top:14px"><b>You are on the list.</b> The preview lands in ${esc(email)} at 6:45pm on Friday.</div>`;
  toast("Drop alert set for Friday 6:45pm.");});
}
function pageAlterations(){
 render(`${header("alterations")}<main class="wrap"><section class="section">
 <span class="eyebrow">In-house tailors</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Alterations & repairs</h1>
 <p class="muted" style="max-width:44rem">Vintage sizing is its own language — our tailors speak it. Book a service, post or drop off your garment, and collect it fitting like it was made for you. Works for ReThread pieces and your own wardrobe alike.</p>
 <div class="split wide">
 <div class="panel"><h2>Price menu</h2><table><tr><th>Service</th><th>Price</th><th>Ready in</th></tr>
 ${ALTERATIONS.map(a=>`<tr><td><b>${a.name}</b><br><span class="meta">${a.note}</span></td><td>${money(a.price)}</td><td>${a.days} days</td></tr>`).join("")}</table>
 <img src="images/6461155.jpg" alt="Measuring fabric at the alterations studio" style="border-radius:16px;height:280px;width:100%;object-fit:cover;margin-top:18px"></div>
 <div class="panel"><h2>Book a fitting</h2>
 <form id="alt-form">
 <div class="field"><label>Service</label><select id="a-service">${ALTERATIONS.map((a,i)=>`<option value="${i}">${a.name} — ${money(a.price)}</option>`).join("")}</select></div>
 <div class="field" style="margin-top:12px"><label>Garment</label><input id="a-garment" required placeholder="1980s camel coat, or ReThread order #…"></div>
 <div class="field" style="margin-top:12px"><label>Drop-off / post date</label><input id="a-date" type="date" required></div>
 <div class="field" style="margin-top:12px"><label>Notes for the tailor</label><textarea id="a-notes" rows="3" placeholder="Take waist in 1 inch, keep original hem…"></textarea></div>
 <div class="notice" id="a-estimate" style="margin-top:14px"></div>
 <p><button class="btn" type="submit">Book alterations</button></p><div id="a-result"></div></form></div>
 </div>
 <div class="grid3" style="margin-top:36px">
 ${[["Era-matched materials","Buttons, zips and yarn from our archive of unsalvageable garments — repairs that belong to the piece."],
 ["Fit guarantee","If the fit is not right at collection, adjustments are free within 30 days."],
 ["Post-in service","Mail your garment with the booking reference; we return it tracked and insured."]].map(x=>`<div class="card seller-card"><h3>${x[0]}</h3><p class="muted" style="margin:0">${x[1]}</p></div>`).join("")}
 </div></section></main>${footer()}`);
 const dateEl=$("#a-date");dateEl.min=new Date().toISOString().slice(0,10);dateEl.value=dateEl.min;
 function est(){const a=ALTERATIONS[parseInt($("#a-service").value)||0];
  const start=dateEl.value?new Date(dateEl.value+"T12:00:00"):new Date();
  const ready=new Date(start.getTime()+a.days*864e5);
  $("#a-estimate").innerHTML=`<b>${money(a.price)}</b> · ready by <b>${ready.toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</b> (${a.days} days from drop-off)`;
  return ready;}
 $("#a-service").addEventListener("change",est);dateEl.addEventListener("change",est);est();
 $("#alt-form").addEventListener("submit",e=>{e.preventDefault();
  const a=ALTERATIONS[parseInt($("#a-service").value)||0],garment=$("#a-garment").value.trim();
  if(garment.length<3){toast("Tell us which garment you are bringing.");return;}
  const ready=est();const ref="ALT-"+Math.random().toString(36).slice(2,8).toUpperCase();
  S.alterations.unshift({id:ref,service:a.name,garment,price:a.price,dropOff:dateEl.value,ready:ready.toISOString().slice(0,10),notes:$("#a-notes").value.trim(),status:"Booked",email:me()?me().email:"guest"});
  save();
  $("#a-result").innerHTML=`<div class="notice"><b>Booked — reference ${ref}.</b> Bring or post your ${esc(garment)} on ${dateEl.value}; it will be ready by ${ready.toLocaleDateString(undefined,{month:"long",day:"numeric"})}. Track it in your dashboard.</div>`;
  toast("Alterations booked: "+ref);});
}
function bagTotals(promoCode,shipMethod){
 pruneHolds();
 const items=S.cart.map(c=>({...piece(c.id),bagPrice:c.price??piece(c.id).price,expires:c.expires})).filter(i=>i.id);
 const subtotal=items.reduce((a,i)=>a+i.bagPrice,0);
 let discount=0,promoNote="";
 if(promoCode&&PROMOS[promoCode]){const pr=PROMOS[promoCode];
  if(pr.min&&subtotal<pr.min)promoNote=`${promoCode} needs an order over ${money(pr.min)}.`;
  else{discount=pr.pct?Math.round(subtotal*pr.pct)/100:pr.amt;promoNote=`${promoCode} applied — ${pr.label}.`;}}
 else if(promoCode)promoNote="That code is not on our rail. Try RETHREAD10.";
 const credit=me()?(S.credit[me().email]||0):0;
 const creditUsed=Math.min(credit,Math.max(0,subtotal-discount));
 const shipping=items.length===0?0:shipMethod==="express"?14:(subtotal-discount>=75?0:6.95);
 const total=Math.max(0,subtotal-discount-creditUsed)+shipping;
 return{items,subtotal,discount,creditUsed,shipping,total,promoNote};
}
function pageCheckout(){
 let promo="",ship="standard";
 render(`${header("")}<main class="wrap"><section class="section">
 <span class="eyebrow">Checkout</span><h1 style="font-size:clamp(2rem,5vw,3.2rem)">Almost rehomed</h1>
 <div id="checkout-root"></div></section></main>${footer()}`);
 function draw(){
  const t=bagTotals(promo,ship);
  if(!t.items.length){$("#checkout-root").innerHTML=`<div class="stitch center"><h2>Your bag is empty</h2>
   <p class="muted">Holds last 20 minutes, so an empty bag may mean a hold expired. The rail, however, is full.</p>
   <a class="btn" href="shop.html">Browse the rail</a></div>`;return;}
  $("#checkout-root").innerHTML=`<div class="split wide">
  <div>
  <div class="panel"><h3>Your held pieces</h3>
  ${t.items.map(i=>`<div class="bagitem"><img src="${i.img}" alt="${esc(i.title)}">
   <div><b><a href="product.html?id=${i.id}">${esc(i.title)}</a></b><br><span class="meta">${i.era} · Grade ${i.grade} · ${esc(seller(i.seller).name)}</span><br>
   <span class="small">Held for <span class="count" data-hold="${i.id}">${fmtCountdown(i.expires-Date.now())}</span> more</span></div>
   <div style="text-align:right"><b>${money(i.bagPrice)}</b>${i.bagPrice!==i.price?`<br><span class="was">${money(i.price)}</span><br><span class="save">offer price</span>`:""}
   <br><button class="btn ghost small" data-act="remove" data-id="${i.id}">Release</button></div></div>`).join("")}
  <form id="promo-form" style="display:flex;gap:10px;margin-top:16px"><input id="promo-code" placeholder="Promo code — try RETHREAD10 or FIRSTTHREAD" value="${esc(promo)}">
  <button class="btn ghost" type="submit">Apply</button></form>
  ${t.promoNote?`<p class="small" style="color:var(--olive)"><b>${esc(t.promoNote)}</b></p>`:""}
  <div class="field" style="margin-top:10px"><label>Shipping</label><select id="ship-method">
  <option value="standard" ${ship==="standard"?"selected":""}>Standard (3–5 days) — free over $75, otherwise $6.95</option>
  <option value="express" ${ship==="express"?"selected":""}>Express (1–2 days) — $14</option></select></div>
  <table style="margin-top:14px">
  <tr><td>Subtotal</td><td style="text-align:right">${money(t.subtotal)}</td></tr>
  ${t.discount?`<tr><td>Promo discount</td><td style="text-align:right">−${money(t.discount)}</td></tr>`:""}
  ${t.creditUsed?`<tr><td>ThreadPoints credit</td><td style="text-align:right">−${money(t.creditUsed)}</td></tr>`:""}
  <tr><td>Shipping</td><td style="text-align:right">${t.shipping===0?"Free":money(t.shipping)}</td></tr>
  <tr><td><b>Total</b></td><td style="text-align:right"><b>${money(t.total)}</b></td></tr>
  <tr><td class="meta">ThreadPoints you will earn</td><td style="text-align:right">${Math.floor(t.total)} pts</td></tr></table></div>
  </div>
  <div class="panel"><h3>Delivery & payment</h3>
  ${me()?`<p class="small muted">Ordering as <b>${esc(me().name)}</b> (${esc(me().email)}) · ${points()} ThreadPoints banked</p>`
       :`<p class="small muted">Checking out as a guest. <a href="login.html" style="text-decoration:underline">Sign in</a> to earn ThreadPoints and track orders.</p>`}
  <form id="order-form">
  <div class="field"><label>Full name</label><input id="o-name" required value="${me()?esc(me().name):""}" placeholder="Your name"></div>
  <div class="field" style="margin-top:12px"><label>Email</label><input id="o-email" type="email" required value="${me()?esc(me().email):""}" placeholder="you@example.com"></div>
  <div class="field" style="margin-top:12px"><label>Street address</label><input id="o-addr" required placeholder="14 Alder Street, Apt 3"></div>
  <div class="grid2" style="gap:12px;margin-top:12px">
  <div class="field"><label>City</label><input id="o-city" required placeholder="Portland"></div>
  <div class="field"><label>Postcode</label><input id="o-zip" required placeholder="97205"></div></div>
  <div class="field" style="margin-top:12px"><label>Card number</label><input id="o-card" required inputmode="numeric" placeholder="4242 4242 4242 4242" maxlength="19"></div>
  <div class="grid2" style="gap:12px;margin-top:12px">
  <div class="field"><label>Expiry (MM/YY)</label><input id="o-exp" required placeholder="08/28" maxlength="5"></div>
  <div class="field"><label>CVC</label><input id="o-cvc" required inputmode="numeric" placeholder="123" maxlength="4"></div></div>
  <p class="small muted">Card details are validated in your browser and never stored by ReThread.</p>
  <button class="btn" type="submit" style="width:100%">Place order · ${money(t.total)}</button>
  <div id="order-result"></div></form></div>
  </div>`;
  $("#promo-form").addEventListener("submit",e=>{e.preventDefault();promo=$("#promo-code").value.trim().toUpperCase();draw();});
  $("#ship-method").addEventListener("change",e=>{ship=e.target.value;draw();});
  $("#order-form").addEventListener("submit",e=>{e.preventDefault();
   const name=$("#o-name").value.trim(),email=$("#o-email").value.trim(),addr=$("#o-addr").value.trim(),
   city=$("#o-city").value.trim(),zip=$("#o-zip").value.trim(),
   card=$("#o-card").value.replace(/\D/g,""),exp=$("#o-exp").value.trim(),cvc=$("#o-cvc").value.trim();
   if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||addr.length<5||!city||zip.length<3){toast("Please complete your delivery details.");return;}
   if(card.length<15||card.length>16){toast("Enter a valid 15–16 digit card number.");return;}
   if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)){toast("Expiry should look like MM/YY.");return;}
   if(!/^\d{3,4}$/.test(cvc)){toast("Enter the 3–4 digit CVC.");return;}
   const tt=bagTotals(promo,ship);
   if(!tt.items.length){toast("Your hold expired — the pieces are back on the rail.");draw();return;}
   const orderId="RT-"+Math.random().toString(36).slice(2,8).toUpperCase();
   const order={id:orderId,date:new Date().toISOString(),name,email,address:`${addr}, ${city} ${zip}`,
    items:tt.items.map(i=>({id:i.id,title:i.title,img:i.img,price:i.bagPrice,sellerName:seller(i.seller).name})),
    subtotal:tt.subtotal,discount:tt.discount,creditUsed:tt.creditUsed,shipping:tt.shipping,total:tt.total,
    shipMethod:ship,status:"Preparing — sellers are wrapping your pieces",pointsEarned:Math.floor(tt.total)};
   tt.items.forEach(i=>{if(!S.sold.includes(i.id))S.sold.push(i.id);});
   S.cart=[];S.orders.unshift(order);
   if(me()){S.points[me().email]=(S.points[me().email]||0)+order.pointsEarned;
    if(tt.creditUsed)S.credit[me().email]=Math.max(0,(S.credit[me().email]||0)-tt.creditUsed);}
   save();
   $("#checkout-root").innerHTML=`<div class="stitch center"><span class="eyebrow">Order ${orderId} confirmed</span>
   <h2>Rehomed, officially.</h2>
   <p class="muted" style="max-width:34rem;margin:0 auto">${tt.items.length} piece${tt.items.length>1?"s":""} ${tt.items.length>1?"have":"has"} left the rail and ${tt.items.length>1?"are":"is"} being wrapped in tissue by ${tt.items.length>1?"their sellers":"its seller"}. A confirmation is on its way to ${esc(email)}. ${me()?`You earned <b>${order.pointsEarned} ThreadPoints</b>.`:""}</p>
   <div class="grid" style="margin:24px 0;text-align:left">${order.items.map(i=>`<article class="card piece"><div class="ph"><img src="${i.img}" alt="${esc(i.title)}"><div class="soldstamp"><span>SOLD</span></div></div>
   <div class="body"><h3>${esc(i.title)}</h3><span class="meta">from ${esc(i.sellerName)}</span><div class="price-row"><span class="price">${money(i.price)}</span></div></div></article>`).join("")}</div>
   <p><a class="btn" href="shop.html">Back to the rail</a> <a class="btn ghost" href="dashboard.html">View your orders</a> <a class="btn ghost" href="alterations.html">Book alterations</a></p></div>`;
   toast("Order "+orderId+" confirmed — pieces marked sold.");});
 }
 draw();
}
function authShell(title,sub,inner){
 render(`${header("")}<main class="wrap"><section class="section"><div class="authbox">
 <div class="panel"><span class="eyebrow">ReThread Vintage</span><h1 style="font-size:2.2rem">${title}</h1>
 <p class="muted">${sub}</p>${inner}</div></div></section></main>${footer()}`);
}
function pageLogin(){
 if(me()){location.href="dashboard.html";return;}
 authShell("Welcome back","Sign in to your rail — wishlist, offers, orders and ThreadPoints are waiting.",`
 <form id="login-form"><div class="field"><label>Email</label><input id="li-email" type="email" required placeholder="you@example.com"></div>
 <div class="field" style="margin-top:12px"><label>Password</label><input id="li-pass" type="password" required placeholder="Your password"></div>
 <p><button class="btn" type="submit" style="width:100%">Sign in</button></p><div id="li-result"></div></form>
 <p class="small center"><a href="forgot.html" style="text-decoration:underline">Forgot your password?</a> · New here? <a href="signup.html" style="text-decoration:underline">Create an account</a></p>`);
 $("#login-form").addEventListener("submit",e=>{e.preventDefault();
  const email=$("#li-email").value.trim().toLowerCase(),pass=$("#li-pass").value;
  const u=S.users.find(x=>x.email===email);
  if(!u||u.hash!==hashPw(pass,u.salt)){$("#li-result").innerHTML=`<div class="notice">That email and password do not match our rail. Check both, or <a href="forgot.html" style="text-decoration:underline">reset your password</a>.</div>`;return;}
  S.session=email;save();toast("Welcome back, "+u.name.split(" ")[0]+".");location.href="dashboard.html";});
}
function pageSignup(){
 if(me()){location.href="dashboard.html";return;}
 authShell("Join the rail","One account for wishlist holds, offers, drop alerts and ThreadPoints. 15% off your first order with FIRSTTHREAD.",`
 <form id="signup-form"><div class="field"><label>Your name</label><input id="su-name" required placeholder="Your name"></div>
 <div class="field" style="margin-top:12px"><label>Email</label><input id="su-email" type="email" required placeholder="you@example.com"></div>
 <div class="field" style="margin-top:12px"><label>Password (8+ characters)</label><input id="su-pass" type="password" required minlength="8" placeholder="Choose a password"></div>
 <div class="field" style="margin-top:12px"><label>Favourite era</label><select id="su-era">${ERAS.map(e=>`<option>${e}</option>`).join("")}</select></div>
 <p><button class="btn" type="submit" style="width:100%">Create my account</button></p><div id="su-result"></div></form>
 <p class="small center">Already have an account? <a href="login.html" style="text-decoration:underline">Sign in</a></p>`);
 $("#signup-form").addEventListener("submit",e=>{e.preventDefault();
  const name=$("#su-name").value.trim(),email=$("#su-email").value.trim().toLowerCase(),pass=$("#su-pass").value;
  if(name.length<2){toast("Please add your name.");return;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Enter a valid email.");return;}
  if(pass.length<8){toast("Password needs at least 8 characters.");return;}
  if(S.users.some(u=>u.email===email)){$("#su-result").innerHTML=`<div class="notice">That email already has a rail. <a href="login.html" style="text-decoration:underline">Sign in instead</a>.</div>`;return;}
  const salt=Math.random().toString(36).slice(2,12);
  S.users.push({name,email,salt,hash:hashPw(pass,salt),era:$("#su-era").value,size:"",notify:true,joined:new Date().toISOString()});
  S.session=email;S.points[email]=(S.points[email]||0)+100;save();
  toast("Welcome to ReThread — 100 ThreadPoints added.");location.href="dashboard.html";});
}
function pageForgot(){
 authShell("Reset your password","Tell us your account email and we will issue a reset code for this browser.",`
 <form id="forgot-form"><div class="field"><label>Account email</label><input id="fg-email" type="email" required placeholder="you@example.com"></div>
 <p><button class="btn" type="submit" style="width:100%">Send reset code</button></p><div id="fg-result"></div></form>
 <form id="reset-form" style="display:none;margin-top:18px">
 <div class="field"><label>Reset code</label><input id="rs-code" required placeholder="6-digit code"></div>
 <div class="field" style="margin-top:12px"><label>New password (8+ characters)</label><input id="rs-pass" type="password" required minlength="8" placeholder="New password"></div>
 <p><button class="btn olive" type="submit" style="width:100%">Set new password</button></p><div id="rs-result"></div></form>
 <p class="small center">Remembered it? <a href="login.html" style="text-decoration:underline">Sign in</a></p>`);
 $("#forgot-form").addEventListener("submit",e=>{e.preventDefault();
  const email=$("#fg-email").value.trim().toLowerCase();
  if(!S.users.some(u=>u.email===email)){$("#fg-result").innerHTML=`<div class="notice">No account uses that email yet. <a href="signup.html" style="text-decoration:underline">Create one</a> — it takes a minute.</div>`;return;}
  const code=String(Math.floor(100000+Math.random()*900000));
  S.reset={email,code,expires:Date.now()+15*60*1000};save();
  $("#fg-result").innerHTML=`<div class="notice">Your reset code is <b style="font-size:1.2rem;letter-spacing:.2em">${code}</b> — valid for 15 minutes. Enter it below with a new password.</div>`;
  $("#reset-form").style.display="block";});
 $("#reset-form").addEventListener("submit",e=>{e.preventDefault();
  const code=$("#rs-code").value.trim(),pass=$("#rs-pass").value;
  if(!S.reset||S.reset.expires<Date.now()){$("#rs-result").innerHTML=`<div class="notice">That code has expired — request a fresh one above.</div>`;return;}
  if(code!==S.reset.code){$("#rs-result").innerHTML=`<div class="notice">That code does not match. Check the digits and try again.</div>`;return;}
  if(pass.length<8){toast("Password needs at least 8 characters.");return;}
  const u=S.users.find(x=>x.email===S.reset.email);
  u.salt=Math.random().toString(36).slice(2,12);u.hash=hashPw(pass,u.salt);
  S.reset=null;S.session=u.email;save();
  toast("Password updated — you are signed in.");location.href="dashboard.html";});
}
function pageDashboard(){
 const u=me();
 if(!u){render(`${header("")}<main class="wrap"><section class="section"><div class="stitch center">
 <h1 style="font-size:2.4rem">Your rail awaits</h1><p class="muted">Sign in to see orders, wishlist, offers, messages and ThreadPoints.</p>
 <p><a class="btn" href="login.html">Sign in</a> <a class="btn ghost" href="signup.html">Create an account</a></p></div></section></main>${footer()}`);return;}
 const q=new URLSearchParams(location.search);let tab=q.get("tab")||"orders";
 const tabs=[["orders","Orders"],["wishlist","Wishlist"],["offers","Offers"],["messages","Messages"],["following","Following"],["listings","My listings"],["alterations","Alterations"],["points","ThreadPoints"],["profile","Profile"]];
 render(`${header("")}<main class="wrap"><section class="section">
 <span class="eyebrow">Your dashboard</span><h1 style="font-size:clamp(2rem,5vw,3.2rem)">${esc(u.name)}'s rail</h1>
 <p class="muted">${esc(u.email)} · favourite era ${esc(u.era||"—")} · <b>${points()} ThreadPoints</b> · ${money(S.credit[u.email]||0)} credit
 · <button class="btn ghost small" data-act="logout">Sign out</button></p>
 <div class="tabs">${tabs.map(t=>`<button class="tab ${tab===t[0]?"on":""}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
 <div id="dash-root"></div></section></main>${footer()}`);
 function empty(msg,href,label){return `<div class="stitch center"><p class="muted">${msg}</p><a class="btn" href="${href}">${label}</a></div>`;}
 function draw(){
  $$(".tab").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));
  const root=$("#dash-root");
  if(tab==="orders"){
   root.innerHTML=S.orders.length?S.orders.map(o=>`<div class="panel" style="margin-bottom:16px">
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><b>Order ${o.id}</b>
    <span class="meta">${new Date(o.date).toLocaleDateString(undefined,{month:"long",day:"numeric",year:"numeric"})} · ${esc(o.status)}</span></div>
    ${o.items.map(i=>`<div class="bagitem"><img src="${i.img}" alt="${esc(i.title)}"><div><b>${esc(i.title)}</b><br><span class="meta">from ${esc(i.sellerName)} · rehomed to you</span></div><b>${money(i.price)}</b></div>`).join("")}
    <p class="small muted">Delivery to ${esc(o.address)} · ${o.shipMethod} shipping · total <b>${money(o.total)}</b> · earned ${o.pointsEarned} ThreadPoints</p></div>`).join("")
   :empty("No orders yet — your first rehomed piece will live here.","shop.html","Browse the rail");
  }else if(tab==="wishlist"){
   const list=S.wishlist.map(piece).filter(Boolean);
   root.innerHTML=list.length?`<div class="grid">${list.map(pieceCard).join("")}</div>`
   :empty("Your wishlist is empty. Tap the heart on any piece to keep it here.","shop.html","Find pieces to love");
  }else if(tab==="offers"){
   root.innerHTML=S.offers.length?S.offers.map(o=>`<div class="panel" style="margin-bottom:14px;display:flex;gap:16px;flex-wrap:wrap">
    <img src="${o.img}" alt="${esc(o.title)}" style="width:84px;height:100px;object-fit:cover;border-radius:12px">
    <div style="flex:1;min-width:220px"><b><a href="product.html?id=${o.pieceId}">${esc(o.title)}</a></b><br>
    <span class="meta">${esc(o.sellerName)} · your offer ${money(o.amount)}${o.counter?" · counter "+money(o.counter):""} · <b>${o.status}</b></span>
    <p class="muted small">${esc(o.reply)}</p>
    ${o.status==="Countered"&&!isSold(o.pieceId)?`<button class="btn olive small" data-act="accept-counter" data-id="${o.id}">Accept ${money(o.counter)} & hold piece</button>`:""}
    ${o.status==="Accepted"&&holdOf(o.pieceId)?`<a class="btn olive small" href="checkout.html">Checkout at your offer price</a>`:""}
    </div></div>`).join("")
   :empty("No offers yet. Every piece on the rail welcomes a fair offer.","shop.html","Make your first offer");
  }else if(tab==="messages"){
   root.innerHTML=S.messages.length?S.messages.map(m=>`<div class="panel" style="margin-bottom:14px">
    <b>${esc(m.sellerName)}</b> <span class="meta">· ${new Date(m.date).toLocaleDateString()}</span>
    <p style="margin:8px 0"><b>You:</b> ${esc(m.text)}</p>
    <div class="notice"><b>${esc(m.sellerName)}:</b> ${esc(m.reply)}</div></div>`).join("")
   :empty("No messages yet. Sellers love questions about fit and fabric.","sellers.html","Meet the sellers");
  }else if(tab==="following"){
   const list=SELLERS.filter(s=>S.following.includes(s.id));
   root.innerHTML=list.length?`<div class="grid">${list.map(sellerCard).join("")}</div>
    <h2 style="margin-top:30px">Fresh from your sellers</h2>
    <div class="grid">${allPieces().filter(p=>S.following.includes(p.seller)&&!isSold(p.id)).slice(0,8).map(pieceCard).join("")}</div>`
   :empty("You are not following any sellers yet — follow a rail and its new pieces surface here first.","sellers.html","Find your sellers");
  }else if(tab==="listings"){
   const mine=S.listings;
   root.innerHTML=(mine.length?`<div class="grid">${mine.map(pieceCard).join("")}</div>
    ${mine.map(p=>`<p class="small"><b>${esc(p.title)}</b> — ${isSold(p.id)?"sold, payout "+money(p.price*0.7)+" on its way":"live on the rail at "+money(p.price)+", your payout on sale "+money(p.price*0.7)}
    ${!isSold(p.id)?`<button class="btn ghost small" data-act="delist" data-id="${p.id}">Remove listing</button>`:""}</p>`).join("")}`
   :empty("Nothing listed yet. Your closet could be someone's grail.","sell.html","List a piece"))
   +`<p style="margin-top:18px"><a class="btn" href="sell.html">List another piece</a></p>`;
  }else if(tab==="alterations"){
   root.innerHTML=S.alterations.length?`<div class="panel"><table><tr><th>Reference</th><th>Service</th><th>Garment</th><th>Ready</th><th>Price</th><th>Status</th></tr>
    ${S.alterations.map(a=>`<tr><td>${a.id}</td><td>${esc(a.service)}</td><td>${esc(a.garment)}</td><td>${a.ready}</td><td>${money(a.price)}</td><td>${esc(a.status)}</td></tr>`).join("")}</table></div>`
   :empty("No alterations booked. Our tailors speak vintage sizing fluently.","alterations.html","Book alterations");
  }else if(tab==="points"){
   const pts=points(),pct=Math.min(100,pts/500*100);
   root.innerHTML=`<div class="panel"><h3>ThreadPoints</h3>
    <p style="font-family:Georgia,serif;font-size:2.4rem;margin:6px 0">${pts} <span class="small muted">points</span></p>
    <div class="progress"><i style="width:${pct}%"></i></div>
    <p class="muted small">${pts>=500?"You can redeem 500 points for $10 checkout credit.":(500-pts)+" points to your next $10 credit."} Earn 1 point per $1 spent; welcome bonus 100 points on signup.</p>
    <p>Checkout credit balance: <b>${money(S.credit[u.email]||0)}</b></p>
    <button class="btn olive" data-act="redeem" ${pts<500?"disabled":""}>Redeem 500 points for $10 credit</button>
    <p class="small muted" style="margin-top:14px">Promo codes to remember: <b>RETHREAD10</b> (10% off) · <b>FIRSTTHREAD</b> (15% off first order) · <b>RAILFRIEND</b> ($12 off over $80)</p></div>`;
  }else if(tab==="profile"){
   root.innerHTML=`<div class="panel" style="max-width:560px"><h3>Profile & settings</h3>
    <form id="profile-form"><div class="field"><label>Name</label><input id="pf-name" value="${esc(u.name)}" required></div>
    <div class="field" style="margin-top:12px"><label>Usual size</label><input id="pf-size" value="${esc(u.size||"")}" placeholder="M / UK 10 / 32 waist"></div>
    <div class="field" style="margin-top:12px"><label>Favourite era</label><select id="pf-era">${ERAS.map(e=>`<option ${u.era===e?"selected":""}>${e}</option>`).join("")}</select></div>
    <label style="display:flex;gap:10px;margin-top:16px;align-items:center"><input type="checkbox" id="pf-notify" ${u.notify?"checked":""} style="width:auto"> Friday Drop alerts and seller replies by email</label>
    <p><button class="btn" type="submit">Save profile</button></p><div id="pf-result"></div></form>
    <hr style="border:0;border-top:1px dashed var(--line);margin:22px 0">
    <button class="btn ghost" data-act="logout">Sign out</button></div>`;
   $("#profile-form").addEventListener("submit",e=>{e.preventDefault();
    u.name=$("#pf-name").value.trim()||u.name;u.size=$("#pf-size").value.trim();
    u.era=$("#pf-era").value;u.notify=$("#pf-notify").checked;save();
    $("#pf-result").innerHTML=`<div class="notice">Profile saved. The rail will greet you properly now.</div>`;
    toast("Profile saved.");});
  }
 }
 $$(".tab").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;history.replaceState(null,"","dashboard.html?tab="+tab);draw();}));
 draw();
}
function pageAbout(){
 render(`${header("about")}<main class="wrap"><section class="section">
 <span class="eyebrow">Our story</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">A rail, not a warehouse</h1>
 <div class="split"><div>
 <p class="lead" style="font-size:1.12rem">ReThread began in 2019 with one clothing rail at a Portland flea market and a stubborn belief: vintage clothing should be sold the way it was found — one piece at a time, with its history attached.</p>
 <p>Today eight independent sellers run their own rails on ReThread, from June's railroad denim in Portland to Sadie's desert prairie dresses in Marfa. What unites them is the tag: every piece carries its era, its grade, its measurements and its flaws in plain language. No "vintage condition" shrug. No surprises in the parcel.</p>
 <p>We keep pieces in circulation and stories attached to them. A dress that danced in 1962 deserves a second dance floor, and the person who buys it deserves to know where it has been.</p>
 <div class="stats"><div><b>7,400+</b><span>pieces rehomed</span></div><div><b>8</b><span>independent sellers</span></div><div><b>62 yrs</b><span>oldest piece sold</span></div><div><b>0</b><span>restocks, ever</span></div></div>
 <p style="margin-top:24px"><a class="btn" href="shop.html">Browse the rail</a> <a class="btn ghost" href="sellers.html">Meet the sellers</a></p>
 </div><img src="images/374677.jpg" alt="Browsing vintage rails" style="width:100%;height:520px;object-fit:cover;border-radius:24px;box-shadow:var(--shadow)"></div>
 <div class="grid3" style="margin-top:44px">
 ${[["Honest grading","A+ to C, with flaws photographed and written out. If we would not wear it, we say why."],
 ["Measured flat","Pit to pit, waist, length, sweep — the numbers that actually decide fit, on every listing."],
 ["Stories kept","Provenance notes travel with each piece, from estate sale to your wardrobe."],
 ["Sellers first","Consignors keep 70%, sellers set their own prices, and nobody is squeezed by an algorithm."],
 ["Repaired, not landfilled","Our alterations studio darns, relines and restyles — keeping garments in use for decades."],
 ["One of one","When it sells, it is gone. Scarcity here is not a marketing trick; it is the nature of the rail."]].map(x=>`<div class="card seller-card"><h3>${x[0]}</h3><p class="muted" style="margin:0">${x[1]}</p></div>`).join("")}
 </div></section></main>${footer()}`);
}
function pageContact(){
 render(`${header("")}<main class="wrap"><section class="section">
 <span class="eyebrow">Contact</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Talk to a human</h1>
 <div class="split"><div class="panel"><h3>Send us a message</h3>
 <form id="contact-form"><div class="field"><label>Your name</label><input id="c-name" required value="${me()?esc(me().name):""}" placeholder="Your name"></div>
 <div class="field" style="margin-top:12px"><label>Email</label><input id="c-email" type="email" required value="${me()?esc(me().email):""}" placeholder="you@example.com"></div>
 <div class="field" style="margin-top:12px"><label>Topic</label><select id="c-topic"><option>Order help</option><option>Selling & consignment</option><option>Alterations</option><option>Press & partnerships</option><option>Something else</option></select></div>
 <div class="field" style="margin-top:12px"><label>Message</label><textarea id="c-text" rows="5" required placeholder="How can we help?"></textarea></div>
 <p><button class="btn" type="submit">Send message</button></p><div id="c-result"></div></form></div>
 <div>
 <div class="stitch"><h3>The rail room</h3><p>ReThread Vintage<br>14 Alder Street<br>Portland, Oregon 97205</p>
 <p>Open for browsing & alterations drop-off<br>Tuesday–Saturday, 10am–6pm</p>
 <p><b>hello@rethreadvintage.example</b><br>Replies within one working day.</p></div>
 <img src="images/6461120.jpg" alt="The alterations studio" style="width:100%;height:300px;object-fit:cover;border-radius:20px;margin-top:20px">
 <p class="small muted" style="margin-top:12px">Questions about a specific piece? Message its seller directly from the piece page — they know it best.</p>
 </div></div></section></main>${footer()}`);
 $("#contact-form").addEventListener("submit",e=>{e.preventDefault();
  const name=$("#c-name").value.trim(),email=$("#c-email").value.trim(),text=$("#c-text").value.trim();
  if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)||text.length<8){toast("Please complete name, a valid email, and a short message.");return;}
  S.contacts.unshift({name,email,topic:$("#c-topic").value,text,date:new Date().toISOString()});save();
  $("#c-result").innerHTML=`<div class="notice"><b>Message received, ${esc(name.split(" ")[0])}.</b> We reply within one working day to ${esc(email)}.</div>`;
  e.target.reset();toast("Message sent to ReThread.");});
}
function pageFaq(){
 const faqs=[
 ["What do the condition grades mean?","A+ is near mint — barely worn, colours deep, no flaws found. A is excellent vintage condition with minimal signs of life. B is good, with honest wear we photograph and describe. C is well loved: visible flaws, priced accordingly, still full of character. Every listing states its flaws in plain words."],
 ["How does the 20-minute hold work?","Adding a piece to your bag reserves it for you alone for 20 minutes, with a live countdown on the piece and in your bag. Finish checkout within the window and it is yours; let it lapse and the piece returns to the rail for the next person."],
 ["Can I make an offer below the asking price?","Yes — every piece page has an offer box. Sellers accept offers at or near asking, counter in the middle, and decline lowballs politely. Accepted and countered offers are managed from your dashboard."],
 ["How do sizes work with vintage?","Label sizes drift across decades, so every listing gives flat measurements (pit to pit, waist, length) plus a modern fit estimate. Compare the flat numbers with a garment you already love — that is the surest fit check there is."],
 ["What if it does not fit?","Fit returns are accepted within 14 days, unworn with the swing tag attached. Because each piece is one of one, returned pieces go straight back on the rail — often to a waitlisted buyer."],
 ["How does consignment pay out?","You keep 70% of the sale price (75% if you take ThreadPoints credit), paid every Friday. Use the estimator on the Sell page for a realistic range before you list."],
 ["What are ThreadPoints?","One point per $1 spent, 100 points when you join. Every 500 points redeem for $10 of checkout credit from your dashboard. Points never expire while your account is active."],
 ["When is the Friday Drop?","Every Friday at 7pm, all eight sellers release their held-back finds at once — around 40 pieces. Join the alert list on the Drops page for a 6:45pm preview email."],
 ["Do you alter clothes I did not buy here?","Happily. The alterations studio takes any garment: hems, waists, zips, darning and relining, booked online with a ready date before you commit."]];
 render(`${header("")}<main class="wrap"><section class="section">
 <span class="eyebrow">FAQ & grading guide</span><h1 style="font-size:clamp(2rem,5vw,3.4rem)">Before you fall in love</h1>
 <div class="split wide"><div>
 ${faqs.map((f,i)=>`<div class="faq-item"><button class="faq-q" data-faq="${i}">${f[0]}<span>+</span></button>
 <div class="faq-a" id="faq-${i}" style="display:${i===0?"block":"none"}">${f[1]}</div></div>`).join("")}
 </div>
 <div><div class="stitch"><h3>Still curious?</h3><p class="muted">Message a seller about a piece, or talk to the ReThread team about anything else.</p>
 <p><a class="btn" href="contact.html">Contact us</a> <a class="btn ghost" href="sellers.html">Meet the sellers</a></p></div>
 <img src="images/19938757.jpg" alt="A colourful vintage rail" style="width:100%;height:320px;object-fit:cover;border-radius:20px;margin-top:20px"></div>
 </div></section></main>${footer()}`);
 $$("[data-faq]").forEach(b=>b.addEventListener("click",()=>{
  const el=$("#faq-"+b.dataset.faq);const open=el.style.display==="block";
  $$(".faq-a").forEach(x=>x.style.display="none");$$("[data-faq] span").forEach(x=>x.textContent="+");
  if(!open){el.style.display="block";b.querySelector("span").textContent="−";}}));
}

/* ---------- global actions ---------- */
function openBag(){
 pruneHolds();closeOverlays();
 const t=bagTotals("","standard");
 const d=document.createElement("div");d.className="modal-bg";d.id="overlay";
 d.innerHTML=`<div class="drawer" role="dialog" aria-label="Your bag">
 <div style="display:flex;justify-content:space-between;align-items:center"><h2 style="margin:0">Your bag</h2>
 <button class="iconbtn" data-act="close-overlay">✕ Close</button></div>
 ${t.items.length?t.items.map(i=>`<div class="bagitem"><img src="${i.img}" alt="${esc(i.title)}">
  <div><b>${esc(i.title)}</b><br><span class="meta">${i.era} · Grade ${i.grade}</span><br>
  <span class="small">Held <span class="count" data-hold="${i.id}">${fmtCountdown(i.expires-Date.now())}</span> more</span></div>
  <div style="text-align:right"><b>${money(i.bagPrice)}</b><br><button class="btn ghost small" data-act="remove" data-id="${i.id}">Release</button></div></div>`).join("")
  +`<table style="margin-top:14px"><tr><td>Subtotal</td><td style="text-align:right">${money(t.subtotal)}</td></tr>
   <tr><td>Shipping</td><td style="text-align:right">${t.shipping===0?"Free":money(t.shipping)}</td></tr>
   <tr><td><b>Total before promos</b></td><td style="text-align:right"><b>${money(t.total)}</b></td></tr></table>
   <p class="small muted">Promo codes RETHREAD10 and FIRSTTHREAD apply at checkout.</p>
   <p><a class="btn" href="checkout.html" style="width:100%">Go to checkout</a></p>
   <p><a class="btn ghost" href="shop.html" style="width:100%">Keep browsing</a></p>`
 :`<p class="muted" style="margin-top:20px">Your bag is empty. Holds last 20 minutes — grab a piece and it is yours alone while you decide.</p>
   <p><a class="btn" href="shop.html">Browse the rail</a></p>`}
 </div>`;
 document.body.appendChild(d);
 d.addEventListener("click",e=>{if(e.target===d)closeOverlays();});
}
function closeOverlays(){const o=$("#overlay");if(o)o.remove();}
function openCompare(){
 const list=S.compare.map(piece).filter(Boolean);closeOverlays();
 if(!list.length){toast("Add pieces to compare first.");return;}
 const rows=[["Era",p=>p.era+" ("+p.year+")"],["Grade",p=>p.grade+" — "+gradeNote(p.grade)],["Price",p=>money(p.price)],
 ["Label size",p=>p.size],["Modern fit",p=>p.fit],["Measurements",p=>p.meas],["Fabric",p=>p.fabric],["Colour",p=>p.colour],
 ["Flaws",p=>p.flaws],["Seller",p=>seller(p.seller).name]];
 const d=document.createElement("div");d.className="modal-bg";d.id="overlay";
 d.innerHTML=`<div class="modal"><div style="display:flex;justify-content:space-between;align-items:center">
 <h2 style="margin:0">Side by side</h2><button class="iconbtn" data-act="close-overlay">✕ Close</button></div>
 <div style="overflow-x:auto"><table><tr><th></th>${list.map(p=>`<th style="min-width:190px"><img src="${p.img}" alt="${esc(p.title)}" style="width:100%;height:190px;object-fit:cover;border-radius:14px">
 <a href="product.html?id=${p.id}" style="text-transform:none;letter-spacing:0;font-size:1rem;color:var(--ink)">${esc(p.title)}</a></th>`).join("")}</tr>
 ${rows.map(r=>`<tr><th>${r[0]}</th>${list.map(p=>`<td>${esc(r[1](p))}</td>`).join("")}</tr>`).join("")}
 <tr><th></th>${list.map(p=>isSold(p.id)?`<td><button class="btn ghost small" disabled>Rehomed</button></td>`
  :holdOf(p.id)?`<td><a class="btn olive small" href="checkout.html">Checkout · held</a></td>`
  :`<td><button class="btn small" data-act="add" data-id="${p.id}">Add to bag</button></td>`).join("")}</tr>
 </table></div></div>`;
 document.body.appendChild(d);
 d.addEventListener("click",e=>{if(e.target===d)closeOverlays();});
}
function refresh(){const page=document.body.dataset.page;({index:pageIndex,shop:pageShop,product:pageProduct,sellers:pageSellers,seller:pageSeller,sell:pageSell,drops:pageDrops,alterations:pageAlterations,checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,dashboard:pageDashboard,about:pageAbout,contact:pageContact,faq:pageFaq}[page]||pageIndex)();}
document.addEventListener("click",e=>{
 const el=e.target.closest("[data-act]");if(!el)return;
 const act=el.dataset.act,id=el.dataset.id;
 if(act==="theme"){S.theme=S.theme==="dark"?"light":"dark";save();document.documentElement.dataset.theme=S.theme;refresh();}
 else if(act==="bag"){openBag();}
 else if(act==="close-overlay"){closeOverlays();}
 else if(act==="add"){const p=piece(id);if(!p||isSold(id))return;
  if(holdOf(id)){openBag();return;}
  S.cart.push({id,price:p.price,expires:Date.now()+20*60*1000});save();
  toast("Held for you for 20 minutes: "+p.title);refresh();openBag();}
 else if(act==="remove"){S.cart=S.cart.filter(c=>c.id!==id);save();toast("Hold released — the piece is back on the rail.");closeOverlays();refresh();}
 else if(act==="wish"){if(S.wishlist.includes(id)){S.wishlist=S.wishlist.filter(x=>x!==id);toast("Removed from wishlist.");}
  else{S.wishlist.push(id);toast("Saved to your wishlist.");}save();refresh();}
 else if(act==="compare"){if(S.compare.includes(id)){S.compare=S.compare.filter(x=>x!==id);toast("Removed from comparison.");}
  else if(S.compare.length>=3){toast("Compare holds up to 3 pieces — remove one first.");return;}
  else{S.compare.push(id);toast("Added to comparison ("+S.compare.length+" of 3).");}save();refresh();}
 else if(act==="show-compare"){openCompare();}
 else if(act==="clear-compare"){S.compare=[];save();refresh();}
 else if(act==="follow"){if(S.following.includes(id)){S.following=S.following.filter(x=>x!==id);toast("Unfollowed "+seller(id).name+".");}
  else{S.following.push(id);toast("Following "+seller(id).name+" — new pieces will surface in your dashboard.");}save();refresh();}
 else if(act==="accept-counter"){const o=S.offers.find(x=>x.id===id);if(!o)return;
  o.status="Accepted";S.cart=S.cart.filter(c=>c.id!==o.pieceId);
  S.cart.push({id:o.pieceId,price:o.counter,expires:Date.now()+20*60*1000});save();
  toast("Counter accepted — piece held at "+money(o.counter)+" for 20 minutes.");refresh();}
 else if(act==="delist"){S.listings=S.listings.filter(p=>p.id!==id);
  S.consignments=S.consignments.filter(c=>c.id!==id);save();toast("Listing removed from the rail.");refresh();}
 else if(act==="redeem"){const u=me();if(!u||points()<500)return;
  S.points[u.email]-=500;S.credit[u.email]=(S.credit[u.email]||0)+10;save();
  toast("$10 credit added — it applies automatically at checkout.");refresh();}
 else if(act==="logout"){S.session=null;save();toast("Signed out. The rail will keep your wishlist warm.");location.href="index.html";}
});
function tickDrop(){
 const els=$$("[data-dropclock]");if(!els.length)return;
 function draw(){const diff=nextDrop()-Date.now();
  const d=Math.floor(diff/864e5),h=Math.floor(diff/36e5)%24,m=Math.floor(diff/6e4)%60,s=Math.floor(diff/1e3)%60;
  els.forEach(el=>el.innerHTML=[[d,"days"],[h,"hours"],[m,"minutes"],[s,"seconds"]].map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join(""));}
 draw();
}
setInterval(()=>{
 tickDrop();pruneHolds();
 $$("[data-hold]").forEach(el=>{const c=S.cart.find(x=>x.id===el.dataset.hold);
  el.textContent=c?fmtCountdown(c.expires-Date.now()):"0:00";});
},1000);
load();
document.documentElement.dataset.theme=S.theme||"light";
refresh();
