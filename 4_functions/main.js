const sayHi = function() {
  console.log("Hi there!");
};
sayHi();
console.log(sayHi); // [Function: sayHi]
console.log(typeof sayHi); // function

// khai bao arrow function
const sayHello = () => console.log("Say Hello!");
sayHello();

//truyen ham nhu 1 tham so
function calc(func) {
    return func();
}

function add() {
    return 1 + 2;
}

let result1 = calc(add);
console.log(result1);

let result2 = calc(() => 2 * 3);
console.log(result2);

// tra ket qua ve la function
function printInfo() {
    function inner() {
        console.log("Inner result");
    }
    return inner;
}
let x = printInfo(); // x = inner
console.log(x); // [Function: inner]
x(); // inner();