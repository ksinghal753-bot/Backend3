//OOPS concept in JS
//every key is repeating here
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

//Factory function
//better way to create multiple persons
function personMaker(name, age){
    const person = {
        name: name,
        age: age,
        talk() {
            console.log(`Hi, my name is ${this.name}`)
        },
    };
    return person;
}






