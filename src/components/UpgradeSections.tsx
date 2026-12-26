import React from 'react';
import faqsData from '../data/faqs.json';
const linkCls='text-emerald-400 hover:text-emerald-300 underline underline-offset-2';
export const SummaryField: React.FC=()=>(
<section aria-label="本章重點速覽" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-3">本章重點速覽：登山技巧怎麼練、爬山體力怎麼練</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山技巧怎麼練？先練短步、穩定落點與下坡控制，再練登山杖與負重行走。登山體能訓練怎麼做、爬山體力怎麼練？規律有氧打底，負重爬坡逐步增加，留恢復與高度適應，不一次操爆。</p>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4">登山體能不是挑戰極限，是保留餘裕：能穩定走完路線、負重後還能恢復、下坡不失控。高山與平地是不同環境，平地運動成績不能推估高山表現，可能會有高山反應。</p>
<ul className="space-y-2 text-sm text-slate-300 leading-relaxed mb-5">
<li>新手第一階段先做：規律有氧、負重爬坡、下坡控制、高度適應。</li>
<li>以最弱環節決定上限，不以最強隊員配速。</li>
<li>力不從心幾乎都是高山反應，不要硬撐。</li>
</ul>
<h3 className="font-bold text-slate-100 mb-3">領隊現場：高山不是平地</h3>
<div className="grid md:grid-cols-3 gap-4">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">忽略高山環境</h4><p className="text-sm text-slate-300 leading-relaxed">隊員最常高估自己，是忽略高山與平地是不同環境，可能會有高山反應。平地跑得快，不代表高山走得動。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">看一個月運動統計</h4><p className="text-sm text-slate-300 leading-relaxed">判斷一個人體能夠不夠上這條路線，我看一個月內的運動統計以及高度適應，不看他說自己以前多厲害。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-4"><h4 className="font-bold text-slate-100 mb-2">硬撐的後果</h4><p className="text-sm text-slate-300 leading-relaxed">體力不支硬撐，自己非常痛苦，拖累隊員，被救援甚至死亡。走不動原因不明皆以高山症論定，立即啟動專業救援。</p></div>
</div>
</div>
</section>);

export const LeaderField: React.FC=()=>(
<section aria-label="領隊現場" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl sm:text-2xl font-black text-slate-100 mb-3">領隊現場：體能看什麼訊號，誰最先崩</h2>
<p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-5">帶隊判斷一個人體能夠不夠上這條路線，看的不是平地跑多快，而是最近一個月的運動統計與高度適應。高山與平地是不同環境，平地成績不能推估高山表現；隊員最常高估自己，就是忽略高山環境、可能會有高山反應。</p>
<div className="grid md:grid-cols-2 gap-4 mb-5">
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5"><h3 className="font-bold text-slate-100 mb-2">體能看什麼訊號</h3><p className="text-sm text-slate-300 leading-relaxed">看身體、功能、精神三種變化：配速守不住、忽快忽慢、休息後回不來；步態變形、落點變亂、下坡開始失控；吃喝、換裝跟不上隊伍節奏；話變少、不回應，或跟平常明顯不一樣。濕、冷、不舒服領隊不一定看得出來，要隊員主動開口說——在它還小的時候說，處理成本最低。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5"><h3 className="font-bold text-slate-100 mb-2">誰最先崩</h3><p className="text-sm text-slate-300 leading-relaxed">最先崩的通常不是最慢的人，而是高估自己的人：拿平地成績推估高山、沒做高度適應就直接上、背太重捨不得放下、怕拖累隊伍或怕丟臉而不說不舒服。安全感不等於安全，為了安心多背、硬撐不說，都是把真正的安全換掉。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5"><h3 className="font-bold text-slate-100 mb-2">D0／D1 高度適應</h3><p className="text-sm text-slate-300 leading-relaxed">要有 D0，宿登山口附近做高度適應；D1 慢慢走再高度適應。高度適應是行程設計的一部分，不是到了山上再靠意志力補。症狀判讀與預防見<a className={linkCls} href="/chapter14/">高山症症狀與預防</a>，領隊現場處置見<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>。</p></div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5"><h3 className="font-bold text-slate-100 mb-2">全隊基準與拆隊</h3><p className="text-sm text-slate-300 leading-relaxed">全隊走在一起時，以最弱隊員為基準配速，不以最強隊員定節奏。最慢的速度差全隊太多時，必須拆隊並由專人陪同；通訊與照應責任在領隊，不外包給付費隊員。隊伍管理的完整分工見<a className={linkCls} href="/chapter08/">登山隊伍管理</a>。</p></div>
</div>
<div className="border border-amber-500/40 rounded-xl bg-amber-950/30 p-5 mb-5">
<h3 className="font-bold text-amber-200 mb-2">力不從心、走不動：行動規則不軟化</h3>
<p className="text-sm sm:text-base text-slate-200 leading-relaxed">只要有力不從心，幾乎都是高山反應；沒有頭痛也不能排除高山症。不管隊員真的或假的走不動、原因不明，皆以高山症論定，立即啟動專業救援並評估下撤——不分辨真假、不等當事人點頭，由領隊判斷。體力不支在醫學上也可能是脫水、低血糖、疲勞或失溫，但這些等救援啟動後再判別，不能拿來延誤救援。硬撐的後果是自己非常痛苦、拖累隊員，被救援甚至死亡。</p>
</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h3 className="font-bold text-slate-100 mb-2">負重稽查：上限依行程規定，起登前全面秤重</h3>
<p className="text-sm text-slate-300 leading-relaxed">重量上限不寫死固定數字，依行程天數、有沒有山屋與補給方式事先規定。出門前各系統分別秤、再秤總重——總重是穿在身上以外全部重量，包含水、胸前包與所有外掛。到了登山口，起登前領隊全面檢查、不是抽查，每位隊員重新秤總重，符合該行程規定才放行；超重現場重新打包，領隊逐項檢視、協助拿掉重複或只是安心的東西，保命用品必需由領隊確認後保留，不能為了湊數字刪掉。</p>
</div>
</div>
</section>);

const FAQS=faqsData as {q:string;a:string;links:{label:string;href:string}[]}[];
export const FaqAuthor: React.FC=()=>(
<section aria-label="常見問題與作者" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
<div className="rounded-2xl border border-slate-700/80 bg-slate-900/60 p-6 sm:p-8">
<h2 className="text-xl font-black text-slate-100 mb-4">登山體能與技巧常見問題</h2>
<div className="space-y-5 mb-8">{FAQS.map(f=>(<div key={f.q}><h3 className="font-bold text-slate-100 mb-1.5">{f.q}</h3><p className="text-sm text-slate-300 leading-relaxed">{f.a}{f.links.length>0&&<> 延伸閱讀：{f.links.map((l,i)=>(<span key={l.href}>{i>0&&'、'}<a className={linkCls} href={l.href}>{l.label}</a></span>))}。</>}</p></div>))}</div>
<div className="border border-slate-800 rounded-xl bg-slate-950/50 p-5">
<h2 className="text-lg font-bold text-slate-100 mb-3">作者與延伸閱讀</h2>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章由亞馬遜國家山岳協會領隊林裕彥整理，超過 10 年帶隊經驗，百岳不重複完登 3 次。山域嚮導專業人員證書：運動部全民運動署核發，證書編號 114TG040046，有效期限至民國 118 年 10 月 30 日。基本救命術（BLS）：中華民國紅十字會訓練認證。野外進階急救訓練（WAFA）：台灣野外地區緊急救護協會頒發，證書編號 WAFA115026，有效期限至民國 118 年 3 月 24 日。</p>
<p className="text-sm text-slate-300 leading-relaxed mb-3">本章參照官方來源包括國家公園署入園規定、警政署入山申請、中央氣象署氣象預報與消防署山域救援資訊。法規、路況與天氣請一律以主管機關最新公告為準。最後更新：2026 年 12 月 26 日，適用範圍：台灣中高海拔山區。</p>
<p className="text-sm text-slate-300 leading-relaxed">本章分工：體能與基本技巧在這裡，下坡完整走法看上下坡專章，隊伍節奏與拆隊看隊伍管理，高山症狀與處置看高山症兩章。延伸閱讀：<a className={linkCls} href="/intro">登山入門教學</a>、<a className={linkCls} href="/chapter08/">登山隊伍管理</a>、<a className={linkCls} href="/chapter14/">高山症症狀與預防</a>、<a className={linkCls} href="/chapter16/">登山行走技巧</a>、<a className={linkCls} href="/chapter27/">高度適應與高山反應</a>、<a className={linkCls} href="/chapter37/">上下坡技巧</a>、<a className={linkCls} href="/chapter40/">高山症怎麼辦</a>。</p>
</div>
</div>
</section>);
