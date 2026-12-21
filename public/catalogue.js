// Each row groups items with the same instructions. Columns: ko, zh, ja, en.
const catalogue = [
 [
 ['종이백 · 종이 쇼핑백 · 종이봉투','纸袋、纸质购物袋、信封','紙袋・紙製の買い物袋・封筒','Paper bags, paper shopping bags, envelopes'],
 ['택배 상자 · 골판지 · 깨끗한 피자 박스','快递纸箱、瓦楞纸、干净的披萨盒','段ボール・きれいなピザの箱','Shipping boxes, cardboard, clean pizza boxes'],
 ['신문지 · 전단지 · 복사용지 · A4 용지','报纸、传单、复印纸、A4 纸','新聞・チラシ・コピー用紙・A4用紙','Newspapers, flyers, printer paper, A4 sheets'],
 ['책 · 잡지 · 공책 · 노트 · 문제집','书、杂志、笔记本、练习册','本・雑誌・ノート・問題集','Books, magazines, notebooks, workbooks'],
 ['휴지심 · 종이 완충재 · 과자 상자','卷纸芯、纸质填充物、零食纸盒','トイレットペーパーの芯・紙の緩衝材・お菓子の箱','Cardboard tubes, packing paper, snack boxes']
 ],
 [
 ['생수병 · 투명 페트병 · 음료수 페트병','矿泉水瓶、透明饮料 PET 瓶','水・飲料用の透明ペットボトル','Clear PET water and drink bottles','라벨은 떼어 일반쓰레기로, 투명 페트병은 따로 모아요.','标签丢普通垃圾，透明瓶单独收集。','ラベルは一般ごみへ。透明ボトルは別に集めます。','Discard labels as general waste. Collect clear bottles separately.'],
 ['플라스틱 배달 용기 · 반찬통 · 요구르트병 · 샴푸통 · 세제통','塑料外卖盒、饭盒、酸奶瓶、洗发水瓶、洗衣液瓶','プラスチックの出前容器・保存容器・乳酸菌飲料のボトル・シャンプーや洗剤の容器','Plastic takeout containers, food tubs, yogurt, shampoo and detergent bottles','깨끗이 헹구고 펌프와 다른 재질의 뚜껑은 분리해요.','冲洗干净，分离泵头和不同材质的盖子。','すすいでポンプや異素材のふたを外します。','Rinse and remove pumps and lids made of other materials.'],
 ['비닐봉투 · 과자봉지 · 라면봉지 · 택배 비닐 · 비닐장갑','塑料袋、零食袋、方便面袋、快递塑料袋、薄膜手套','レジ袋・お菓子や袋麺の袋・宅配ビニール袋・ポリ手袋','Plastic bags, snack wrappers, noodle packets, plastic mailers, thin plastic gloves','부스러기를 털고 비닐만 따로 한 봉투에 모아요.','清除碎屑，薄膜塑料单独装一袋。','中身を払い、袋類だけをまとめます。','Shake out crumbs and bag plastic films separately.'],
 ['맥주캔 · 음료수 캔 · 참치캔 · 통조림','啤酒罐、饮料罐、金枪鱼罐头、食品罐','ビール缶・飲料缶・ツナ缶・缶詰','Beer cans, soda cans, tuna tins, food cans','내용물을 비우고 헹군 뒤 캔끼리 모아요.','倒空并冲洗，金属罐单独收集。','空にしてすすぎ、缶だけをまとめます。','Empty, rinse and group cans together.'],
 ['유리병 · 소주병 · 맥주병 · 잼병','玻璃瓶、烧酒瓶、啤酒瓶、果酱瓶','ガラスびん・焼酎びん・ビールびん・ジャムびん','Glass bottles, soju bottles, beer bottles, jam jars','뚜껑을 분리하고 빈 병끼리 모아요. 보증금 표시가 있으면 판매점에 반환할 수 있어요.','去盖，空瓶单独收集。有押金标志的瓶子可退回商店。','ふたを外し、空きびんだけを集めます。保証金の表示があるびんは販売店に返せます。','Separate lids and collect empty bottles together. Return deposit bottles to a retailer.'],
 ['흰색 스티로폼 상자 · 스티로폼 완충재','白色泡沫箱、泡沫填充物','白い発泡スチロールの箱・緩衝材','White styrofoam boxes and foam inserts','송장과 테이프를 떼고 깨끗한 흰색만 모아요.','去掉快递单和胶带，只收集干净的白色泡沫。','送り状とテープを取り、きれいな白いものだけを集めます。','Remove tape and shipping labels. Collect only clean white foam.']
 ],
 [
 ['휴지 · 물티슈 · 키친타월 · 냅킨 · 기저귀 · 생리대 · 마스크','用过的纸巾、湿巾、厨房纸、餐巾、尿布、卫生巾、口罩','ティッシュ・ウェットティッシュ・キッチンペーパー・ナプキン・おむつ・生理用品・マスク','Used tissues, wet wipes, paper towels, napkins, diapers, sanitary pads, masks'],
 ['영수증 · 스티커 · 테이프 · 기름 묻은 피자 박스 · 오염된 종이백','热敏小票、贴纸、胶带、沾油的披萨盒、脏纸袋','感熱紙のレシート・シール・テープ・油のついたピザの箱・汚れた紙袋','Thermal receipts, stickers, tape, greasy pizza boxes, dirty paper bags'],
 ['뽁뽁이 · 에어캡 · 식품용 랩 · 양파망 · 페트병 라벨 · 보냉팩','气泡膜、保鲜膜、洋葱网袋、塑料瓶标签、保温包装袋','プチプチ・食品用ラップ・玉ねぎネット・ペットボトルのラベル・保冷袋','Bubble wrap, cling film, onion nets, PET labels, insulated pouches'],
 ['나무젓가락 · 이쑤시개 · 칫솔 · 면봉 · 머리카락','木筷、牙签、牙刷、棉签、头发','割り箸・つまようじ・歯ブラシ・綿棒・髪の毛','Wooden chopsticks, toothpicks, toothbrushes, cotton swabs, hair'],
 ['닭뼈 · 치킨 뼈 · 돼지뼈 · 생선 가시 · 조개껍데기 · 게 껍데기','鸡骨、猪骨、鱼刺、贝壳、蟹壳','鶏ガラ・豚骨・魚の骨・貝殻・カニの殻','Chicken and pork bones, fish bones, clam and crab shells'],
 ['계란 껍데기 · 달걀 껍질 · 양파 껍질 · 마늘 껍질 · 대파 뿌리','鸡蛋壳、洋葱皮、蒜皮、葱根','卵の殻・玉ねぎの皮・にんにくの皮・ねぎの根','Eggshells, onion skins, garlic skins, spring onion roots'],
 ['복숭아씨 · 감씨 · 호두 껍데기 · 땅콩 껍질 · 파인애플 껍질','桃核、柿子籽、核桃壳、花生壳、菠萝皮','桃や柿の種・クルミの殻・ピーナッツの殻・パイナップルの皮','Peach pits, persimmon seeds, walnut shells, peanut shells, pineapple skins'],
 ['커피 찌꺼기 · 커피박 · 티백 · 녹차 찌꺼기','咖啡渣、茶包、茶叶渣','コーヒーかす・ティーバッグ・茶殻','Coffee grounds, tea bags, used tea leaves']
 ],
 [
 ['남은 밥 · 죽 · 떡 · 빵 · 면 · 라면 사리','剩饭、粥、年糕、面包、面条、方便面面条','残りご飯・おかゆ・餅・パン・麺・ラーメンの麺','Leftover rice, porridge, rice cakes, bread, noodles'],
 ['반찬 · 두부 · 뼈 없는 고기 · 생선살 · 달걀 흰자','剩菜、豆腐、去骨肉、鱼肉、蛋白','おかず・豆腐・骨なし肉・魚の身・卵白','Side dishes, tofu, boneless meat, fish flesh, egg whites'],
 ['바나나 껍질 · 귤 껍질 · 사과 껍질 · 오렌지 껍질 · 수박 껍질','香蕉皮、橘子皮、苹果皮、橙皮、西瓜皮','バナナ・みかん・りんご・オレンジ・スイカの皮','Banana, tangerine, apple, orange and watermelon peels','큰 껍질은 잘게 잘라 주세요.','大块果皮请切小。','大きな皮は小さく切ります。','Cut large rinds into small pieces.'],
 ['상추 · 오이 · 당근 · 감자 껍질 · 고구마 껍질','生菜、黄瓜、胡萝卜、土豆皮、红薯皮','レタス・きゅうり・にんじん・じゃがいもやさつまいもの皮','Lettuce, cucumbers, carrots, potato and sweet potato peels'],
 ['김치 · 국 건더기 · 찌개 건더기','泡菜、汤渣、炖菜里的固体食物','キムチ・スープや鍋の具','Kimchi, soup and stew solids','짠 음식은 헹구고 국물과 뼈는 빼 주세요.','冲掉盐分，去除汤汁和骨头。','塩分を洗い流し、汁と骨を除きます。','Rinse salty foods and remove liquids and bones.']
 ]
]
