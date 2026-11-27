'use strict'
class Person {
  constructor(n, a, nat){
    this.name = n
    this.age = a
    this.nationality = nat
    
  }
  introduceMyself(){
    print("My Name is " + this.name + ", I'm " + this.age + " years old and I'm from " + this.nationality)
  }
  
}