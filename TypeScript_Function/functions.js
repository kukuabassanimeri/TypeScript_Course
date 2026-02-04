//* Function to add two numbers
function addNums(num1, num2) {
    return num1 + num2;
}
//* Call the function
var sum = addNums(10, 30);
console.log(sum);
//* Arrow function with Optional Paramters
var productNums = function (a, b, c) {
    if (typeof c !== 'undefined') {
        return a * b * c;
    }
    return a * b;
};
//* Call the function
var prodnums = productNums(3, 6);
console.log(prodnums);
//* Anonymous function to concatenate strings
var fullName = function (fname, lName) {
    return "My name is ".concat(fname, " ").concat(lName, ".");
};
//* Call the function
var myName = fullName('Abass', 'Kuku');
console.log(myName);
//* Default parameters
var myDiscount = function (price, discount) {
    if (discount === void 0) { discount = 0.5; }
    return price * (1 - discount);
};
//* Call the function
var myDis = myDiscount(100);
console.log(myDis);
//* Rest Paramter
function getTotal() {
    var numbers = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        numbers[_i] = arguments[_i];
    }
    var total = 0;
    numbers.forEach(function (num) { return total += num; });
    return total;
}
//* Call the function
var gTotal = getTotal(10, 60);
console.log(gTotal);
function add(a, b) {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    else if (typeof a === 'string' && typeof b === 'string') {
        return a + b;
    }
    throw new Error('Invalid argument provided');
}
//* function call
var summation = add(2, 4);
console.log(summation);
var mystring = add('JavaScript', ' TypeScript');
console.log(mystring);
