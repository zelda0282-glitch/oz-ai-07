// 숫자 → 곱셈과 나눗셈 → 덧셈과 뺄셈 순으로 해석한다.
function calculate(input) {
  let rest = input.trim()
  function take(pattern) {
    const match = rest.match(pattern)
    if (!match) return ''
    rest = rest.slice(match[0].length).trimStart()
    return match[0]
  }
  function number() {
    const value = take(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i)
    if (!value) throw Error('숫자를 확인하세요')
    return Number(value)
  }
  function product() {
    let value = number(), op
    while ((op = take(/^[*/]/))) {
      const right = number()
      if (op === '/' && right === 0) throw Error('0으로 나눌 수 없습니다')
      value = op === '*' ? value * right : value / right
    }
    return value
  }
  let total = product(), op
  while ((op = take(/^[+-]/))) {
    const term = product()
    total += op === '+' ? term : -term
  }
  if (rest || !Number.isFinite(total)) throw Error('계산식을 확인하세요')
  return Number(total.toPrecision(14))
}
const keys = document.querySelector('#keys'), display = document.querySelector('output')
let active = true, expr = '', finished = false
for (const label of ['ON/OFF','C','⌫','/','7','8','9','*','4','5','6','-','1','2','3','+','0','.','=']) {
  const button = document.createElement('button')
  button.textContent = label
  keys.append(button)
}
function press(k) {
  if (k === 'ON/OFF') { active = !active; expr = '' }
  if (!active) { display.textContent = 'OFF'; return }
  if (k === 'C') expr = ''
  if (k === '⌫') expr = expr.slice(0,-1)
  if (k === '=' && expr) {
    try { expr = String(calculate(expr)) }
    catch (err) { expr = ''; display.textContent = err.message; return }
  } else if (/^[0-9.*/+\-]$/.test(k)) {
    if (finished && /[0-9.]/.test(k)) expr = ''
    expr += k
  }
  finished = k === '='
  display.textContent = expr || '0'
  display.scrollLeft = display.scrollWidth
}
keys.addEventListener('click', e => { if (e.target.matches('button')) press(e.target.textContent) })
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'Enter' && e.target.matches('button') && e.target.matches(':focus-visible')) return
  const k = ({Enter:'=',Backspace:'⌫',Escape:'C'})[e.key] || e.key
  if (/^[0-9.*/+\-=⌫C]$/.test(k)) { e.preventDefault(); press(k) }
})
