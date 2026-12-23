const base='https://mgrbest.com'
export const phone='010-7431-9600'
export const urls={
 about:base+'/roma/sub/sub-01.html',vision:base+'/roma/sub/sub-06.html',experience:base+'/board/magazine/list.html?board_no=5',
 stay:base+'/board/gallery/read.html?no=9&board_no=8',rules:base+'/board/gallery/read.html?no=8&board_no=8',
 shop:base+'/product/list.html?cate_no=23',goods:base+'/product/list.html?cate_no=26',
 notice:base+'/board/free/list.html?board_no=1',news:base+'/board/free/list.html?board_no=2',
 map:base+'/roma/sub/sub-04.html',travel:base+'/board/gallery/read.html?no=7&board_no=8',
 privacy:base+'/member/privacy.html',account:base+'/myshop/index.html'}
export const nav:[string,string,[string,string][]][]=[
 ['마을소개','about',[['마을 이야기','#about'],['인사말',urls.about],['마을 비전',urls.vision]]],
 ['체험','experience',[['체험 둘러보기','#experience'],['프로그램 목록',urls.experience]]],
 ['농촌치유','healing',[['숲에서의 휴식','#healing'],['치유 프로그램',urls.experience]]],
 ['숙박','stay',[['숙소 소개','#stay'],['이용 안내',urls.rules],['숙박 예약',urls.stay]]],
 ['마을상점','shop',[['상점 소개','#shop'],['식품',urls.shop],['굿즈',urls.goods]]],
 ['커뮤니티','gallery',[['공지사항',urls.notice],['뉴스와 미디어',urls.news],['갤러리','#gallery']]],
 ['여행안내','guide',[['찾아오는 길',urls.map],['주변 관광지',urls.travel],['자주 묻는 질문','#faq']]]]
export const pictures={river:'햇살이 비치는 숲과 계곡',town:'산자락 마을 전경',night:'별이 가득한 마을의 밤',fish:'맑은 물속의 물고기',family:'계곡을 관찰하는 가족',farm:'텃밭에서 수확하는 모습',forest:'숲속의 물길',room:'창 너머로 산이 보이는 방',product:'곡물과 농산물'}
export type Pic=keyof typeof pictures
export const slides:Pic[]=['river','town','night']
export const stories:[string,string,string,string,Pic,string,string][]=[
 ['about','Our Story','물길 따라 만나는 열목어마을','강원특별자치도 홍천군 내면, 숲과 계곡 사이에 자리한 열목어마을의 이야기를 소개합니다.','fish','마을 이야기',urls.about],
 ['experience','Experience','자연을 가까이에서','삼봉자연휴양림 숲속체험부터 스카프 천연염색까지, 관심 있는 체험의 일정과 참여 방법을 살펴보세요.','family','체험 프로그램 보기',urls.experience],
 ['healing','Healing','숲의 속도로 걷는 시간','걸음을 늦추고 나뭇잎 사이로 흐르는 바람에 귀 기울여 보세요. 내면 치유프로그램과 싱잉볼 테라피를 소개합니다.','forest','치유 프로그램 찾아보기',urls.experience],
 ['stay','Stay','마을에서 보내는 하룻밤','함께 머물 인원에 맞는 숙소를 살펴보세요. 객실별 안내와 네이버 예약 링크를 확인할 수 있습니다.','room','숙소 소개 및 예약',urls.stay],
 ['shop','Local Shop','마을상점','마을상점의 식품과 굿즈를 둘러보세요. 기존 상점에 샘플 상품이 포함되어 있어 구매 전 판매 여부를 확인해 주세요.','product','식품 보기',urls.shop]]
