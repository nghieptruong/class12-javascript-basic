// khai bao bien bang 3 tu khoa var, let, const

// var x = 1; // khai bao bien x va gan gia tri 
// var x = 2; // var cho phep ban khai bao lai bien cung ten
// console.log(x);

// var a; // khai bao bien
// a = 10; // gan gia tri

// var duoc phep truy cap truoc khi khai bao. gia tri mac dinh cua var la undefined
// console.log(b); // undefined
// var b = 12;

// let y = 2;
// let y = 3; // lỗi: ko cho phép bạn khai báo lại biến cùng tên
// y = 3; // gán lại giá trị
// console.log(y);

// let se bao loi neu chua khai bao ma goi su dung
// console.log(c); // Cannot access 'c' before initialization
// let c = 5;

// const z = 3;
// const z = 6; // lỗi: ko cho phép bạn khai báo lại biến cùng tên
// console.log(z);

// const y nhu let: se bao loi neu chua khai bao ma goi su dung
// console.log(d); // ReferenceError: Cannot access 'd' before initialization
// const d = 0;

// const là hằng số (giống final của java), ko cho phép gán lại giá trị
// const m = 1;
// m = 2; // lỗi TypeError: Assignment to constant variable. (ko cho phép thay đổi giá trị)
// console.log(m);

// let n;
// console.log(n); // undefined

// const o; // khai báo const mà ko khởi tạo giá trị ngay lập tức thì sẽ báo lỗi
