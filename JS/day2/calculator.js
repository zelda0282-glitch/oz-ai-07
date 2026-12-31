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
