'use strict'

// A basic person with a name, age and nationality
class Person {
  constructor(n, a, nat) {
    this.name = n          // name
    this.age = a           // age
    this.nationality = nat // nationality
  }

  // Prints a short introduction
  introduceMyself() {
    print("My Name is " + this.name + ", I'm " + this.age + " years old and I'm from " + this.nationality)
  }
}
