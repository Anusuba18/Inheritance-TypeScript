import { Person } from "./Person";

export class Staff extends Person {
    workingField: string;

    constructor(name: string, address: string, workingField: string) {
        super(name, address);
        this.workingField = workingField;
    }

    work(): void {
        console.log("Staff is working");
    }

    displayAddress(): void {
        super.displayAddress();
        console.log(`Working Field: ${this.workingField}`);
    }
}
