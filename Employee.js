'use strict'

// An employee is a person with a job and work stats
class Employee extends Person {
  // Can be made from an existing Person: new Employee(person, jobTitle)
  // or from scratch: new Employee(name, age, nationality, jobTitle)
  constructor(name, age, nationality, jobTitle, pay) {
    super(name, age, nationality)
    this.jobTitle = jobTitle // employee job title
    this.pay = pay // employee pay
    this.productivity = floor(random(11))  // random 0 to 10 // employee productivity
    this.leaveStartedOn = null // the time the employee went for leave
  }

  // handle promotion
  handlePromotion(){
    this.pay = this.pay + 4
    if (this.productivity < 10){
      this.productivity += 1
    }
    else {
      this.productivity = 10
    }
  }

  // handles demotion
  handleDemotion(){
    if (this.pay >= 5){
      this.pay = this.pay - 5
      if (this.productivity > 0){
        this.productivity -= 1
      }
      else {
        this.productivity = 0
      }
    }
    else {
      this.pay = 0
    }
  }

  // handles leave
  acceptLeaveRequest(){
    this.leaveStartedOn = new Date();
  }

  // ends an employees leave
  endLeave(){
    this.leaveStartedOn = null
  }
}
