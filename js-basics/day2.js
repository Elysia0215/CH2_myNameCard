//호이스팅(Hoisting)
// 함수가 밑에 있으면 호출이 안되서 미리 선언된거 처럼처리?



//  undefined; -> 끌어올림 해서 진행되서 오류 안남
console.log(a);
var a = "전역변수"; // 호출보다 뒤에 선언

// 2. let / const
let bb = 20;
console.log(bb); // ReferenceError(앞에 선언시)

// 3. function : 함수 전체가 호이스팅 된다. 정상 실행

getData();

function getData() {
  console.log("Data...");
}

// return; // return이 맨 밑에 있어야 함.

// 4. Arrow Function : Hosting 불가
const login = () => {
  console.log("로그인 성공");
};

login(); // error (위에선 아래에선 정상)

// 함수 Function

// const a = "전역변수";
/**
 * function 함수명 (파라메터명), ...)
  {

    return 반환값 ; // 보통 반환값있으면 프로시저, 없으면 펑션 인데 자바는따로 없음
  }
 */

function getWeatherData() {
  const b = "오늘 날씨";

  if (true) {
    const c = "if문 내에서 선언된 변수";
    console.log(b);
    console.log(c);
  }
}
getWeatherData();

// 함수 파라메터
// 1) 일반 함수식
function add(a, b) {
  let sum = a + b;
  return sum; // return a +b
}
let result = add(10, 20);
console.log(result);

console.log(add(5, 2));

//=============================================
// 1. 함수 표현식
// 2) 변수에 바로 함수 삽입

const sub = function (a, b) {
  return a - b;
};

console.log("뺄셈 연산 : 함수 표현식", sub(10, 5));

// 화살표 함수 (Arrow Function) // 람다랑 비슷

// 3) loo 방식?
//펑션, 리턴 중괄호, 지움 =>  생김(중괄호 대신)
const mul = (a, b) => a * b;
console.log("화살표 함수:", mul(5, 5));

// 기본값
console.clear();

function loginWithId(userId = "방문자") {
  // 설정 안되었을때 디폴트
  console.log(userId, "로그인 성공했습니다.");
}

loginWithId("zack");
loginWithId();

function divide(a, b) {
  // === 3개?
  if (b === 0) return null; //자바는 값 말고 타입도 비교해야된다?
  return a / b;
}

// ?? 앞에있는변수가 널이면 뒤에 꺼, 아니면 자기자신 출력
//널(null) 병합 연산자 ??
console.log(divide(10, 2) ?? "0으로 나눌 수 없습니다.");

// ==========================================
// 콜백 함수 (Callback Function)
// 함수를 파라메터로 전달

console.clear();

function repeat(time, action) {
  for (let i = 0; i < time; i++) {
    action(i);
  }
}

//refeat(5, 함수)
repeat(5, (n) => console.log(`${n}번째 실행`)) // for 매 바퀴 마지막에 실행.


// 윗버전은 바로 합쳐서 진행버전.
function actionFunc(n) {
  console.log(`${n}번째 실행`);
}

// repeat(10, actionFunc);
// actionFunc(10);

// 배열
console.clear();

// ===================
const fruits = ['사과', '바나나'];
console.log(fruits);

fruits.push('포도'); // Array에 마지막에 추가
console.log(fruits);
fruits.unshift('딸기'); //Array에 맨 앞에 추가
console.log(fruits);

console.log(fruits.length, fruits[2], fruits.at(-1))
// 접근: fruits[1] 또는 fruits.at(1) / 뒤에서 세면 fruits.at(-2)
// [] → -1을 "번호"가 아니라 "-1"이라는 키(이름)로 찾음 → 없으니까 undefined
// at() → 음수를 뒤에서부터 세는 번호로 계산 (length + 음수) → 접근 가능


// indexOf("값"): 값이 있는 위치(인덱스) 반환, 없으면 -1
// 파이썬 list.index()랑 비슷 (단, 파이썬은 없으면 에러, JS는 -1)
console.log(fruits.indexOf("사과")); // 0
console.log(fruits.indexOf("망고")); // -1 (없음)

// includes("값"): 있으면 true, 없으면 false
// 파이썬 "포도" in fruits 랑 같은 역할
console.log(fruits.includes("포도")); // true /false -> true


// slice(from, to) : 특정 영역을 짤라서 새로운 배열(from, to -1)로 반환
const copyArray = fruits.slice(1, 3); // (처음부터, 마지막-1) , 1,2만 출력
console.log(copyArray);

// =================================
// #region 
// 객체
console.clear();

const user = {
  name: '이재현',
  age: 30,
  skills: ['HTML', 'Javascript', 'DB']

};

// JSON.stringify(): 값(객체) → JSON 문자열 = 직렬화 (serialize)
// 저장하거나 서버로 보내려면 문자열로 바꿔야 해서 씀
const jsonStr = JSON.stringify(user); // JSON은 전부 대문자
console.log(typeof jsonStr, jsonStr); // string {"name":"...","age":...}

// JSON.parse(): JSON 문자열 → 값(객체) = 역직렬화 (deserialize)
// 받은 문자열을 다시 객체로 써야 할 때 씀
const backObj = JSON.parse(jsonStr);
console.log(typeof backObj, backObj.name, backObj.age, backObj.skills[0]); // object ...

return; // Node(.js 파일)에선 여기서 실행 중단 → 아래 코드 안 돌게 막는 용도

console.log(user.name, user.age, user.skills[0]);


// 없는 키 추가
user.email = 'myjeje@aaa.com';  // 추가
user.age = 28;                 // 수정
delete user.email;              // 삭제
console.log(user)

user.skills.push('TS'); // 객체 배열 속성에 추가


console.log(user.skills);


const products = [
  { name: '키보드', price: 3000, stock: 3 },
  { name: '마우스', price: 5000, stock: 0 },
  { name: '모니터', price: 3000, stock: 3 },
];

let total = 0;  //type 넘버
const soldOut = []; // 아직 안들어가서 any[] 로 타입 뜸

for (const p of products) {
  total += p.price * p.stock;
  if (p.stock === 0) soldOut.push(p.name);
}

console.log(`재고 금액 합계: ${total.toLocaleString()}원`);
console.log(`품절 상품 : ${soldOut}`);


//#endregion