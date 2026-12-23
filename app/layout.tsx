import '@fontsource/noto-serif-kr/500.css'
import '@fontsource/noto-sans-kr/400.css'
import './style.css'
const title='홍천 열목어마을 | 홈페이지 디자인 시안', description='홍천 열목어마을의 체험, 농촌치유, 숙박과 마을상점을 둘러보고 여행을 준비하세요.'
export const metadata={robots:{index:false},title,description,openGraph:{title,description,locale:'ko_KR'}}
export default function Layout({children}:{children:React.ReactNode}){return <html lang="ko"><body>{children}</body></html>}
