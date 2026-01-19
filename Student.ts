import { Person } from "./Person";

export class Student extends Person {
    rollNumber: number;
    subject: string;
    marks: number;

    constructor(
        name: string,
        address: string,
        rollNumber: number,
        subject: string,
        marks: number
    ) {
        super(name, address); // calling parent constructor
        this.rollNumber = rollNumber;
        this.subject = subject;
        this.marks = marks;
    }

    study(): void {
        console.log("Student is studying");
    }

    displayAddress(): void {
        super.displayAddress(); // reuse parent logic
        console.log(`Roll Number: ${this.rollNumber}`);
        console.log(`Subject: ${this.subject}`);
        console.log(`Marks: ${this.marks}`);
    }
}
