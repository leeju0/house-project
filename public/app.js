const texts = {
ko: {
 ui:["분리수거 도우미","무엇을 버리시나요?","봉투는 어디에서 살 수 있나요?","종량제봉투 · 음식물봉투","가까운 편의점이나 마트에서 종량제봉투와 음식물 전용봉투를 살 수 있어요.","주변 매장 지도 보기","코멧 분리수거 봉투","권장 용량 30L · 50L","쿠팡에서 보기","직원에게 이 문구를 보여 주세요.","미추홀구청 공식 배출 안내","재활용품","음식물","닫기","매장별로 봉투 종류와 재고가 다를 수 있어요."],
 items:[
  ["종이류","종이백, 상자, 신문","아무 상자에"],
["재활용품","페트병, 배달 용기, 캔","투명봉투","종이백 대신 투명봉투에 종류별로 나눠 담아 주세요."],
["일반쓰레기","휴지, 뼈, 달걀 껍데기","종량제봉투","뼈와 달걀 껍데기도 일반쓰레기예요."],
["음식물쓰레기","남은 밥, 과일 껍질, 채소","음식물 전용봉투","음식물만 전용봉투에 담아 음식물 수거통에 넣어 주세요."]
 ]},
zh: {
 ui:["垃圾分类助手","您要扔什么？","在哪里可以买到垃圾袋？","普通垃圾袋和厨余垃圾袋","普通垃圾袋和厨余专用袋可在附近的便利店或超市购买。","查看附近商店地图","Comet 分类垃圾袋","建议容量 30L · 50L","在 Coupang 查看","请向店员出示下面的韩语。","弥邹忽区政府官方垃圾分类指南","可回收物","厨余垃圾","关闭","各店的垃圾袋种类和库存可能不同。"],
 items:[
  ["纸类","纸袋、纸箱、报纸","任意纸箱"],
["可回收物","塑料瓶、外卖盒、罐头","透明袋","请按种类分装到透明袋里，不要用纸袋。"],
["普通垃圾","纸巾、骨头、蛋壳","指定计量垃圾袋","骨头和蛋壳也属于普通垃圾。"],
["厨余垃圾","剩饭、果皮、蔬菜","厨余专用袋","请只将厨余装入专用袋，放入厨余桶。"]
 ]},
ja: {
 ui:["ごみ分別ガイド","何を捨てますか？","ごみ袋はどこで買えますか？","一般ごみ・生ごみ指定袋","一般ごみと生ごみの指定袋は近くのコンビニやスーパーで買えます。","近くのお店を地図で見る","Comet 分別用ごみ袋","おすすめの容量 30L・50L","Coupang で見る","店員にこの韓国語を見せてください。","ミチュホル区役所の公式ごみ出し案内","資源ごみ","生ごみ","閉じる","種類や在庫は店舗によって異なります。"],
 items:[
  ["紙類","紙袋・段ボール・新聞","どの段ボール箱でもOK"],
["資源ごみ","ペットボトル・出前容器・缶","透明袋","紙袋は使わず、種類ごとに透明袋へ。"],
["一般ごみ","ティッシュ・骨・卵の殻","一般ごみ指定袋","骨や卵の殻も一般ごみです。"],
["生ごみ","残りご飯・果物の皮・野菜","生ごみ指定袋","生ごみだけを指定袋に入れ、生ごみ回収容器へ。"]
 ]},
en: {
 ui:["Waste sorting guide","What are you throwing away?","Where can I buy bags?","Official general & food waste bags","You can buy official general and food waste bags at nearby convenience stores and supermarkets.","View nearby stores on the map","Comet recycling bags","Suggested sizes 30L · 50L","View on Coupang","Show the cashier the Korean phrase below.","Official Michuhol-gu waste guide","Recycling","Food waste","Close","Bag types and stock vary by store."],
 items:[
  ["Paper","Paper bags, boxes, newspapers","Any cardboard box"],
["Recycling","PET bottles, takeout tubs, cans","Clear bags","Use a separate clear bag for each material. No paper bags."],
["General waste","Tissues, bones, eggshells","Official trash bag","Bones and eggshells go here too."],
["Food waste","Rice, fruit peels, vegetables","Official food waste bag","Put food scraps alone in the official bag, then in the food bin."]
 ]}
}

const cometUrl="https://www.coupang.com/vp/products/8350616562?itemId=25225000919&vendorItemId=92221275412"
const main=document.querySelector('main'), dialog=document.querySelector('dialog'), lang=document.querySelector('#lang')
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const external=icon('M6 18 18 6M6 6h12v12')
const link=(url,name)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ${external}</a>`
const artwork=id=>`<div class="art" aria-hidden="true" style="background-position:${id%6*20}% ${Math.floor(id/6)*100/3}%"></div>`
const groups=[[0,1,2,3,4],[5,6,7,8,9,10],[11,12,13,14,15,16,17,18],[19,20,21,22,23]]
const containers=['box.svg','clear.svg','general.png','food.png']
const containerImage=(i,target)=>`<div class="container-image ${i>=2?'photo':''}"><img src="${containers[i]}" alt="${i>=2?target:''}" decoding="async"></div>`
const featured=[[0,1,2],[5,6,8],[11,15,16],[19,21,22]]
const picture=i=>`<div class="objects">${featured[i].map(artwork).join('')}</div>`
const colors=[['#fff0d5','#894800'],['#e1efff','#195ba5'],['#eeebfb','#584694'],['#ffe7df','#ac3925']]
const stores=[
 ['CU 주안수석점','주안동 804-32','https://map.naver.com/p/search/'+encodeURIComponent('인천 미추홀구 인주대로292번길 14')],
 ['이마트24 주안인주대로점','주안동 804-32','https://www.google.com/maps?fvr=1&pvq=Cg0vZy8xMWY2NGRnM3dn&vet=10CAAQoqAOahcKEwjohYuwouSYAxUAAAAAHQAAAAAQJA..i&cs=1&um=1&ie=UTF-8&fb=1&gl=kr&sa=X&ftid=0x357b79095667dd89:0x589e47f85ac4c096'],
 ['월드마트','주안동 723-15','https://www.google.com/maps?sca_esv=39c5f8d8aa34efc4&fvr=1&pvq=Cg0vZy8xMWcwa2pnX200&vet=10CAAQoqAOahcKEwjIvpe-ouSYAxUAAAAAHQAAAAAQLg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=kr&sa=X&ftid=0x357b790c743cdd7b:0x34fe9ea29aa520c']
]
const storeLinks=stores.map(([name,address,url])=>link(
 url,
 `<span lang="ko">${name}</span><span lang="ko">${address}</span>`
)).join('')
const phrases=['일반쓰레기 종량제봉투 주세요.','음식물쓰레기 전용봉투 주세요.']
function render(code){
 const {ui:t,items}=texts[code]
 const col=['ko','zh','ja','en'].indexOf(code)
 const list=i=>`<ul class="examples">${catalogue[i].map((row,j)=>`<li>${artwork(groups[i][j])}<section>${row[col]}</section></li>`).join('')}</ul>`
 document.documentElement.lang=code
 for(const button of lang.children)button.setAttribute('aria-pressed',button.value===code)
 document.title=document.querySelector('#brand').textContent=t[0]
 const shop=i=>`<section class="shop"><strong><b>${t[3]}</b></strong>
 <p>${t[4]}</p>
 <details class="stores"><summary>${t[5]}</summary>${storeLinks}<p>${t[14]}</p></details>
 <p>${t[9]}</p>${phrases.map((s,j)=>i==null||i===j+2?`<blockquote lang="ko">“${s}”</blockquote>`:'').join('')}</section>`
 const bags=`<section class="shop"><strong><i class="cp">cou<span>pang</span></i><b>${t[6]}</b></strong>
 <p>${t[7]}</p>${link(cometUrl,t[8])}</section>`
 main.innerHTML=`<h1>${t[1]}</h1>
 <div class="grid">${items.map(([name,examples,target],i)=>`<button class="card" style="--bg:${colors[i][0]};--ink:${colors[i][1]}">${picture(i)}${icon('M9 5l7 7-7 7')}<b>${name}</b><p>${examples}</p><div class="destination"><span>${icon('M3 12h18m-7-7 7 7-7 7')}${target}</span>${containerImage(i,'')}</div></button>`).join('')}</div>
 <h2>${t[2]}</h2><div class="buy">${shop()}${bags}</div>
 <footer aria-labelledby="official-title">
  <div class="authority">
   ${icon('M2 9L12 3L22 9H2ZM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20')}
   <div><h2 id="official-title">${t[10]}</h2><span>www.michuhol.go.kr</span></div>
  </div>
  <div class="official-links">${[446,445,1595].map((sq,i)=>link('https://www.michuhol.go.kr/main/content.do?sq='+sq,i===2?['비닐류','塑料薄膜','袋類','Plastic film'][col]:t[i+11])).join(' ')}</div></footer>`
 const cards=[...main.querySelectorAll('.card')]
 cards.forEach((card,i)=>card.onclick=()=>{
 const [name,,target,detail]=items[i]
 dialog.innerHTML=`<div class="dialog-head"><button aria-label="${t[13]}">${icon('M5 5l14 14M5 19 19 5')}</button><h2 id="title">${name} → ${target}</h2></div>${containerImage(i,target)}${detail?`<p>${detail}</p>`:''}${list(i)}${i===0?'':i===1?bags:shop(i)}`
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.showModal()
 dialog.scrollTop=0
 })
}
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
for(const button of lang.children)button.onclick=()=>{
 render(button.value)
 try{localStorage.setItem('language',button.value)}catch{}
}
let preferred=navigator.language.split('-')[0]
try{preferred=localStorage.getItem('language')||preferred}catch{}
render(Object.hasOwn(texts,preferred)?preferred:'ko')
