// = 1단계 회원 정보 출력
// 변수 선언
const name = "이수영";
const ageText = "17"; //문자열
const course = "수영기초";
const day = "토";
const isMember = true;
const hasCoupon = true;

console.log(
  `회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`,
); // 출력 폼 지정.

// ===== 2단계. 나이 구분과 기본 요금 =====
const age = Number(ageText); // 문자열->숫자로 변환하여 저장
console.log(typeof ageText, typeof age); // 자료형 확인 -> str -> num

let ageGroup; // 조건에 따라 값이 정해지니 let
let baseFee; // 기본요금

if (age <= 19) {
  //19세 이하면
  ageGroup = "청소년";
  baseFee = 40000;
} else if (age <= 64) {
  //20-64 (그전조건은 이미 if로 거름)
  ageGroup = "성인";
  baseFee = 60000;
} else {
  //나머지
  ageGroup = "경로";
  baseFee = 30000;
}

console.log(`구분: ${ageGroup} / 기본 요금: ${baseFee}원`); //`백틱

//3단계 주말반과 할인
let classType; //주말,평일
let extraFee; //추가 요금

switch (day) {
  case "토":
  case "일": //토일,한번에 같은 묶음 처리(case 두개가 아래 코드를 같이 씀)
    classType = "주말반";
    extraFee = 5000;
    break; // break 없으면 아래 default 까지 내려가서 값이 덮어 써짐-> case가 없으면 default 처리
  default: //그 외 요일 전부
    classType = "평일반";
    extraFee = 0;
}

let fee = baseFee + extraFee; // 규칙 1 -> + 2: 기본요금 + 추가요금 (계산식으로 바뀌니 let)

if (isMember) {
  fee = Math.round(fee * 0.9); // 규칙 3 회원이면 10% 할인 후 반올림
}

if (isMember && hasCoupon) {
  // 규칙4: 회원이면서, 쿠폰있음 5000원 할인
  fee -= 5000;
}

const memberLabel = isMember ? "회원" : "비회원"; //삼항 연산자 : 조건 '?' 참일때 ':' 거짓일때

console.log(`${course} ${classType} · ${memberLabel} → 월 수강료 ${fee}원`);

// 4단계 누적 수강료
// 1) for: 누적 금액 출력 1-6개월

let total = 0; // 매달 더해지니 let
for (let month = 1; month <= 6; month++) {
  // month: 1부터 시작해서 6까지 , 한번씩 돌때마다 1씩 증가.
  total += fee; // fee 누적
  console.log(`${month}개월: ${total}원`);
}

// 2) while: 누적 30만원 이상이 되는 첫 달 찾기

total = 0; // 다시 0원부터 시작 (let이라서 다시 지정 가능)
let months = 0; // 몇개월째인지 세는 변수

while (total < 300000) {
  //total이 30만원보다 작은 동안 계속 반복
  months++; // 1개월씩 증가
  total += fee; //누적
}

// 반복이 끝난 순간 = total이 처음으로 30만원 이상이 되었을 때

console.log(`${months}개월째에 누적 ${total}원으로 30만 원 이상이 됩니다.`);

// 5단계 수강생 명단을 배열로
// 이름, 나이 요일 회원여부, 쿠폰여부 순서로 배열

const members = [
  ["이수영", "17", "토", true, true],
  ["김칸트", "30", "화", true, false],
  ["박건강", "70", "일", false, true],
  ["최하늘", "45", "수", false, false],
  ["정우주", "abc", "월", false, false], // 잘못된 데이터 추가
];

const fees = []; //계산할 요금을 모을 빈 배열
let weekendCount = 0; // ! 주말반 수강생 수

console.log("=== 수강생별 월 수강료 ===");

for (const member of members) {
  //members에서 한명씩 꺼내 member에 담음
  const memberName = member[0]; // 0 , 이름
  const memberAge = Number(member[1]); // 1 , 나이
  const memberDay = member[2]; // 요일
  const memberIsMember = member[3]; // 회원여부
  const memberHasCoupon = member[4]; // 쿠폰여부

  // 예외 처리 : 나이가 숫자가 아니면 안내만 하고 해당 사람 건너뛰기
  if (Number.isNaN(memberAge)) {
    //abc일때 NanN(not a number로 나옴)
    console.log(`${memberName}: 나이를 확인해 주세요`);
    continue; // 여기 부터 아래 루프를 안하고 다음 사람으로 넘어감(반복문 건너뛰기)_ 즉 푸쉬도 안함.
  }

  // 규칙 1 : 연령별 기본 요금
  let memberFee;
  if (memberAge <= 19) {
    memberFee = 40000;
  } else if (memberAge <= 64) {
    memberFee = 60000;
  } else {
    memberFee = 30000;
  }

  // 규칙2 : 주말반 추가요금
  switch (memberDay) {
    case "토":
    case "일":
      memberFee += 5000;
      weekendCount++; // 회원여부 상관없이 주말반이면 +1
      break;
  }

  // 규칙3 : 회원의 10% 할인
  if (memberIsMember) {
    memberFee = Math.round(memberFee * 0.9);
  }

  // 규칙4 회원 + 쿠폰일때만 5000원 할인
  if (memberIsMember && memberHasCoupon) {
    memberFee -= 5000;
  }

  console.log(`${memberName}: ${memberFee}원`);
  fees.push(memberFee); // 계산한 요금을 fees 배열 끝에 추가
}

// 합계와 평균
let sum = 0;
for (const f of fees) {
  sum += f; //
}

const average = Math.round(sum / fees.length); // 평균 반올림

console.log(`수강생 ${fees.length}명 · 합계 ${sum}원 · 평균 ${average}원`);
console.log(`주말반 수강생: ${weekendCount}명`);
console.log(`합계(쉼표 표시): ${sum.toLocaleString("ko-KR")}원`);
// .toLocaleString("ko-KR") → 한국 형식으로 변환, 세 자리마다 쉼표 → "184,500" (문자열)
