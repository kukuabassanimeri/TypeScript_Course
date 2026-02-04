var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Person = /** @class */ (function () {
    //* Constructor function
    function Person(ssn, firstName, lastName) {
        this.ssn = ssn;
        this.firstName = firstName;
        this.lastName = lastName;
    }
    //* Method function
    Person.prototype.getFullName = function () {
        return "I am ".concat(this.firstName, " ").concat(this.lastName, " ").concat(this.ssn);
    };
    return Person;
}());
//* Create instance of object
var person = new Person('Cici', 'Nasra', 'TCS2309');
console.log(person.getFullName());
//* Private access modifier
var Employee = /** @class */ (function () {
    //* Create constructor function
    function Employee(idNumber, Salary, bankPin) {
        this.idNumber = idNumber;
        this.Salary = Salary;
        this.bankPin = bankPin;
    }
    //* Method to display employee details.
    Employee.prototype.getEmployeDetail = function () {
        return (this.idNumber);
    };
    return Employee;
}());
//* Create instance of Employee
var employee1 = new Employee(1234, 30000, 1243);
console.log(employee1.getEmployeDetail());
//* Private access modifier
var Student = /** @class */ (function () {
    //* Create constructor function
    function Student(admNumber, GPA, totalPoints, birthDate) {
        this.admNumber = admNumber;
        this.GPA = GPA;
        this.totalPoints = totalPoints;
        this.birthDate = birthDate;
    }
    //* Method to display employee details.
    Student.prototype.getStudentDetail = function () {
        return (this.GPA);
    };
    return Student;
}());
//* Class inheritance.
var Shape = /** @class */ (function () {
    //* Constructor function
    function Shape(color) {
        this.color = color;
    }
    //* Method to display the color
    Shape.prototype.displayColor = function () {
        return "The color of the shape is: ".concat(this.color);
    };
    return Shape;
}());
//* Create the child class
var Rectangle = /** @class */ (function (_super) {
    __extends(Rectangle, _super);
    function Rectangle(color, width, length) {
        var _this = _super.call(this, color) || this; //* Here we are only inheriting color from the parent class.
        _this.width = width;
        _this.length = length;
        return _this;
    }
    //* Method to calculate the area of rectangle.
    Rectangle.prototype.calculateArea = function () {
        return this.width * this.length;
    };
    //* Override the displayColor method from the parent class (Method overriding).
    Rectangle.prototype.displayColor = function () {
        return "The color of rectangle is: ".concat(this.color);
    };
    return Rectangle;
}(Shape));
//* Create instance of parent class
var shape1 = new Shape('Red');
console.log(shape1.displayColor());
//* Create the instance of child class
var rec1 = new Rectangle('Blue', 5, 10);
console.log(rec1.displayColor());
console.log(rec1.calculateArea());
//* Abstract class
var Staff = /** @class */ (function () {
    function Staff(fName, lName) {
        this.fName = fName;
        this.lName = lName;
    }
    Staff.prototype.getFullName = function () {
        return "I am ".concat(this.fName, " ").concat(this.lName);
    };
    //* Method to return salary
    Staff.prototype.compensationStatement = function () {
        return "".concat(this.getFullName(), " and I make ").concat(this.getSalary(), " a month.");
    };
    return Staff;
}());
//* Create child class
var FullTimeStaff = /** @class */ (function (_super) {
    __extends(FullTimeStaff, _super);
    function FullTimeStaff(fName, lName, salary) {
        var _this = _super.call(this, fName, lName) || this;
        _this.salary = salary;
        return _this;
    }
    //* Implement Abstract method from the parent class
    FullTimeStaff.prototype.getSalary = function () {
        return this.salary;
    };
    return FullTimeStaff;
}(Staff));
//* Create instance of fulltimestaff
var staff1 = new FullTimeStaff('Cici', 'Nasra', 200000);
console.log(staff1.getSalary());
console.log(staff1.compensationStatement());
;
//* Annotate function parameter with the interface name (object destructuring).
function getMyName(_a) {
    var firstName = _a.firstName, lastName = _a.lastName;
    return "I am ".concat(firstName, " ").concat(lastName);
}
;
//* Now declare the object
var parent1 = {
    firstName: 'Indi',
    lastName: 'John',
    age: 20,
    occupation: 'Farmer',
};
//* Pass the object to the function
var fullName = getMyName(parent1);
console.log(fullName);
