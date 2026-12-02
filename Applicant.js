'use strict'

// An applicant applying for a job
class Applicant extends Person {
  constructor(n, a, nat, we, e, d) {
    super(n, a, nat)                  // name, age, nationality
    this.workExperience = we          // years of experience
    this.record = random() < 0.1      // 10% chance of a criminal record
    this.education = e                // school
    this.degree = d                   // degree
    this.resume = this.createResume() // make the resume
  }

  // Returns the resume as text
  createResume() {
    return `
    \n    Name: ${this.name}\n
    Age: ${this.age}\n
    Nationality: ${this.nationality}\n
    Criminal Record: ${this.record ? "Yes" : "No"}\n
    Work Experience: ${this.workExperience} years\n
    Graduated from: ${this.education}\n
    Degree: ${this.degree}`
  }
}
