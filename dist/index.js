"use strict";
class Person {
    constructor(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    getFullName() {
        return (this.firstName + " " + this.lastName);
    }
}
let firstName = "";
while (null === firstName || 0 === firstName.length) {
    firstName = prompt("Enter your first name");
    console.log("firstName: " + firstName);
}
let lastName = "";
while (null === lastName || 0 === lastName.length) {
    lastName = prompt("Enter your last name");
    console.log("lastName: " + lastName);
}
const me = new Person(firstName, lastName);
alert("Hello, " + me.getFullName());
document.writeln("<b>This is " + me.getFullName() + "'s first Typescript program.</b> <hr />");
