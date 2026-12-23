'use client'
import {useState,useRef} from 'react'
import {nav,urls,phone,pictures,Pic,slides,stories} from './data'
function Icon({d}:{d:string}){return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d}/></svg>}
const arrow='M2 12h19m-7-7 7 7-7 7'
function Header(){
 const [open,set]=useState(false)
 return <header onKeyDown={e=>{if(e.key==='Escape')set(false)}}>
 <a href="#home" onClick={()=>set(false)}><img className="logo" src="/logo.svg" alt="홍천 열목어마을 홈"/></a>
 <nav className={open?'open':''} onClick={()=>set(false)}>{nav.map(([name,id,links])=><div key={id}><a href={'#'+id}>{name}</a><aside>{links.map(([n,url])=><a key={n} href={url}>{n}</a>)}</aside></div>)}</nav>
 <a className="reserve" href="#reserve" onClick={()=>set(false)}><Icon d="M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1"/>예약 문의</a>
 <button className="menu" aria-label="메뉴" aria-expanded={open} onClick={()=>set(!open)}><Icon d={open?'M4 4l16 16M4 20 20 4':'M2 5h20M2 12h20M2 19h20'}/></button></header>
}
function Hero(){
 const [i,set]=useState(0)
 return <section className="hero" id="home">
 <img key={i} fetchPriority="high" src={'/'+slides[i]+'.webp'} alt={pictures[slides[i]]}/>
 <div className="copy"><div className="label">Hongcheon, Korea</div>
 <h1>자연이 살아 숨 쉬는 곳,<br/>나를 되찾는 시간</h1>
 <a className="explore" href="#about">마을 둘러보기 <Icon d={arrow}/></a></div>
 <div className="controls flex items-center gap-3">
 {[-1,1].map(step=><button key={step} aria-label={step<0?'이전 풍경':'다음 풍경'} onClick={()=>set((i+step+3)%3)}><Icon d={step<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}/></button>)}
 <span aria-live="polite" className="ml-3">0{i+1}</span><div className="track"><div style={{width:(i+1)*100/3+'%'}}/></div>03</div>
 <a className="location" href={urls.map}><Icon d="M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0"/>강원특별자치도 홍천군 내면</a></section>
}
function Gallery(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [pic,set]=useState<Pic>('town')
 return <section id="gallery"><div className="label">Gallery</div><h2>마을 풍경</h2>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">{(['town','farm','river','night'] as Pic[]).map(p=><button key={p} onClick={()=>{set(p);dialog.current?.showModal()}}><img loading="lazy" src={'/'+p+'.webp'} alt={pictures[p]+' 확대'}/></button>)}</div>
 <dialog ref={dialog} aria-label="풍경 확대" onClick={()=>dialog.current?.close()}><img src={'/'+pic+'.webp'} alt={pictures[pic]}/><button>닫기 ×</button></dialog></section>
}
function Reservation(){
 const [text,set]=useState('')
 return <section id="reserve"><div className="label">Reservation</div><h2>예약 및 단체 문의</h2>
 <a className="link" href={urls.stay}>숙박 예약 안내 ↗</a><a className="link" href={'tel:'+phone}>숙박 문의 {phone}</a>
 <p>문의 내용을 작성해 복사한 뒤 기존 홈페이지의 문의 채널에서 전달해 주세요. 이곳에서는 접수되거나 예약이 확정되지 않습니다.</p>
 <form onChange={()=>set('')} onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget);set(f.get('kind')+' 문의드립니다. 희망일은 '+f.get('date')+', 인원은 '+f.get('count')+'명입니다. '+f.get('note'))}}>
 <select name="kind" aria-label="문의 종류"><option>체험</option><option>숙박</option><option>단체 방문</option></select>
 <input type="date" required name="date" aria-label="희망일" min={new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'})}/>
 <input required type="number" min="1" name="count" placeholder="인원(명)" aria-label="인원"/>
 <input name="note" placeholder="문의 내용" aria-label="문의 내용"/><button>문의 문구 만들기</button></form>
 {text&&<div role="status"><p>{text}</p><button className="link" onClick={async e=>{const el=e.currentTarget;try{await navigator.clipboard.writeText(text);el.innerText='복사 완료'}catch{el.innerText='위 문구를 직접 복사해 주세요'}}}>문구 복사</button><a className="link" href="https://mgrbest.com/">기존 홈페이지 ↗</a></div>}</section>
}
export default function Page(){return <><Header/><main><Hero/>
 {stories.map(([id,en,title,desc,pic,cta,url])=><section className="story" key={id} id={id}>
 <figure><img loading="lazy" src={'/'+pic+'.webp'} alt={pictures[pic]}/><figcaption>AI로 제작한 예시 이미지</figcaption></figure>
 <div><div className="label">{en}</div><h2>{title}</h2><p>{desc}</p><a className="link" href={url}>{cta} <Icon d={arrow}/></a>{id==='shop'&&<a className="link" href={urls.goods}>굿즈 보기 ↗</a>}</div></section>)}
 <Gallery/><section id="guide"><div className="label">Travel Guide</div><h2>방문 안내</h2>
 <a className="link" href={urls.map}>찾아오는 길 ↗</a><a className="link" href={urls.travel}>주변 관광지 ↗</a>
 <div id="faq"><details><summary>체험 일정은 어디서 확인하나요?</summary><a href={urls.experience}>체험 게시판에서 프로그램별 공지를 확인하세요. ↗</a></details>
 <details><summary>숙박 예약은 어떻게 하나요?</summary><a href={urls.rules}>네이버 플레이스 또는 전화로 예약할 수 있습니다. 이용 안내 보기 ↗</a></details></div></section>
 <Reservation/></main>
 <footer>홍천 열목어마을　·　강원특별자치도 홍천군 내면<div className="flex flex-wrap gap-5 my-6"><a href={urls.notice}>공지사항</a><a href={urls.account}>마이페이지</a><a href={urls.privacy}>개인정보처리방침</a></div><small>시안에 사용된 AI 이미지는 실제 마을, 객실 및 상품과 다를 수 있습니다.</small></footer></>}
