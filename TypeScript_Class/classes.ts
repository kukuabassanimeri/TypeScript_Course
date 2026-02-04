class Person{
    ssn: string;
    firstName: string;
    lastName: string;

    //* Constructor function
    constructor(ssn: string, firstName: string, lastName: string){
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;

    }

    //* Method function
    getFullName(): string {
        return `I am ${this.firstName} ${this.lastName} ${this.ssn}`;
    }

}

//* Create instance of object
let person = new Person('Cici', 'Nasra', 'TCS2309');
console.log(person.getFullName())

//* Private access modifier
class Employee{
    private idNumber: number;
    private Salary: number;
    private bankPin: number;
    
    //* Create constructor function
    constructor(idNumber: number, Salary: number, bankPin: number){
        this.idNumber = idNumber;
        this.Salary = Salary;
        this.bankPin = bankPin;
    }

    //* Method to display employee details.
    getEmployeDetail(): number {
        return (this.idNumber) 
    }
}

//* Create instance of Employee
let employee1 = new Employee(1234, 30000, 1243);
console.log(employee1.getEmployeDetail());

//* Private access modifier
class Student{
    private admNumber: number;
    protected GPA: number;
    private totalPoints: number;

    //* Readonly property
    readonly birthDate: number;
    
    //* Create constructor function
    constructor(admNumber: number, GPA: number, totalPoints: number, birthDate: number){
        this.admNumber = admNumber;
        this.GPA = GPA;
        this.totalPoints = totalPoints;
        this.birthDate = birthDate;
        
    }

    //* Method to display employee details.
    getStudentDetail(): number {
        return (this.GPA) 
    }
}

//* Class inheritance.
class Shape{
    color: string;

    //* Constructor function
    constructor(color: string){
        this.color = color;
    }

    //* Method to display the color
    displayColor(): string {
        return `The color of the shape is: ${this.color}`;
    }
}

//* Create the child class
class Rectangle extends Shape {
    width: number;
    length: number;
    constructor(color: string, width: number, length: number){
        super(color); //* Here we are only inheriting color from the parent class.
        this.width = width;
        this.length = length;
    }

    //* Method to calculate the area of rectangle.
    calculateArea(): number {
        return this.width * this.length;
    }

    //* Override the displayColor method from the parent class (Method overriding).
    displayColor(): string {
        return `The color of rectangle is: ${this.color}`;
    }
}

//* Create instance of parent class
let shape1 = new Shape('Red');
console.log(shape1.displayColor())

//* Create the instance of child class
let rec1 = new Rectangle('Blue', 5, 10);
console.log(rec1.displayColor())
console.log(rec1.calculateArea())

//* Abstract class
abstract class Staff{
    private fName: string;
    private lName: string;

    constructor(fName: string, lName: string){
        this.fName = fName;
        this.lName = lName;
    }

    //* Abstract method
    abstract getSalary(): number;
    getFullName(): string {
        return `I am ${this.fName} ${this.lName}`;
    }

    //* Method to return salary
    compensationStatement(): string {
        return `${this.getFullName()} and I make ${this.getSalary()} a month.`;  
    }
}

//* Create child class
class FullTimeStaff extends Staff {
    private salary: number;
    constructor(fName: string, lName: string, salary: number){
        super(fName, lName);
        this.salary = salary;
    }

    //* Implement Abstract method from the parent class
    getSalary(): number {
        return this.salary;
    }
}

//* Create instance of fulltimestaff
let staff1 = new FullTimeStaff('Cici', 'Nasra', 200000);
console.log(staff1.getSalary())
console.log(staff1.compensationStatement())

//* Interface
interface Parent {
    firstName: string;
    lastName: string;
};

//* Annotate function parameter with the interface name (object destructuring).
function getMyName({ firstName, lastName }: Parent){
    return `I am ${firstName} ${lastName}`
};

//* Now declare the object
let parent1 = {
    firstName: 'Indi',
    lastName: 'John',
    age: 20,
    occupation: 'Farmer',
};

//* Pass the object to the function
let fullName = getMyName(parent1);
console.log(fullName);