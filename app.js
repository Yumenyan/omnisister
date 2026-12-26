const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const pics=["art/Bus.webp","art/Train.webp","art/Car.webp","art/Ship.webp","art/Plane.webp","art/Lift.webp","art/Util.webp"]
const data=[
['Bus','バス','#3562b5','#c8e2ff','大丈夫？　うん、待ってるよ。','穏やかで、姉妹の中でもいちばんの心配性です。全員そろったはずなのに、出発前にはもう一度、眼鏡を直して人数を数えます。リュックがいつも重いのは、誰かが忘れたときのために、折り畳み傘を二本入れているからです。',1,'「次で降りるよ」と起こす係です。たまに自分も隣で寝てしまいます。','M5 18h14V6q0-3-7-3T5 6zM5 7h14M5 13h14M8 15.5h.3m7.5 0h.3M7 18v3m10-3v3'],
['Train','トレイン','#397d53','#d0ebc5','ねえ、終点まで行ってみようよ！','思ったことがすぐ口に出る、底抜けに明るい自由人です。見慣れない行き先を見つけると、もうホームに向かっています。「一駅だけ」のつもりで県境を越えた日は、さすがにこっぴどく叱られました。',2,'どちらが先に着くか勝負を挑みます。寄り道をするので、めったに勝てません。','M5 14V6Q5 3 12 3T19 6V14Q19 17 16 17H8Q5 17 5 14ZM5 11H19M5 7H19M9 17L5 22M15 17L19 22M7 20H17M8 14h.2M16 14h.2'],
['Car','カー','#cc4146','#ffd2d0','よしっ、あたしが一番にやる！','勝負事にはいつでも本気で、難しいことほど真っ先に手を挙げます。失敗しても、ポニーテールを結び直したらもう一回。誰かが途中でくじけそうになると、ゴールしたあとでも迎えに戻ってきます。',5,'工具を渡そうと振り向く頃には、もう次の作業が終わっています。','M3 18v-6l3-7h12l3 7v6zM4 11h16M6 14h2m8 0h2M5 18v2m14-2v2'],
['Ship','シップ','#966344','#f5e7d8','まあ、次のお船もありますよ。','波を眺めているうちに、お茶がすっかり冷めてしまうようなお嬢様です。予定が変わっても細かいことは気にしません。船を一本逃したら、そのぶん長く港の猫と遊べると思っています。',4,'いつも急いでいるので、お茶を淹れて窓際の席を空けておきます。','M12 3v3M6 11V6h12v5M6 17l-3-5 9-3 9 3-3 5M12 10v7M2 20q2 2 5 0t5 0q2 2 5 0t5 0'],
['Plane','プレーン','#7852a7','#e5d6ff','集合は九時。出発が九時五分です。','小さなミスも見逃さない完璧主義者です。時計は秒まで合わせ、持ち物の確認は必ず二度。時間にルーズな相手が苦手で、遅刻の気配を察すると腕を組んだまま指先でリズムを刻み始めます。',3,'「もう着きます」がどこを指すのか、毎回地図を送ってもらっています。','M10 9V5q2-6 4 0v4l8 5v2l-8-2v5l3 2v1l-5-1-5 1v-1l3-2v-5l-8 2v-2z'],
['Lift','リフト','#996008','#ffe59a','あ、それならさっき終わったよ！','小柄で人懐っこく、仕事の段取りは姉妹随一です。みんなが作業の順番を相談している間に、運搬も点検も片付けも済ませてしまいます。本人いわく「ついでにやっただけ」だそうです。',6,'短いメモ一枚で通じ合える相手です。余った時間はふたりでおやつにします。','M3 3h18v18H3zM8 16V8l-3 3m3-3 3 3m5-3v8l-3-3m3 3 3-3'],
['Util','ユーティル','#62697a','#e6e8ee','うんうん。……で、まとめるとね。','猫耳フードをかぶって相づちを打っている、いつもの聞き役です。話がこんがらがったときだけ、すっとヘッドホンを外します。全員の希望を覚えているので、気がつけば毎回まとめ役に選ばれています。',0,'みんなの忘れ物を気にするBusのために、Bus自身の持ち物を確認します。','M10 2h4l.6 3 2 .9 2.6-1.4 2.3 3.4-2.1 2.3v3.6l2.1 2.3-2.3 3.4-2.6-1.4-2 .9-.6 3h-4l-.6-3-2-.9-2.6 1.4-2.3-3.4 2.1-2.3v-3.6L2.5 7.9l2.3-3.4 2.6 1.4 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0']]

const coords=[[0,1,-7],[0,4,-5],[2,0,-8],[-1,2,-5],[0,0,-3],[0,6,-9],[-1,2,-10]]
const style=i=>{let [x,y,t]=coords[i];return '--c:'+data[i][2]+';--bg:'+data[i][3]+';--x:'+(-72+x)+'%;--top:'+y+'%;--f:'+(-100+x)+'%;--y:'+t+'%'}
const icon=d=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
const photo=i=>'<img alt="" src="'+pics[i]+'" draggable="false">'
const face=i=>'<span class="face" style="'+style(i)+'">'+photo(i)+'</span>'
const html=fn=>data.map(([n],i)=>fn(n,i)).join('')
$('.cast').innerHTML=html((n,i)=>'<a href="#'+n+'" style="'+style(i)+'">'+photo(i)+'<span>'+icon(data[i][8])+n+'</span></a>')
$('.chooser').innerHTML=html((n,i)=>'<a href="#'+n+'" style="'+style(i)+'">'+face(i)+n+'</a>')
$('.lineup').innerHTML=html((n,i)=>'<button style="'+style(i)+'" data-pic="'+i+'">'+photo(i)+n+'</button>')
let active=0,slide=0
const motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
function enter(el){if(motion)el.animate([{opacity:.25,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:310})}
function select(i){
 active=i
 const [n,k,c,b,q,p,j,r,d]=data[i]
 $('.profile').style.cssText=style(i)
 $('.num').textContent='0'+(i+1)
 $('.figure img').src=pics[i]
 $('.figure img').alt=n+'の立ち絵'
 $('article').innerHTML='<div class="label">OMNI SISTERS　 /　 0'+(i+1)+'　OF　07</div><h3>'+icon(d)+n+'<small>'+k+'</small></h3><blockquote>「'+q+'」</blockquote><p>'+p+'</p><a class="relation" href="#'+data[j][0]+'" style="--o:'+data[j][2]+'">'+face(j)+'<span><b>'+data[j][0]+' との関係</b>'+r+'</span>'+icon('M4 12h16m-6-6 6 6-6 6')+'</a><div class="controls"><button aria-label="前の姉妹">'+icon('M20 12H4m6-6-6 6 6 6')+'</button><button aria-label="次の姉妹">'+icon('M4 12h16m-6-6 6 6-6 6')+'</button><a href="#gallery">全身イラスト一覧　↗</a></div>'
 $$('.controls button').forEach((el,t)=>el.onclick=()=>go(i+2*t-1,true))
 $$('.chooser a').forEach((el,t)=>el.setAttribute('aria-current',i===t))
 enter($('.figure'));enter($('article'))
}
function go(i,keep=false){i=(i+7)%7;history.pushState(null,'','#'+data[i][0]);select(i);if(!keep)$('.chooser').scrollIntoView()}
function route(){const i=data.findIndex(d=>'#'+d[0]===location.hash);if(i>=0){select(i);$('.chooser').scrollIntoView({behavior:'instant'})}}
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 const i=data.findIndex(d=>'#'+d[0]===a.hash)
 if(i>=0){e.preventDefault();go(i,!!a.closest('.chooser'))}})
select(0);route();window.addEventListener('hashchange',route)
const stories=[
['一駅だけ',[1,'ねえ、一駅だけ先まで行ってみない？'],[0,'いいけど……今日は本当に一駅だよ？'],[1,'うん！　あっ、ちょうど特急が来た！'],[0,'待って。その一駅、何キロあるの？']],
['集合五分前',[4,'Ship、今どこ？　もう集合の五分前よ。'],[3,'窓際のお席です。お茶、二つ頼んでおきましたよ。'],[4,'窓際って、どこの……'],[3,'ふふっ。後ろを向いてみてください。']],
['出番待ち',[2,'よーし！　荷物運びならあたしに任せて！'],[5,'それ、さっき全部上に運んだよ！'],[2,'えっ。じゃ、じゃあ、あたしは何を……'],[6,'三人分のアイス、買いに行こっか。']]]
function episode(i){
 $$('.episodes button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 $('.chat').innerHTML=stories[i].slice(1).map(([id,s])=>'<div style="'+style(id)+'"><a href="#'+data[id][0]+'" aria-label="'+data[id][0]+'">'+face(id)+'</a><p><b>'+data[id][0]+'</b>'+s+'</p></div>').join('')
 enter($('.chat'))
}
$('.episodes').innerHTML=stories.map(([name],i)=>'<button><span>EP. 0'+(i+1)+'</span>'+name+'</button>').join('')
$$('.episodes button').forEach((el,i)=>el.onclick=()=>episode(i));episode(0)
const dlg=$('dialog'),box=$('.canvas'),zoom=$('#plus')
function resize(big){box.classList.toggle('big',big);zoom.textContent=big?'縮小':'拡大';box.scrollTop=0;box.scrollLeft=(box.scrollWidth-box.clientWidth)/2}
function view(i){
 slide=(i+7)%7
 const n=data[slide][0]
 $('.viewer').style.cssText=style(slide)
 $('.canvas img').src=$('.bar a').href=pics[slide];$('.canvas img').alt=n
 $('.bar a').download=n+'.webp';$('.bar b').textContent=n
 if(!dlg.open)dlg.showModal();resize(false)
}
$('.close').onclick=()=>dlg.close()
dlg.onclick=e=>{if(e.target===dlg)dlg.close()}
$('.figure').onclick=$('#expand').onclick=()=>view(active)
$$('.lineup button').forEach((el,i)=>el.onclick=()=>view(i))
$$('.bar button').slice(0,2).forEach((el,i)=>el.onclick=()=>view(slide+2*i-1))
zoom.onclick=$('.canvas img').onclick=()=>resize(!box.classList.contains('big'))
document.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return
 const d=e.key==='ArrowRight'?1:-1
 if(dlg.open){if(!box.classList.contains('big'))view(slide+d)}
 else if($('.profile').getBoundingClientRect().top<innerHeight*.65&&$('.profile').getBoundingClientRect().bottom>innerHeight*.35)go(active+d,true)
})

