'use strict'
class Person {
  // A basic person with a name, age and nationality
  constructor(n, a, nat){
    this.name = n
    this.age = a
    this.nationality = nat
  }
  // Prints a short introduction
  introduceMyself(){
    print("My Name is " + this.name + ", I'm " + this.age + " years old and I'm from " + this.nationality+ '.')
  }
  
}
