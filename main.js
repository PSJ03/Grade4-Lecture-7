/* alert('Hello World!') // 알림창 출력
let reply = confirm('배경 이미지를 바꾸겠습니까?') // 확인 및 취소가 들어간 알림창 출력
console.log(reply)
document.writeln('배경이미지 변경 : ', reply, '<br>') // 웹문서 전체를 javascript로 다루려고 하려면 쓰이는 객체
let Name = prompt('당신의 이름은?', '박서진') // 입력창이 들어간 알림창 출력
console.log(Name) // F12의 console에서 입력한 값을 출력하는 객체
document.writeln('내 이름은 ', Name, '입니다.', '<br>')
document.writeln('내 이름은 ', '<h1>', Name, '</h1>', '입니다.', '<br>') */

// let sum = sum + 10
// let totalarea, total_area
// var currentYear = 2026

// let newYear
// newYear = 2030
// let currentYear = 2026
// currentYear = '2026년'

// const birthYear = 2000

// let isEmpty = true
// let data = new Date()
// console.log(typeof data)

// let season = ['봄', '여름', '가을', '겨울']
// console.log(season[1])
// let userNumber = prompt('숫자를 입력하세요')
// if (userNumber != null) {
//   userNumber % 3 == 0 ? alert('3의 배수 입니다') : alert('3의 배수가 아닙니다.')
// } else alert('입력이 취소되었습니다.')
// let n = prompt('숫자를 입력하세요')
// let msg = ''

// if (n != null) {
//   let nFact = 1
//   let i = 1
//   while (i <= n) {
//     nFact *= i
//     i++
//   }
//   msg = n + '!= ' + nFact
// } else msg = '값을 입력하지 않았습니다.'
// document.write(msg)

// let num3
// const PI = 3.14

// function addNumber() {
//   let num1 = 2
//   num1 = 5
//   let num2 = 3
//   let sum = num1 + num2
//   num3 = 10
//   alert('Result = ' + sum)
// }

// addNumber()

// 1. 기본적인 함수 선언
function addNumber1(num1, num2) {
  let sum = num1 + num2
  return sum
}

// 2. 함수명을 변수처럼 선언
let addNumber2 = function (num1, num2) {
  let sum = num1 + num2
  return sum
}

// 3. 화살표 함수
let addNumber3 = (num1, num2) => {
  let sum = num1 + num2
  return sum
}

let a = 10,
  b = 14
console.log(a + ' + ' + b + ' = ' + addNumber1(a, b))
console.log(a + ' + ' + b + ' = ' + addNumber2(a, b))
console.log(a + ' + ' + b + ' = ' + addNumber3(a, b))

// let result1 = addNumber(1, 2)
// let result2 = addNumber(4, 6)

// console.log(result1)
// console.log(result2)

function changeColor() {
  document.querySelector('p').style.color = '#f00'
  changeBtn.style.color = 'blue'
  changeBtn.style.backgroundColor = 'yellow'
}
// // 1.
// let changeBtn = document.querySelector('#change')
// changeBtn.onclick = changeColor

// // 2.
// document.querySelector('#change').onclick = changeColor

// 3.
document.querySelector('#change').onclick = function () {
  document.querySelector('p').style.color = '#f0f'
  document.querySelector('#change').style.color = 'blue'
  document.querySelector('#change').style.backgroundColor = 'yellow'
}
