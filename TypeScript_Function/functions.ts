//* Function to add two numbers
function addNums(num1: number, num2: number): number {
    return num1 + num2;
}

//* Call the function
let sum = addNums(10, 30);
console.log(sum);

//* Arrow function with Optional Paramters
let productNums = (a: number, b: number, c?: number): number => {
    if(typeof c !== 'undefined'){
        return a * b * c;
    }
    return a * b;
}
//* Call the function
let prodnums = productNums(3, 6);
console.log(prodnums);

//* Anonymous function to concatenate strings
let fullName = function (fname: string, lName: string): string {
    return `My name is ${fname} ${lName}.`
}
//* Call the function
let myName = fullName('Abass', 'Kuku');
console.log(myName);

//* Default parameters
let myDiscount = (price: number, discount: number = 0.5): number => {
    return price * (1 - discount);
}
//* Call the function
let myDis = myDiscount(100);
console.log(myDis);

//* Rest Paramter
function getTotal(...numbers: number[]): number {
    let total = 0;
    numbers.forEach((num) => total += num);
        return total;
}
//* Call the function
let gTotal = getTotal(10, 60);
console.log(gTotal);

//* Function overloading
function add(a: number, b: number): number;
function add(a: string, b: string): string;

function add(a: any, b: any): any {
    if(typeof a === 'number' && typeof b === 'number'){
        return a + b;
    }else if(typeof a === 'string' && typeof b === 'string'){
        return a + b;
    }
    throw new Error('Invalid argument provided');
}
//* function call
let summation = add(2, 4);
console.log(summation);

let mystring = add('JavaScript', ' TypeScript');
console.log(mystring);