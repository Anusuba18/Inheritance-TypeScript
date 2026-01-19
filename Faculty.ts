import { Person } from "./Person";

export class Faculty extends Person {
    teachingSubject: string;

    constructor(name: string, address: string, teachingSubject: string) {
        super(name, address);
        this.teachingSubject = teachingSubject;
    }

    teach(): void {
        console.log("Faculty is teaching");
    }

    displayAddress(): void {
        super.displayAddress();
        console.log(`Teaching Subject: ${this.teachingSubject}`);
    }
}
