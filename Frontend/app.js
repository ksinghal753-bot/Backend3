//OOPS concept in JS
//every key is repeating here
/*
const stu1= {
    name: "adam",
    age: 20,
    marks: 95
    getMarks: function() {
        return this.marks;
    },
};
const stu2= {
    name: "steve",
    age: 25,
    marks: 99
    getMarks: function() {
        return this.marks;
    },
};
const stu3= {
    name: "casey",
    age: 23,
    marks: 95
    getMarks: function() {
        return this.marks;
    },
};

//Object prototype
//we want sayHello function to be executed with every array object
let arr1 = [1,2,3]; 
let arr2 = [4,5,6];
arr1.sayHello = () => {
    console.log("Hello, I'm array");
};
arr2.sayHello = () => {
    console.log("Hello, I'm array");
};
*/

//Factory function
//better way to create multiple persons
/*function personMaker(name, age){
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`)
        },
    };
    return person;
}
*/

//New operator -> Constructors (it doesn't return anything & start with capital letter)
/*
function Person(name, age){
    this.name = name;
    this.age = age;
}
Person.prototype.talk = function() {
    console.log(`Hi, my name is ${this.name}`);
};

let p1 = new Person("adam", 20);
let p2 = new Person("steve", 25);
//p1.talk === p2.talk -> true, because talk is property of Person prototype
p1.talk(); //property of person prototype
p2.talk(); //property of person prototype
*/

//Class
/*
class Person {  
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, my name is ${this.name}`);
    }       
}

let p1 = new Person("adam", 20);
let p2 = new Person("steve", 25);
p1.talk();
p2.talk();
*/

//Inheritance
class Person {
    constructor(name, age) {
        console.log("Person class constructor");
        this.name = name;
        this.age = age;
    }
    talk() {
        console.log(`Hi, my name is ${this.name}`);
    }
}

class Student extends Person {
    constructor(name, age, marks){
        console.log("Student class constructor");
        super(name, age); //parent class constructor is being called
        this.marks = marks;
    }
}

class Teacher extends Person {
    constructor(name, age, subject){
        console.log("Teacher class constructor");
        super(name, age); //parent class constructor is being called
        this.subject = subject;
    }
}



