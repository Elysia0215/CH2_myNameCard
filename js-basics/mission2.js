// 5번 .요금 규칙을 함수로 나누기\

//호이스팅 -> 확인
//파일 맨 위, 즉 getBaseFee 선언보다 위에서 getBaseFee(17)을 호출해 출력하세요. 함수 선언문은 호이스팅되므로 정상 실행됩니다
console.log(`호이스팅 확인: ${getBaseFee(17)}원`);

//1) 함수 선언문
function getBaseFee(age) {
    //age가 숫자가 아니면 null
    if (Number.isNaN(age)) return null; //null은 요금을 못정한다라는 신호(0이 아닌)
    if (age <= 19) return 40000 // 해당은 빠져나감
    if (age <= 64) return 60000
    return 30000

};
// 2) 함수 표현식
const getWeekendFee = function (day) {
    switch (day) {
        case "토":
        case "일":
            return 5000; // 함수가 끝나기 때문에 break 안해도 됨.
        default:
            return 0;
    }
};

//3) 화살표 함수: 할인 적용
// hasCoupon만 디폴트값 지정(안넣었을때)
const applyDiscount = (fee, isMember, hasCoupon = false) => {
    if (!isMember) return fee;

    //쿠폰 있, 회원 - 5000 , 10%
    if (isMember && hasCoupon) return Math.round(fee * 0.9 - 5000)

    //쿠폰 없, 회원, 10% 
    else return Math.round(fee * 0.9);

}

function calcFee(ageText, day, isMember, hasCoupon) {
    const baseFee = getBaseFee(Number(ageText)); //규칙1, text -> number 변환
    if (baseFee == null) return null; //나이가 없거나 이상하면 null 전달
    //규칙 2 : 주말 + 평일추가
    const fee = baseFee + getWeekendFee(day);
    return applyDiscount(fee, isMember, hasCoupon); // 3,4최종 적용 반환


}

// 출력
console.log(`이수영: ${calcFee('17', '토', true, true)}원`);
console.log(`김칸트: ${calcFee("30", "화", true)}원`); // 4번째 값 생략가능. 기본값 false 적용
console.log(`정우주: ${calcFee("abc", "월", false, false) ?? "나이를 확인해 주세요"}`);
// calcFee가 null 주면 ?? 뒤 문장 출력-> 거를 용으로 만들어논 return null

// 6번 객체배열, 콜백 명단처리
console.log('=== 수강생 명단 ===');

// 1) 객체
const members = [
    { name: "이수영", ageText: "17", day: "토", isMember: true, hasCoupon: true },
    { name: "김칸트", ageText: "30", day: "화", isMember: true, hasCoupon: false },
    { name: "박건강", ageText: "70", day: "일", isMember: false, hasCoupon: true },
    { name: "최하늘", ageText: "45", day: "수", isMember: false, hasCoupon: false },
];

// 2 )push 맨뒤 , unshift 맨앞 추가
members.push({ name: '정우주', ageText: 'abc', day: '월', isMember: false, hasCoupon: false });
members.unshift({ name: '한바다', ageText: '8', day: '일', isMember: true, hasCoupon: false });

// #region

// 3) length 개수, [0] 첫번째, at(-1) 마지막
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);

// 4) 배열 + 콜백 받아서 한명씩 넘겨주는 함수
function forEachMember(list, action) {
    for (const m of list) {
        action(m); // 콜백에 한명씩 넘김
    }
}

const names = []; // 이름 모으기
const fees = []; // 요금 모으기

// 5) 콜백 화살표 함수로 바로 넘김, m에 한명씩 들어옴
forEachMember(members, (m) => {
    names.push(m.name); // 이름은 계산 상관없이 다 넣음

    const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon); // 5번 함수 재사용
    if (fee === null) {
        console.log(`${m.name}: 나이를 확인해 주세요`);
        return; // 콜백만 끝내고 다음 사람으로 (continue 같은 역할)
    }

    fees.push(fee);
    console.log(`${m.name}: ${fee}원`);
});

// 6) 합계, 평균 -> 쉼표 넣기
let sum = 0;
for (const f of fees) {
    sum += f;
}
const average = Math.round(sum / fees.length); // 계산된 5명 기준
console.log(`계산 완료 ${fees.length}명 · 합계 ${sum.toLocaleString('ko-KR')}원 · 평균 ${average.toLocaleString('ko-KR')}원`);

// 7) includes 있는지 t/f, indexOf 위치 (없으면 -1)
console.log(`박건강 등록 여부: ${names.includes('박건강')} / 최하늘 위치: ${names.indexOf('최하늘')} / 강하늘 위치: ${names.indexOf('강하늘')}`);

// 8) slice(1, 5) 1~4번만 자르기 -> 한바다, 정우주 빠짐
console.log(`기존 수강생: ${names.slice(1, 5)}`); // 배열 넣으면 쉼표로 이어져서 나옴


// 7번 센터 정보 객체, JSON 저장
console.log('=== 센터 정보 JSON ===');

const center = {
    name: 'KANT 체육센터',
    phone: '02-123-4567',
    courses: ['수영기초', '아쿠아로빅'],
    memo: '임시 메모',
};

center.phone = '02-765-4321'; // 1) 수정
delete center.memo; // 2) 삭제
center.openTime = '06:00'; // 3) 추가, 없는 키 넣으면 새로 생김
center.courses.push('필라테스'); // 4) 배열에 추가
center.monthlyTotal = sum; // 5) 6번 합계 넣기

// 6) 객체 -> 문자열 (직렬화)
const json = JSON.stringify(center);
console.log(json);

// 7) 문자열 -> 객체 (역직렬화)
const saved = JSON.parse(json);
console.log(typeof json, typeof saved); // string object

// 8) saved에서 꺼내서 한줄 출력
console.log(`${saved.name} · 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) · 이번 달 수강료 ${saved.monthlyTotal.toLocaleString('ko-KR')}원`);

//#endregion