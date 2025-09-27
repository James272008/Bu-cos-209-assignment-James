// classes.js
export class Person {
  constructor(firstName, lastName, age = 0) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  celebrateBirthday() {
    this.age += 1;
    return `Happy ${this.age}th birthday, ${this.getFullName()}!`;
  }
}

export function demoClasses() {
  const p = new Person('Ada', 'Lovelace', 36);
  console.log('Person full name:', p.getFullName());
  console.log(p.celebrateBirthday());
}
