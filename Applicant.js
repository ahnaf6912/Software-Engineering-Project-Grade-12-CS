'use strict'
class Applicant extends Person{
  constructor(n, a, nat, we, e, d){
    super(n, a, nat)
    this.workExperience = we
    this.record = random() < 0.1
    this.education = e
    this.degree = d
    this.resume = this.createResume()
  }

  createResume(){
    return `###Applicant Resume###
    Name: ${this.name}
    Age: ${this.age}
    Nationality: ${this.nationality}
    Criminal Record: ${this.record ? "Yes":"No"}
    Work Experience" ${this.workExperience} years
    Graduated from: ${this.education}
    Degree: ${this.degree}`
  }
}