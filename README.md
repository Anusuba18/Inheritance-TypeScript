Inheritance using TypeScript
Description:
This project demonstrates hierarchical inheritance in TypeScript using ES modules. A base class Person was created to store common attributes such as name and address, along with a method displayAddress().
Three subclasses — Student, Faculty, and Staff — inherit from the Person class. Each subclass is implemented in a separate .ts file and imported using TypeScript module syntax. The super() keyword is used in subclass constructors to initialize parent class properties.
Method overriding is implemented by redefining displayAddress() in each subclass while invoking the parent method using super.displayAddress() to ensure code reusability.
Each subclass also contains its own specific method: study(), teach(), and work() respectively.
The project is executed using ts-node, and the configuration supports modern TypeScript module resolution. This implementation showcases object-oriented principles such as inheritance, polymorphism, and code reusability.

Installation Process
Step 1: Install Node.js
After installation, the setup was verified using:

node -v
npm -v

Step 2: Install TypeScript and ts-node
TypeScript and ts-node were installed globally using npm:

npm install -g typescript ts-node

Installation was verified using:

tsc -v
ts-node -v

Step 3: Create Project Folder

mkdir inheritance
cd inheritance

Step 4: Initialize the Project

npm init -y

A TypeScript configuration file was generated:

tsc --init

Step 5: Execute the Program

ts-node main.ts
