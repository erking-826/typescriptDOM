var Person = /** @class */ (function () {
    function Person(firstName, lastName) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    Person.prototype.getFullName = function () {
        return (this.firstName + " " + this.lastName);
    };
    return Person;
}());
var firstName = "";
while (null === firstName || 0 === firstName.length) {
    firstName = prompt("Enter your first name");
    console.log("firstName: " + firstName);
}
var lastName = "";
while (null === lastName || 0 === lastName.length) {
    lastName = prompt("Enter your last name");
    console.log("lastName: " + lastName);
}
var me = new Person(firstName, lastName);
alert("Hello, " + me.getFullName());
document.writeln("<b>This is " + me.getFullName() + "'s first Typescript program.</b> <hr />");
