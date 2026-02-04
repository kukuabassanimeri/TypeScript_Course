//* String TypeScipts - store only textual data.
let message: string = 'Hello From TypeScript';
console.log(message); 

//* String interpolation
let  Fname: string = 'Nasra Cici';
let title: string = 'Web developer';

let profile: string = `I am ${Fname} with specilization in ${title}`;
console.log(profile);

//* Number TypeScript - use for numbers (integers & decimal)
let productNumber: number = 100;
let productQuantity: number = 200;

let delivery: number = productNumber + productQuantity;
console.log(delivery);

//* Boolean TypeScripts - use for true or false values.
let isStudent: boolean = true;
console.log(isStudent);

//* Union TypeScript - use for variables that have more than one type.
let id: number | string;
id = 101;
id = 'ST101';
console.log(id);

//* Object TypeScripts - use for key-value pairs.
let employee: object;

employee = {
    firstName: 'Cici',
    lastName: 'Nasra',
    age: 23,
    title: 'Student'
};

console.log(employee)

//* object TypeScript.
let customer: { username: string; balance: number} = {
username: 'Cici',
balance: 30000
};

console.log(customer);

//* TypeScript arrays - use to store multiple values of the same type.
let fruits: string[] = ['Mango', 'Orange', 'Banana', 'Pineapple', 'Apple'];
console.log(fruits);