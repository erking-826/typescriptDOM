class Person {
    firstName: string;
    lastName: string;
    constructor(firstName: string, lastName: string) {
        this.firstName = firstName;
        this.lastName = lastName;
    }
    get fullName(): string {
        return (this.firstName + " " + this.lastName);
    }
}

let firstName: string | null = "";
while (null === firstName || 0 === firstName.length) {
    firstName = prompt("Enter your first name");
    console.log("firstName: " + firstName);
}
let lastName: string | null = "";
while (null === lastName || 0 === lastName.length) {
   lastName = prompt("Enter your last name");
   console.log("lastName: " + lastName);
}

const me = new Person(firstName, lastName);

alert("Hello, " + me.fullName);
document.writeln("<b>This is " + me.fullName + "'s first Typescript program.</b> <hr />");

