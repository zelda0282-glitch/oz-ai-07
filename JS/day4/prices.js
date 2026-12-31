const $ = s => document.querySelector(s)
let watchOnly = false, rows = [], busy = false, saved = new Set()
try { saved = new Set(JSON.parse(localStorage.getItem('watchlist') || '[]')) } catch {}
function draw() {
  const term = $('input').value.trim().toUpperCase()
  const filtered = rows.filter(x => x.symbol.includes(term) && (!watchOnly || saved.has(x.symbol)))
  $('#empty').textContent = filtered.length ? '' : '표시할 종목이 없습니다.'
  const list = document.createDocumentFragment()
  for (const {symbol,lastPrice,priceChangePercent} of filtered) {
    const tr = document.createElement('tr')
    tr.insertCell().textContent = symbol.slice(0,-4)
    tr.insertCell().textContent = Number(lastPrice).toLocaleString('en-US',{maximumFractionDigits:12})
    const change = tr.insertCell()
    change.textContent = Number(priceChangePercent).toFixed(2)+'%'
    change.className = priceChangePercent > 0 ? 'up' : priceChangePercent < 0 ? 'down' : ''
    const star = document.createElement('button')
    star.textContent = saved.has(symbol) ? '★' : '☆'
    star.setAttribute('aria-label',symbol+' 관심 종목')
    star.setAttribute('aria-pressed', saved.has(symbol))
    star.onclick = () => {
      if (saved.has(symbol)) saved.delete(symbol)
      else saved.add(symbol)
      try { localStorage.setItem('watchlist',JSON.stringify([...saved])) } catch { alert('브라우저 저장소를 사용할 수 없습니다.') }
      draw()
    }
    tr.insertCell().append(star)
    list.append(tr)
  }
  $('tbody').replaceChildren(list)
}
for (const id of ['all','watch']) $('#'+id).onclick = () => {
  watchOnly = id === 'watch'
  $('#all').setAttribute('aria-pressed',!watchOnly)
  $('#watch').setAttribute('aria-pressed',watchOnly)
  draw()
}
$('input').oninput = draw
async function refresh() {
  if (busy || document.hidden) return
  busy = true
  try {
    const response = await fetch('https://api4.binance.com/api/v3/ticker/24hr',{signal:AbortSignal.timeout(5000)})
    if (!response.ok) throw Error(String(response.status))
    rows = (await response.json()).filter(x=>x.symbol.endsWith('USDT')).sort((a,b)=>b.quoteVolume-a.quoteVolume)
    $('#status').textContent = '마지막 갱신 '+new Date().toLocaleTimeString()
    draw()
  } catch { $('#status').textContent = '갱신 실패 · 기존 시세는 최신 값이 아닙니다. 재시도 중' }
  finally { busy = false }
}
refresh()
setInterval(refresh,1000)
