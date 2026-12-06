'use strict'
class Applicant extends Person{
  constructor(n, a, nat, we, e, d, pay){
    super(n, a, nat)
    this.workExperience = we // work experience 
    this.record = random() < 0.1 // 10% chance to have a criminal record
    this.education = e // university they graduated from
    this.degree = d // degree they hold
    this.resume = this.createResume() // formats resume
    this.pay = pay // requested pay
  }

  createResume(){
    return `
    \n    Name: ${this.name}\n
    Age: ${this.age}\n
    Nationality: ${this.nationality}\n
    Criminal Record: ${this.record ? "Yes":"No"}\n
    Work Experience: ${this.workExperience} years\n
    Graduated from: ${this.education}\n
    Degree: ${this.degree}\n
    Requested pay: ${this.pay}`
    
  }
}
