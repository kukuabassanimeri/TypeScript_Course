//* String TypeScipts - store only textual data.
var message = 'Hello From TypeScript';
console.log(message);
//* String interpolation
var Fname = 'Nasra Cici';
var title = 'Web developer';
var profile = "I am ".concat(Fname, " with specilization in ").concat(title);
console.log(profile);
//* Number TypeScript - use for numbers (integers & decimal)
var productNumber = 100;
var productQuantity = 200;
var delivery = productNumber + productQuantity;
console.log(delivery);
//* Boolean TypeScripts - use for true or false values.
var isStudent = true;
console.log(isStudent);
//* Union TypeScript - use for variables that have more than one type.
var id;
id = 101;
id = 'ST101';
console.log(id);
//* Object TypeScripts - use for key-value pairs.
var employee;
employee = {
    firstName: 'Cici',
    lastName: 'Nasra',
    age: 23,
    title: 'Student'
};
console.log(employee);
var customer = {
    username: 'Cici',
    balance: 30000
};
console.log(customer);
//* TypeScript arrays - use to store multiple values of the same type.
var fruits = ['Mango', 'Orange', 'Banana', 'Pineapple', 'Apple'];
console.log(fruits);
