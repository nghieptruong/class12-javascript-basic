let arrayNumbers = [1, 2, 3]
// let x = arrayNumbers[0]; // 1
// let y = arrayNumbers[1]; // 2
// let z = arrayNumbers[2]; // 3

let [x, y, z] = arrayNumbers;
console.log(x);
console.log(y);
console.log(z);

const person = {
    firstname: "John",
    lastname: "Kenny",
    age: 30
}
// let fname = person.firstname;
// let lname = person.lastname;
// let age = person.age;

let {firstname, lastname, age} = person
console.log(firstname, lastname, age);

const user = {
  id: 1,
  info: {
    name: "John",
    address: {
      city: "Hanoi",
      zip: 100000
    }
  }
};
// let { id } = user;
// console.log(id);

// let { info } = user;
// console.log(info);

// let { name } = info;
// console.log(name);

let {
    info: {
        name,
        address
    }
} = user
console.log(name);
console.log(address);
