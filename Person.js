'use strict'
class Person {
  // A basic person with a name, age and nationality
  constructor(n, a, nat,p){
    this.name = n
    this.age = a
    this.nationality = nat
    this.pay = p
  }
  // Prints a short introduction
  introduceMyself(){
    print("My Name is " + this.name + ", I'm " + this.age + " years old and I'm from " + this.nationality+ '.')
  }
  
}