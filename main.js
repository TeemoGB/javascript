// 함수 선언문
function foo() {
    console.log(`foo`);
}
foo();

// 함수 표현식
const foo2 = function() {
    console.log(`foo2`);
}
foo2();

// Function 생성자 함수
const foo3 = new Function("console.log('foo3')");
foo3();

// 화살표 함수 표현식
const foo4 = () => {
    console.log(`foo4`);
}
foo4(); 


// IIFE (즉시 실행 함수)
(function bar() {
    console.log(`bar`);
})();

// 재귀함수
function bar2(arg) {
    if (arg === 4) return;
    console.log(`bar2 arg : ${arg}`);

    bar2(++arg);
}
bar2(1);

// 중첩함수
function bar3(arg) {
    function bar4() {
        console.log(`bar4 arg : ${arg}`);
    }

    bar4();
}
bar3('bar3 run');

// 콜백함수
function bar5(arg) {
    arg();
}
bar5(() => {console.log(`bar5 run`);});