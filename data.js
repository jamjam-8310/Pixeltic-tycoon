// ===== 픽셀틱 타이쿤: 콘텐츠 데이터 =====
const TS=16, RW=42, RH=32, MW=RW*3, MH=RH*3;
// 아이템: id:[이름, 기본가, 분류, 아이콘 모양, 색1, 색2]
const I={};
const add=(cat,rows)=>rows.forEach(([id,n,p,ic,a,b])=>I[id]={id,n,p,cat,ic,a,b});
const CATS={farm:'농산물',hunt:'사냥감',fish:'물고기',mine:'광물',wood:'목재',ranch:'축산물',craft:'가공품'};
const SKN={farm:'농사',hunt:'사냥',fish:'낚시',mine:'채광',wood:'벌목',ranch:'목장',craft:'제작'};

// 작물: id,이름,판매가,아이콘,색,색,성장초,필요레벨,제철(0봄1여름2가을3겨울)
const CROPS=[
['wheat','밀',8,'grain','#f2c14e','#c98a2b',20,1,2],['carrot','당근',14,'root','#ff8a3c','#4caf50',30,1,0],
['potato','감자',24,'round','#c99a5b','#8f6a3a',45,2,0],['cabbage','양배추',38,'leaf','#8fd14f','#4f9a3a',60,3,3],
['tomato','토마토',58,'round','#e8433f','#4caf50',75,4,1],['corn','옥수수',90,'corn','#ffd84d','#5aa845',95,6,1],
['berry','딸기',140,'berry','#ff4d6d','#5aa845',120,8,0],['pepper','고추',210,'root','#e0302e','#3f8f3f',145,10,1],
['pumpkin','호박',340,'melon','#ff9430','#c96418',175,12,2],['grape','포도',560,'grape','#8e4fd0','#5aa845',210,15,2],
['melon','수박',1000,'melon','#3fae4c','#1f6f35',250,18,1],['pine','파인애플',2400,'pineapple','#ffc93c','#3f8f3f',290,22,1],
['coffee','커피콩',6000,'berry','#9a4a2a','#3f7f3f',330,26,2],['mango','망고',16000,'round','#ffb02e','#e2562a',380,30,1],
['dragonfruit','용과',45000,'round','#ff4fa0','#6fd05a',440,35,1],['starfruit','별열매',150000,'star','#ffe45c','#ff9ad5',520,42,3]
].map(r=>({id:r[0],n:r[1],p:r[2],g:r[6],lv:r[7],se:r[8],seed:Math.ceil(r[2]*.35)}));
add('farm',[
['wheat','밀',8,'grain','#f2c14e','#c98a2b'],['carrot','당근',14,'root','#ff8a3c','#4caf50'],['potato','감자',24,'round','#c99a5b','#8f6a3a'],
['cabbage','양배추',38,'leaf','#8fd14f','#4f9a3a'],['tomato','토마토',58,'round','#e8433f','#4caf50'],['corn','옥수수',90,'corn','#ffd84d','#5aa845'],
['berry','딸기',140,'berry','#ff4d6d','#5aa845'],['pepper','고추',210,'root','#e0302e','#3f8f3f'],['pumpkin','호박',340,'melon','#ff9430','#c96418'],
['grape','포도',560,'grape','#8e4fd0','#5aa845'],['melon','수박',1000,'melon','#3fae4c','#1f6f35'],['pine','파인애플',2400,'pineapple','#ffc93c','#3f8f3f'],
['coffee','커피콩',6000,'berry','#9a4a2a','#3f7f3f'],['mango','망고',16000,'round','#ffb02e','#e2562a'],['dragonfruit','용과',45000,'round','#ff4fa0','#6fd05a'],
['starfruit','별열매',150000,'star','#ffe45c','#ff9ad5']]);
add('wood',[['oak','참나무 원목',10,'log','#a8693a','#e0b27a'],['pinew','소나무 원목',22,'log','#7f4f30','#d9a066'],['maple','단풍나무 원목',55,'log','#b5442e','#f0a070'],
['palm','야자나무 원목',60,'log','#b98a4e','#f0d49a'],['mangrove','맹그로브 원목',260,'log','#5a4a3a','#a88a6a'],['icepine','얼음솔 원목',1400,'log','#6a9cc0','#d9f2ff'],
['cactus','선인장 속살',7000,'log','#3f9a55','#b9f09a'],['ember','불꽃나무 원목',40000,'log','#3a2430','#ff7a3c']]);
add('mine',[['stone','돌',9,'ore','#9aa0ad','#6d7280'],['coal','석탄',24,'ore','#4a4658','#25222f'],['copper','구리 광석',60,'ore','#8d8494','#f08a4b'],
['iron','철 광석',160,'ore','#8d8494','#e3d3c8'],['silver','은 광석',380,'ore','#7d8496','#eaf4ff'],['gold','금 광석',950,'ore','#8d8494','#ffd23f'],
['amethyst','자수정',1200,'gem','#b667f0','#ecc9ff'],['sapphire','사파이어',5000,'gem','#3f7df0','#bfe0ff'],['ruby','루비',24000,'gem','#e8304f','#ffc0cc'],
['relic','고대 유물',30000,'idol','#d9a441','#6a4a2a'],['obsidian','흑요석',90000,'gem','#3a2f55','#9a80d0'],['diamond','다이아몬드',180000,'gem','#8ff0f5','#ffffff'],
['mithril','미스릴',400000,'ore','#5a5f88','#8affc8']]);
add('fish',[['minnow','피라미',9,'fish','#9fc7d9','#e9f6ff'],['crucian','붕어',18,'fish','#b59a5a','#efe0a8'],['carp','잉어',42,'fish','#e2723a','#ffe0b0'],['catfish','메기',95,'fish','#5a5a6a','#b8b8c8'],
['trout','산천어',220,'fish','#7fae8a','#ffb0a0'],['mackerel','고등어',60,'fish','#3f7fb5','#dff0ff'],['bream','도미',140,'fish','#f0708a','#ffe0e6'],['squid','오징어',190,'squid','#f0b0c0','#c06a8a'],
['tuna','참치',720,'fish','#2f4f8a','#cfdcf0'],['sunfish','개복치',2000,'round','#9ab0c8','#6a86a8'],['eel','장어',600,'eel','#4a5a3f','#a8b87a'],['piranha','피라냐',950,'fish','#4a7a6a','#f05a4a'],
['snakehead','가물치',2600,'eel','#5a4a3a','#b09a6a'],['smelt','빙어',2800,'fish','#c9ecff','#ffffff'],['salmon','연어',7000,'fish','#ff8a70','#ffd9cc'],['narwhal','수정고기',24000,'fish','#7fd0f0','#e8c8ff'],
['sandfish','모래무지',16000,'fish','#e0b86a','#fff0c0'],['goldcat','황금메기',70000,'fish','#ffc928','#fff3a8'],['lavaeel','용암장어',110000,'eel','#ff5a2a','#ffd23f'],['phoenixcarp','불사조잉어',600000,'fish','#ff3f5a','#ffe14d']]);
add('hunt',[['rabbitm','토끼고기',16,'meat','#f0a08a','#fff0e0'],['venison','사슴고기',42,'meat','#c8503f','#fff0e0'],['antler','사슴뿔',95,'horn','#d9b88a','#a8804a'],['porkm','멧돼지고기',80,'meat','#e0705a','#fff0e0'],
['foxfur','여우털',120,'hide','#f08a3c','#fff0e0'],['bearhide','곰가죽',520,'hide','#7a4a2f','#b07a50'],['jelly','슬라임 젤리',90,'jelly','#7ae07a','#d9ffd0'],['batwing','박쥐 날개',150,'wing','#6a4a8a','#a07ac0'],
['core','골렘 코어',2300,'core','#5ad0e0','#6a7080'],['crabm','게살',170,'meat','#ff7a5a','#fff0e0'],['ink','대왕문어 먹물',6500,'bottle','#3a2f55','#8a70c0'],['venom','독개구리 독',240,'bottle','#7ae04a','#d9ffb0'],
['snakeskin','뱀가죽',850,'hide','#6a9a3f','#c8e08a'],['crocskin','악어가죽',3200,'hide','#3f7a4a','#8ab86a'],['wolffur','늑대털',5400,'hide','#8a96aa','#e0e8f4'],['yetifur','설인털',32000,'hide','#d9ecff','#ffffff'],
['ivory','매머드 상아',65000,'horn','#fff3d9','#d9c09a'],['stinger','전갈 독침',25000,'horn','#b5442e','#5a2030'],['scale','사막도마뱀 비늘',42000,'scale','#e0a84a','#a86a2a'],['wormtooth','샌드웜 이빨',240000,'horn','#fff0d0','#c08a5a'],
['firetail','도롱뇽 불꽃',160000,'core','#ff7a2a','#ffd84d'],['magma','마그마 심장',420000,'core','#ff3f2a','#5a2a30'],['dragonscale','용비늘',5000000,'scale','#e02f4a','#8a1a3a']]);
// 목장: 가격, 생산품, 주기
const RANCH=[['hen','닭',250,'egg',20,'#fff','bird'],['duck','오리',900,'duckegg',25,'#ffe066','bird'],['sheep','양',5000,'wool',35,'#f6f0ea','sheep'],['cow','젖소',25000,'milk',40,'#fff','cow'],
['pig','돼지',200000,'truffle',50,'#ffa8b8','pig'],['alpaca','알파카',1.5e6,'alpwool',60,'#f0d9b5','alpaca'],['bee','꿀벌통',1e7,'royal',70,'#ffc93c','bee'],['unicorn','유니콘',1e8,'rainbow',90,'#fff','unicorn']]
.map(r=>({id:r[0],n:r[1],c:r[2],it:r[3],t:r[4]}));
add('ranch',[['egg','달걀',18,'egg','#fff3e0','#e8cda8'],['duckegg','오리알',52,'egg','#cfe8d8','#98c0a8'],['wool','양털',230,'cloth','#ffffff','#d9d0e0'],['milk','우유',850,'bottle','#ffffff','#d9ecff'],
['truffle','송로버섯',5200,'mush','#5a3f35','#9a7560'],['alpwool','알파카털',33000,'cloth','#f0d9b5','#c8a070'],['royal','로열젤리',210000,'jar','#ffb728','#fff0a0'],['rainbow','무지개 가루',1.7e6,'star','#ff8ad8','#8ae8ff']]);

// 제작법: id,이름,재료,가격배율,시간,레벨,아이콘,색,색
const RECIPES=[
['plank','판자',{oak:3},1.7,6,1,'box','#d9a066','#a8693a'],['flour','밀가루',{wheat:3},1.8,6,1,'sack','#fff3e0','#d9b88a'],['jerky','육포',{rabbitm:2},1.9,8,1,'meat','#8a3f2f','#d98a6a'],
['bread','빵',{flour:2,egg:1},1.9,10,2,'bread','#e0a050','#ffd9a0'],['fries','감자튀김',{potato:3},1.9,9,2,'plate','#ffd84d','#e8433f'],['grill','생선구이',{crucian:2,coal:1},2,10,2,'plate','#c98a4a','#fff'],
['chair','원목 의자',{plank:3,pinew:2},1.9,16,3,'box','#8f5a35','#f0c080'],['salad','샐러드',{cabbage:1,tomato:1,carrot:2},2,12,3,'plate','#7ad04f','#e8433f'],['cubar','구리 주괴',{copper:3},1.8,14,4,'ingot','#f08a4b','#ffc8a0'],
['popcorn','팝콘',{corn:3},1.9,12,4,'jar','#fff0b0','#e8433f'],['jam','딸기잼',{berry:3},2,16,5,'jar','#ff4d6d','#fff'],['stew','사냥꾼 스튜',{venison:2,porkm:1,potato:3},2.1,20,6,'plate','#a8502f','#ffd84d'],
['feib','철 주괴',{iron:3,coal:1},1.9,20,6,'ingot','#b8bccb','#f4f6ff'],['kimchi','김치',{cabbage:4,pepper:2},2.1,24,7,'jar','#e0302e','#8fd14f'],['coat','여우 코트',{foxfur:3,wool:1},2,26,8,'cloth','#f08a3c','#fff0e0'],
['sushi','모둠 초밥',{mackerel:2,bream:2,squid:1},2.1,24,8,'plate','#ff8a70','#fff'],['cheese','치즈',{milk:2},1.9,26,9,'cheese','#ffd84d','#e8a828'],['pie','호박파이',{pumpkin:2,flour:2,egg:2},2.2,28,10,'bread','#ff9430','#ffd9a0'],
['ring','은반지',{silver:3},2.1,30,11,'ring','#dfe8f8','#b667f0'],['pizza','피자',{flour:3,tomato:2,cheese:1},2.2,32,12,'plate','#ffcb4a','#e8433f'],['wine','와인',{grape:4},2.4,45,13,'bottle','#8a2050','#e07aa0'],
['neck','금 목걸이',{gold:3,amethyst:1},2.1,45,15,'ring','#ffd23f','#b667f0'],['can','참치 통조림',{tuna:3,feib:1},2.1,40,16,'can','#b8bccb','#3f7fb5'],['bag','악어백',{crocskin:2,snakeskin:1},2.2,50,18,'bag','#3f7a4a','#ffd23f'],
['eeldon','장어덮밥',{eel:3,wheat:5},2.2,45,19,'plate','#7a3f22','#fff'],['latte','카페라떼',{coffee:2,milk:2},2.2,40,21,'cup','#c98a5a','#fff'],['pasta','송로 파스타',{truffle:2,flour:4,cheese:1},2.3,55,23,'plate','#f0d070','#5a3f35'],
['tiara','사파이어 티아라',{sapphire:3,silver:4},2.2,60,25,'crown','#dfe8f8','#3f7df0'],['parka','설원 파카',{wolffur:3,alpwool:1},2.2,65,27,'cloth','#8ab0e0','#fff'],['smoked','훈제 연어',{salmon:3,icepine:1},2.3,60,28,'fish','#d0603f','#ffd0a0'],
['mjuice','망고 주스',{mango:3},2.3,60,30,'bottle','#ffb02e','#fff0a0'],['amulet','고대 부적',{relic:2,ruby:1},2.3,80,32,'idol','#ffd23f','#e8304f'],['pillar','상아 조각상',{ivory:2,gold:5},2.3,90,34,'idol','#fff3d9','#d9c09a'],
['elixir','불꽃 영약',{firetail:2,venom:5,royal:1},2.4,100,37,'bottle','#ff5a2a','#ffe14d'],['crown','다이아 왕관',{diamond:3,gold:10},2.4,120,40,'crown','#ffd23f','#8ff0f5'],['blade','미스릴 검',{mithril:3,obsidian:2,ember:2},2.5,150,43,'blade','#8affc8','#5a5f88'],
['starcake','별빛 케이크',{starfruit:3,rainbow:1},2.5,160,45,'cake','#ff9ad5','#ffe45c'],['darmor','용비늘 갑옷',{dragonscale:2,mithril:4},2.6,200,48,'armor','#e02f4a','#ffd23f']
].map(([id,n,inp,m,t,lv,ic,a,b])=>{const p=Math.round(Object.entries(inp).reduce((s,[k,q])=>s+I[k].p*q,0)*m);I[id]={id,n,p,cat:'craft',ic,a,b};return{id,n,inp,t,lv,p}});

// 채집 대상: 종류, 산출, 체력
const NODES={oak:['tree','oak',4,'참나무'],pinew:['tree','pinew',9,'소나무'],maple:['tree','maple',20,'단풍나무'],palm:['tree','palm',16,'야자나무'],mangrove:['tree','mangrove',55,'맹그로브'],icepine:['tree','icepine',190,'얼음솔'],cactus:['tree','cactus',600,'선인장'],ember:['tree','ember',2000,'불꽃나무'],
stone:['rock','stone',4,'바위'],coal:['rock','coal',8,'석탄층'],copper:['rock','copper',16,'구리 광맥'],iron:['rock','iron',38,'철 광맥'],silver:['rock','silver',85,'은 광맥'],gold:['rock','gold',180,'금 광맥'],amethyst:['rock','amethyst',150,'자수정 군락'],sapphire:['rock','sapphire',520,'사파이어 원석'],ruby:['rock','ruby',1500,'루비 원석'],relic:['rock','relic',1300,'묻힌 유물'],obsidian:['rock','obsidian',2800,'흑요석'],diamond:['rock','diamond',4600,'다이아 원석'],mithril:['rock','mithril',8000,'미스릴 광맥']};

// 사냥감: 이름,체력,공격,성향(f도망 n반격 a선공),속도,드롭[[id,확률]],그림
const MOBS={
rabbit:['토끼',5,0,'f',46,[['rabbitm',1]]],deer:['사슴',14,0,'f',52,[['venison',1],['antler',.35]]],fox:['여우',18,0,'f',56,[['foxfur',1]]],boar:['멧돼지',26,6,'n',44,[['porkm',1],['porkm',.4]]],bear:['곰',90,13,'n',40,[['bearhide',1],['bearhide',.3]]],
slime:['슬라임',22,5,'a',22,[['jelly',1],['jelly',.5]]],bat:['박쥐',30,7,'a',50,[['batwing',1]]],golem:['바위 골렘',300,20,'a',22,[['core',1]]],
crab:['꽃게',40,8,'n',30,[['crabm',1],['crabm',.5]]],octo:['대왕문어',850,26,'a',26,[['ink',1],['ink',.5]],1],
frog:['독개구리',90,14,'a',36,[['venom',1]]],snake:['늪뱀',170,20,'a',38,[['snakeskin',1]]],croc:['악어',430,34,'a',36,[['crocskin',1]]],
wolf:['설원 늑대',800,42,'a',50,[['wolffur',1]]],yeti:['설인',3400,64,'a',34,[['yetifur',1]]],mammoth:['매머드',6200,80,'n',30,[['ivory',1],['ivory',.5]],1],
scorpion:['왕전갈',3400,85,'a',38,[['stinger',1]]],lizard:['사막도마뱀',5600,95,'n',50,[['scale',1]]],worm:['샌드웜',24000,140,'a',32,[['wormtooth',1]],1],
salam:['불도롱뇽',17000,150,'a',42,[['firetail',1]]],magmag:['마그마 골렘',38000,210,'a',26,[['magma',1]]],dragon:['픽셀 드래곤',190000,340,'a',38,[['dragonscale',1],['dragonscale',.5]],1]};

// 지역 (3x3)
const REG=[
{n:'서리 설원',c:120000,base:'snow',nodes:{icepine:26,sapphire:12,stone:6},mobs:{wolf:6,yeti:3,mammoth:1},fish:{smelt:60,salmon:30,narwhal:8},d:'늑대와 매머드가 사는 얼음 땅. 사파이어가 묻혀 있어요.'},
{n:'돌산 광산',c:1500,base:'rock',nodes:{stone:16,coal:14,copper:14,iron:11,silver:8,gold:5},mobs:{slime:5,bat:4,golem:1},fish:null,d:'구리부터 금까지, 광물의 산지예요.'},
{n:'황금 사막',c:900000,base:'desert',nodes:{cactus:22,ruby:12,relic:9,gold:6},mobs:{scorpion:5,lizard:4,worm:1},fish:{sandfish:70,goldcat:14},d:'루비와 고대 유물, 그리고 모래 속의 샌드웜.'},
{n:'속삭임 숲',c:0,base:'forest',nodes:{oak:34,pinew:22,maple:9,stone:9},mobs:{rabbit:6,deer:4,fox:2,boar:3,bear:1},fish:{crucian:55,carp:30,catfish:12,trout:5},d:'첫 사냥터. 토끼와 사슴이 뛰놀고 나무가 울창해요.'},
{n:'픽셀 마을',c:0,base:'grass',nodes:{oak:5},mobs:{},fish:null,d:'시장과 가게, 그리고 당신의 사업이 모이는 곳.'},
{n:'용의 화산',c:8000000,base:'volcano',nodes:{ember:20,obsidian:12,diamond:9,mithril:6},mobs:{salam:5,magmag:3,dragon:1},fish:{lavaeel:80,phoenixcarp:9},d:'다이아몬드와 미스릴. 드래곤이 지키고 있어요.'},
{n:'안개 늪',c:20000,base:'swamp',nodes:{mangrove:26,amethyst:13,coal:5},mobs:{frog:5,snake:4,croc:3},fish:{eel:55,piranha:30,snakehead:10},d:'자수정과 악어가 숨은 축축한 땅.'},
{n:'햇살 농장',c:0,base:'grass',nodes:{oak:5},mobs:{},fish:{minnow:70,crucian:30},d:'밭과 목장. 씨앗을 심고 가축을 길러요.'},
{n:'산호 해변',c:700,base:'beach',nodes:{palm:20,stone:4},mobs:{crab:6,octo:1},fish:{mackerel:50,bream:28,squid:16,tuna:8,sunfish:2},d:'가장 다양한 물고기가 잡히는 바다.'}];

// 장비
const TIERS=['나무','돌','구리','철','은','금','사파이어','루비','다이아','미스릴'];
const TCOST=[0,150,900,5000,30000,200000,1.5e6,1e7,7e7,5e8], TMAT=[0,'stone','copper','iron','silver','gold','sapphire','ruby','diamond','mithril'];
const TIERC=['#b98a5a','#9aa0ad','#f08a4b','#d5d9e6','#eef4ff','#ffd23f','#4f8df5','#f0405f','#8ff0f5','#7affc0'];
const TOOLS={bow:['활','사냥 피해량','hunt'],axe:['도끼','벌목 위력','wood'],pick:['곡괭이','채광 위력','mine'],rod:['낚싯대','희귀 어종 확률과 어획량','fish'],hoe:['농기구','한 번에 돌보는 밭 범위','farm'],armor:['갑옷','최대 체력','hunt'],boots:['장화','이동 속도',''],pack:['가방','보관 칸 수','']};

// 사업
const BIZ=[['길거리 노점',200,2,'#e8505b','#ffe3c2','bread'],['동네 빵집',2000,12,'#f0a040','#fff0d9','bread'],['픽셀 카페',15000,70,'#8a5a3f','#ffe9cf','latte'],['해산물 식당',1e5,380,'#3f7fb5','#e6f4ff','sushi'],
['수제 공방',7e5,2100,'#5a9a5a','#f2ead0','chair'],['보석 상점',5e6,12000,'#8a4fc0','#f4e6ff','neck'],['별빛 호텔',4e7,75000,'#2f4f8a','#fff3d0','crown'],['놀이공원',3e8,450000,'#ff6fa0','#fff','rainbow'],
['영화 스튜디오',2.5e9,3e6,'#3a3048','#e8e0f0','popcorn'],['반도체 공장',2e10,2e7,'#3f8a8a','#e0f4f0','cubar'],['로켓 발사장',1.5e11,1.2e8,'#c0c8d8','#fff','mithril'],['시간 여행사',1.5e12,1e9,'#5a2fa0','#d9c8ff','starfruit']]
.map(r=>({n:r[0],c:r[1],i:r[2],roof:r[3],wall:r[4],ic:r[5]}));
const MILE=[10,25,50,100,150,200,300,400];
const WORK={farm:['농부',600,'#f2c14e'],wood:['나무꾼',800,'#4f9a3a'],mine:['광부',2500,'#6d7280'],fish:['어부',1800,'#3f7fb5'],hunt:['사냥꾼',3500,'#b5442e']};
const PETS=[['chick','병아리',3000,'이동 속도 +10%','spd',.1],['puppy','강아지',20000,'사냥 피해 +25%','hunt',.25],['kitten','고양이',90000,'물고기 판매가 +30%','fish',.3],['mole','두더지',5e5,'채광 위력 +35%','mine',.35],
['beaver','비버',5e5,'벌목 위력 +35%','wood',.35],['bunny','꽃토끼',4e6,'작물 성장 +30%','grow',.3],['panda','판다',5e7,'사업 수익 +25%','biz',.25],['baby','아기 용',2e9,'모든 판매가 +50%','all',.5]]
.map(r=>({id:r[0],n:r[1],c:r[2],d:r[3],k:r[4],v:r[5]}));
const STOCKS=[['두부로봇',120,.03],['고래항공',480,.02],['도토리전자',950,.025],['구름제과',60,.045],['번개바이오',2200,.06],['달빛게임즈',310,.04]];
const PERK=[['golden','황금 손','모든 판매가 +25%',1,20],['magnate','사업 수완','사업 수익 +30%',1,20],['strong','타고난 힘','사냥·채광·벌목 위력 +20%',1,15],['quick','빠른 발','이동 속도 +6%',1,6],['green','초록 손가락','작물 성장 +15%',1,10],
['fund','창업 자금','새 시대 시작 자금 10배씩 증가',2,6],['sleep','밤샘 직원','자리 비움 수익 +4시간',2,4],['wise','빠른 배움','숙련 경험치 +25%',1,12]];
const BLD=[['market','시장','#e8505b','#ffe9cf','carrot'],['smith','대장간','#5a5f78','#d8cfc8','feib'],['hall','시청','#3f7fb5','#fff6e0','crown'],['biz','부동산','#1fa189','#e6fff4','plank'],['seed','종묘상','#5aa845','#fff3d0','wheat'],['craft','작업장','#c96418','#ffe3c2','cubar'],
['work','인력사무소','#c9a028','#fff6d0','bag'],['ranch','목장상회','#b5442e','#ffe0d0','milk'],['stock','투자소','#4a3a7a','#e8e0ff','gold'],['pet','펫샵','#ff8ab0','#fff0f5','rabbitm']];
// 메인 퀘스트: 문구, 카운터, 목표, 보상, 길안내
const Q=[
['밭에 씨앗을 5번 심기','plant',5,40,'field'],['작물 10개 수확하기','harvest',10,80,'field'],['시장이나 출하 상자에서 물건 팔기','sell',1,100,'market'],['숲에서 토끼 2마리 사냥하기','k_rabbit',2,120,'forest'],['나무 5그루 베기','chop',5,150,'forest'],
['대장간에서 장비 1번 강화하기','up',1,200,'smith'],['부동산에서 첫 사업 열기','biz',1,250,'biz'],['산호 해변 개척하기 (지도)','reg8',1,300,'hall'],['물고기 5마리 낚기','fish',5,400,'beach'],['작업장에서 물건 3개 제작하기','craft',3,500,'craft'],
['돌산 광산 개척하기 (지도)','reg1',1,700,'hall'],['광맥 15개 캐기','mine',15,1000,'mine'],['가축 3마리 기르기','ranch',3,1200,'ranch'],['일꾼 1명 고용하기','work',1,1500,'work'],['멧돼지 5마리 사냥하기','k_boar',5,2000,'forest'],
['사업 레벨 합계 20 달성','biz',20,4000,'biz'],['납품 의뢰 3건 완료','order',3,6000,'hall'],['작물 150개 수확하기','harvest',150,8000,'field'],['곰 2마리 사냥하기','k_bear',2,12000,'forest'],['안개 늪 개척하기','reg6',1,2e4,'hall'],
['악어 5마리 사냥하기','k_croc',5,4e4,'swamp'],['바위 골렘 2기 쓰러뜨리기','k_golem',2,5e4,'mine'],['제작품 40개 만들기','craft',40,8e4,'craft'],['서리 설원 개척하기','reg0',1,1.5e5,'hall'],['설원 늑대 10마리 사냥하기','k_wolf',10,3e5,'snow'],
['일꾼 15명 고용하기','work',15,4e5,'work'],['대왕문어 잡기','k_octo',1,5e5,'beach'],['황금 사막 개척하기','reg2',1,1e6,'hall'],['매머드 2마리 사냥하기','k_mammoth',2,1.5e6,'snow'],['사업 레벨 합계 150 달성','biz',150,3e6,'biz'],
['고대 유물 터 10곳 발굴','n_relic',10,5e6,'desert'],['샌드웜 1마리 사냥하기','k_worm',1,8e6,'desert'],['용의 화산 개척하기','reg5',1,1.5e7,'hall'],['미스릴 광맥 8개 캐기','n_mithril',8,4e7,'volcano'],['픽셀 드래곤 쓰러뜨리기','k_dragon',1,2e8,'volcano'],
['사업 레벨 합계 500 달성','biz',500,1e9,'biz'],['새 시대 열기 (별)','era',1,1e4,'hall'],['드래곤 10마리 쓰러뜨리기','k_dragon',10,5e9,'volcano'],['시간 여행사 세우기','biz11',1,1e13,'biz']];
const ACH=[['harvest','수확왕',[20,200,1500,10000,60000]],['kill','사냥꾼',[10,80,500,2500,10000]],['fish','강태공',[10,60,300,1200,5000]],['mine','광맥 탐사가',[20,150,800,4000,15000]],['chop','벌목 장인',[20,150,800,4000,15000]],
['craft','제작 명장',[10,80,400,2000,8000]],['collect','목장지기',[30,300,2000,10000,50000]],['sell','장사꾼',[50,800,8000,60000,400000]],['earned','백만장자',[1e4,1e6,1e8,1e11,1e14]],['biz','사업가',[10,60,200,500,1200]],
['order','신용 1등급',[3,15,50,150,400]],['book','도감 수집가',[15,40,70,95,115]],['boss','거물 사냥',[1,8,30,100,300]],['era','시대의 개척자',[1,3,7,15,30]]];
const SEAS=['봄','여름','가을','겨울'];
const EVENTS=[['farm','풍년 축제','농산물 가격 2배'],['hunt','사냥 대회','사냥감 가격 2배'],['fish','어시장 특수','물고기 가격 2배'],['mine','골드러시','광물 가격 2배'],['wood','건축 붐','목재 가격 2배'],['craft','박람회 개최','가공품 가격 2배'],['biz','관광객 행렬','사업 수익 3배']];
