const texts = {
ko: {
 ui:['우리집 분리배출','우리 건물 배출 안내','종이백은 비우고,','종류별로 나눠요!','무엇을 버리시나요?','품목 검색 (예: 휴지)','봉투가 필요하신가요?','종량제봉투 · 음식물봉투','CU 주안수석점 · 주안동 804-32 1층','네이버 지도에서 보기','재활용 투명봉투','쿠팡에서 원하는 크기의 투명봉투를 검색하세요.','검색','CU 직원에게 이 문구를 보여주세요.','미추홀구 공식 안내','재활용품','음식물','다른 품목명으로 검색하거나 아래 구청 안내를 확인해 주세요.','닫기'],
 items:[
 ['종이류','종이백, 신문, 택배 상자, 책, 전단지, 휴지심','종이 수거 박스','종이백 안에 든 쓰레기는 종류별로 따로 버려 주세요.\n깨끗한 종이백과 상자는 손잡이·테이프·송장을 떼고 납작하게 접어 박스에 넣어 주세요.','쇼핑백 종이가방 박스 책 전단지 골판지 피자 박스 피자상자'],
 ['재활용품','플라스틱, 페트병, 스티로폼, 비닐, 캔, 유리병','투명봉투','내용물을 비우고 헹군 뒤 라벨과 테이프를 떼 주세요.\n캔, 플라스틱, 투명 페트병, 깨끗한 흰색 스티로폼은 각각 다른 투명봉투에 담아 묶어 주세요. 종이백에 담거나 낱개로 두지 마세요.','배달용기 생수병 플라스틱병 캔 PET 스티로품 패트병'],
 ['일반쓰레기','휴지, 물티슈, 닭뼈, 영수증, 칫솔, 커피 찌꺼기','종량제봉투','사용한 휴지와 물티슈, 닭뼈, 달걀 껍데기, 양파 껍질은 일반쓰레기예요.\n일반쓰레기 종량제봉투에 넣고 입구를 묶어 주세요.','계란 껍질 달걀껍질 달걀껍데기 조개껍질 치킨뼈 피자 박스 피자상자 뼈다귀 냅킨 기저귀 이물질 묻은 종이 오염된 종이'],
 ['음식물쓰레기','남은 밥, 반찬, 과일 껍질, 빵, 채소, 면','음식물 전용봉투','뼈와 딱딱한 씨, 비닐은 빼고 물기를 빼 주세요. 음식물 전용봉투를 묶어 음식물 수거통에 넣어 주세요.\nRFID 계량기를 쓰는 곳은 기기 안내를 따라 주세요.','음식 쓰레기 사과 바나나 귤 수박 껍질 잔반 과일껍질']
 ]},
zh:{
 ui:['本楼垃圾分类','本楼投放指南','请先清空纸袋，','再分类投放！','您要扔什么？','搜索物品，如纸巾','需要垃圾袋吗？','普通垃圾袋和厨余垃圾袋','CU 주안수석점 · 주안동 804-32 1楼','在 Naver 地图查看','透明回收袋','按容量在 Coupang 搜索透明回收袋。','搜索','请向 CU 店员出示下面的韩语。','弥邹忽区官方指南','可回收物','厨余垃圾','请换个名称搜索，或查看下方官方指南。','关闭'],
 items:[
 ['纸类','纸袋、报纸、快递纸箱','废纸回收箱','请先将纸袋里的垃圾分类取出。去除干净纸袋和纸箱上的提手、胶带和快递单，压平后放进废纸回收箱。','购物袋 书本 纸盒'],
 ['可回收物','塑料、饮料瓶、泡沫塑料、塑料袋、金属罐、玻璃瓶','透明袋','倒空并冲洗干净，撕掉标签和胶带。易拉罐、塑料、透明 PET 瓶和干净的白色泡沫塑料请分别装入透明袋并扎紧。请勿散放或用纸袋装。','外卖盒 矿泉水瓶 易拉罐 塑料瓶'],
 ['普通垃圾','用过的纸巾、湿巾、鸡骨头','指定计量垃圾袋','用过的纸巾、湿巾、鸡骨头、蛋壳和洋葱皮属于普通垃圾。请装入指定的普通垃圾计量袋并扎紧。','鸡蛋壳 尿布'],
 ['厨余垃圾','剩饭、剩菜、果皮','厨余专用袋','去除骨头、硬果核和塑料，沥干水分。装入厨余专用袋，扎紧后放入厨余垃圾桶。\n如使用 RFID 称重设备，请按设备提示操作。','食物垃圾 香蕉皮 苹果皮']
 ]},
ja:{
 ui:['ごみの分け方','当館のごみ出し案内','紙袋は空にして、','種類別に分別！','何を捨てますか？','品目を検索（例：紙袋）','ごみ袋が必要ですか？','一般ごみ・生ごみ指定袋','CU 주안수석점 · 주안동 804-32 1階','Naver マップで見る','資源ごみ用の透明袋','容量を選んで Coupang で透明袋を検索できます。','検索','CU の店員にこの韓国語を見せてください。','ミチュホル区公式案内','資源ごみ','生ごみ','別の品名で検索するか、下記の区の案内をご確認ください。','閉じる'],
 items:[
 ['紙類','紙袋、新聞、段ボール','古紙回収箱','紙袋の中身を取り出し、種類ごとに分けてください。きれいな紙袋や段ボールは持ち手、テープ、送り状を外し、平らに畳んで回収箱へ。','本 ダンボール'],
 ['資源ごみ','プラスチック、ペットボトル、発泡スチロール、袋、缶、びん','透明袋','中身を空にしてすすぎ、ラベルとテープを外してください。缶、プラスチック、透明ペットボトル、きれいな白い発泡スチロールは別々の透明袋に入れて結んでください。紙袋に入れたり、そのまま置いたりしないでください。','缶 容器'],
 ['一般ごみ','ティッシュ、ウェットティッシュ、鶏の骨','一般ごみ指定袋','使用済みティッシュ、ウェットティッシュ、鶏の骨、卵の殻、玉ねぎの皮は一般ごみ指定袋に入れ、口を結んでください。','おむつ'],
 ['生ごみ','残りご飯、おかず、果物の皮','生ごみ指定袋','骨、硬い種、ビニールを取り除き、水気を切ってください。生ごみ指定袋に入れて結び、生ごみ回収容器へ。\nRFID 計量機がある場合は機器の案内に従ってください。','バナナ 食べ残し']
 ]},
en:{
 ui:['Waste sorting','Building guide','Empty paper bags.','Sort by material!','What are you throwing away?','Search items, e.g. tissue','Need bags?','Official general & food waste bags','CU 주안수석점 · 804-32 Juan-dong, 1F','Open in Naver Map','Clear recycling bags','Choose a size to search Coupang for clear bags.','Search','Show this Korean phrase to the CU cashier.','Michuhol-gu guidelines','Recycling','Food waste','Try another item or check the district guidelines below.','Close'],
 items:[
 ['Paper','Paper bags, newspapers, cardboard','Paper collection box','Empty paper bags and sort the contents separately. Remove handles, tape and shipping labels from clean bags and boxes. Flatten them and place them in the paper collection box.','books cartons'],
 ['Recycling','Plastic, PET bottles, styrofoam, film, cans, glass bottles','Clear bags','Empty and rinse containers. Remove labels and tape. Put cans, plastics, clear PET bottles and clean white styrofoam in separate clear bags and tie them shut. Please don’t leave loose items or use paper bags.','containers cans polystyrene plastic bottles'],
 ['General waste','Used tissues, wipes, chicken bones','Official trash bag','Used tissues, wet wipes, chicken bones, eggshells and onion skins go in the official general waste bag. Tie it shut.','diaper napkin egg shells'],
 ['Food waste','Leftover rice, side dishes, fruit peels','Official food waste bag','Remove bones, hard pits and plastic. Drain liquids. Tie the official food waste bag shut and place it in the food waste bin.\nIf there is an RFID weighing machine, follow its instructions.','banana apple scraps leftovers']
 ]}
}

const main=document.querySelector('main'), dialog=document.querySelector('dialog'), lang=document.querySelector('select')
const icon=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const external=icon('M6 18 18 6M6 6h12v12')
const link=(url,name)=>`<a target="_blank" rel="noopener noreferrer" href="${url}">${name} ${external}</a>`
const picture=i=>`<div class="pic" style="background-position:${i*100/3}% 0"></div>`
const colors=[['#fff0d5','#894800'],['#e1efff','#195ba5'],['#eeebfb','#584694'],['#ffe7df','#ac3925']]
const normalize=s=>s.toLowerCase().replace(/\s/g,'')
const phrases=['일반쓰레기 종량제봉투 주세요.','음식물쓰레기 전용봉투 주세요.']
function render(code){
 const {ui:t,items}=texts[code]
 const col=['ko','zh','ja','en'].indexOf(code)
 const list=rows=>`<ul class="examples">${rows.map(row=>`<li>${row[col]}${row[col+4]?`<div>${row[col+4]}</div>`:''}</li>`).join('')}</ul>`
 const shortcuts=[
  ['피자 박스','과자봉지','뽁뽁이','계란 껍데기','커피 찌꺼기'],
  ['披萨盒','零食袋','气泡膜','鸡蛋壳','咖啡渣'],
  ['ピザの箱','レジ袋','プチプチ','卵の殻','コーヒーかす'],
  ['Pizza boxes','Snack wrappers','Bubble wrap','Eggshells','Coffee grounds']
 ][col]
 document.documentElement.lang=lang.value=code
 document.title=document.querySelector('#brand').textContent=t[0]
 const shop=i=>`<section class="shop"><strong><i>C<span>U</span></i><b>${t[7]}</b></strong>
 <p>${t[8]}</p>${link('https://map.naver.com/p/search/'+encodeURIComponent('CU 주안수석점'),t[9])}
 <p>${t[13]}</p>${phrases.map((s,j)=>i==null||i===j+2?`<blockquote lang="ko">“${s}”</blockquote>`:'').join('')}</section>`
 const bags=`<section class="shop"><strong><i class="cp">cou<span>pang</span></i><b>${t[10]}</b></strong>
 <p>${t[11]}</p><div class="links">${[30,50].map(n=>link('https://www.coupang.com/np/search?q='+encodeURIComponent('재활용 투명 비닐봉투 '+n+'L'),code==='en'?'Search '+n+'L':n+'L '+t[12])).join('')}</div></section>`
 main.innerHTML=`<div class="hero"><div><small>${t[1]}</small><h1>${t[2]}<br><em>${t[3]}</em></h1></div></div>
 <div class="row"><h2>${t[4]}</h2><label>${icon('M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0')}<input type="search" placeholder="${t[5]}" aria-label="${t[5]}"></label></div>
 <div class="quick">${shortcuts.map(s=>`<button>${s}</button>`).join('')}</div>
 <div class="grid">${items.map(([name,examples,target],i)=>`<button class="card" style="--bg:${colors[i][0]};--ink:${colors[i][1]}">${picture(i)}${icon('M9 5l7 7-7 7')}<b>${name}</b><p>${examples}</p><span>${icon('M3 12h18m-7-7 7 7-7 7')}${target}</span><div class="matches"></div></button>`).join('')}</div>
 <p role="status" hidden>${t[17]}</p><h2>${t[6]}</h2><div class="buy">${shop()}${bags}</div>
 <footer>${t[14]}<div>${[446,445,1595].map((sq,i)=>link('https://www.michuhol.go.kr/main/content.do?sq='+sq,i===2?['비닐류','塑料薄膜','袋類','Plastic film'][col]:t[i+15])).join(' ')}</div></footer>`
 const cards=[...main.querySelectorAll('.card')]
 cards.forEach((card,i)=>card.onclick=()=>{
 const [name,,target,detail]=items[i]
 dialog.innerHTML=`<button aria-label="${t[18]}">${icon('M5 5l14 14M5 19 19 5')}</button>${picture(i)}<h2 id="title">${name} → ${target}</h2><p>${detail}</p>${list(catalogue[i])}${i===0?'':i===1?bags:shop(i)}`
 dialog.querySelector('button').onclick=()=>dialog.close()
 dialog.showModal()
 dialog.scrollTop=0
 })
 const input=main.querySelector('input')
 const chips=[...main.querySelectorAll('.quick button')]
 function filter(){
 const query=normalize(input.value)
 chips.forEach(chip=>chip.setAttribute('aria-pressed',normalize(chip.textContent)===query))
 main.querySelector('.grid').classList.toggle('filtered',!!query)
 cards.forEach((c,i)=>{
 const rows=catalogue[i].filter(row=>row.slice(0,4).some(s=>normalize(s).includes(query)) && !(query==="휴지" && i===0))
 c.hidden=!rows.length&&!Object.values(texts).some(l=>l.items[i].some((s,j)=>j!==3&&normalize(s).includes(query)))
 c.querySelector('.matches').innerHTML=query?list(rows.length?rows:catalogue[i]):''
 })
 main.querySelector('[role=status]').hidden=cards.some(c=>!c.hidden)
 }
 input.oninput=filter
 chips.forEach(chip=>chip.onclick=()=>{
 input.value=chip.getAttribute('aria-pressed')==='true'?'':chip.textContent
 filter()
 })
 filter()
}
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()}
lang.onchange=()=>{render(lang.value);try{localStorage.setItem('language',lang.value)}catch{}}
let preferred=navigator.language.split('-')[0]
try{preferred=localStorage.getItem('language')||preferred}catch{}
render(Object.hasOwn(texts,preferred)?preferred:'ko')
