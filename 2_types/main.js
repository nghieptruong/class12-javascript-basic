let s1 = "Hello";
console.log(s1);
console.log(typeof s1); // string

let x = 1;
console.log(typeof x); // number

let y = 1.5;
console.log(typeof y); // number

let isActive = true;
console.log(typeof isActive); // boolean

let z;
console.log(typeof z); // undefined

let person = {
    firstname: "John",
    lastname: "Kenny",
    age: 30
}
console.log(person.firstname);
console.log(person.lastname);
console.log(person.age);
console.log(typeof person); // object

let arrayNumbers = [1, 2, 3];
console.log(typeof arrayNumbers); // object
console.log(arrayNumbers);
console.log(arrayNumbers.length); // 3

//first-class functions
// gan function cho bien

// khai bao function 
function sayHello() {
    console.log("Hello Javascript");
}
sayHello(); // goi function bang dấu ()

let k = sayHello; // biến k tham chiếu tới function
console.log(k); // [Function: sayHello]
console.log(typeof k); // function
//gọi k chạy
k(); // Hello Javascript
