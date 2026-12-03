'use strict'
class Applicant extends Person{
  constructor(n, a, nat,p, we, e, d,pay){
    super(n, a, nat)
    this.workExperience = we
    this.record = random() < 0.1
    this.education = e
    this.degree = d
    this.resume = this.createResume()
    this.pay = pay
  }

  createResume(){
    return `
    \n    Name: ${this.name}\n
    Age: ${this.age}\n
    Nationality: ${this.nationality}\n
    Criminal Record: ${this.record ? "Yes":"No"}\n
    Work Experience" ${this.workExperience} years\n
    Graduated from: ${this.education}\n
    Degree: ${this.degree}\n
    Requested pay: ${this.pay}`
    
  }
}