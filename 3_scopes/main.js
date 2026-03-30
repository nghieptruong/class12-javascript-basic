let globalVar = 0; // global

{
    let x = 1;
    const y = 2;
    var z = 3;
    console.log(globalVar); // 0
}
// console.log(z); // 3 --> var vẫn truy cập dc
// console.log(x); // ReferenceError: x is not defined --> ko truy cập dc bien let x khi ra khỏi block-scope
// console.log(y); // ReferenceError: y is not defined --> ko truy cập dc bien const y khi ra khỏi block-scope

// var có phạm vi function scope
function sayHello() {
    let a = 1;
    const b = 2;
    var c = 3;
    console.log(globalVar);
}
// console.log(c); // ReferenceError: c is not defined --> var ko truy cap dc khi ra khoi function scope
// console.log(a); // ReferenceError: a is not defined --> let chỉ có phạm vi block-scope
// console.log(b); // ReferenceError: b is not defined --> const chỉ có phạm vi block-scope

sayHello();

import { calc } from "./script.js";

let result = calc(1, 2);
console.log(result)
