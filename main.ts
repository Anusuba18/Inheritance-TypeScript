import { Student } from "./Student";
import { Faculty } from "./Faculty";
import { Staff } from "./Staff";

// Student object
const student = new Student(
    "Suba",
    "Chennai",
    101,
    "Maths",
    92
);

student.displayAddress();
student.study();

console.log("----------------------");

// Faculty object
const faculty = new Faculty(
    "Dr. Balu",
    "Bangalore",
    "Computer Science"
);

faculty.displayAddress();
faculty.teach();

console.log("----------------------");

// Staff object
const staff = new Staff(
    "Sumathi",
    "Hyderabad",
    "Administration"
);

staff.displayAddress();
staff.work();
