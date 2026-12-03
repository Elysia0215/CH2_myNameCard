// 변수 선언
const name = "이수영";
const ageText = "17"; //문자열
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

// 회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day})`);

// #### 2단계. 나이 구분과 기본 요금

// - `Number(ageText)`를 `age`에 담고 두 변수의 `typeof`를 출력하세요.
// - `if / else if / else`로 `ageGroup`과 `baseFee`를 정하고 출력하세요.
// - `ageText`를 `"30"`, `"70"`으로 바꿔 성인 60,000원과 경로 30,000원을 확인한 후 반드시 `"17"`로 되돌리세요.

// **예상 출력**

// ```
// 회원: 이수영 / 나이: 17세 / 강좌: 수영기초 (토요일)
// string number
// 구분: 청소년 / 기본 요금: 40000원
// ```

//STEP2
const age = Number(ageText);
console.log(typeof age, typeof ageText);

// 기본가격
let baseFee = 40000;
let ageGroup = "성인";

if (age >= 65) {
  ageGroup = "경로";
  baseFee = 30000;
} else if (age >= 20) {
  ageGroup = "성인";
  baseFee = 60000;
} else {
  ageGroup = "청소년";
  baseFee = 40000;
}

console.log(`구분: ${ageGroup} / 기본: ${baseFee}원`);

//STEP 3 결과
// 수영기초 주말반 · 회원 → 월 수강료 35500원
let fee = 0;
let isWeekend = "";
switch (day) {
  case "토":
  case "일":
    fee = baseFee + 5000 - (isMember ? (baseFee + 5000) * 0.1 : 0);
    isWeekend = "주말";
    break;
  default:
    fee = baseFee - (isMember ? baseFee * 0.1 : 0);
    isWeekend = "평일";
}

// 할인 쿠폰 적용
fee -= isMember && hasCoupon ? 5000 : 0;
console.log(
  `${course} ${isWeekend}반 · ${isMember ? "회원" : "비회원"} → 월 수강료 ${fee}원`,
);
