'use strict'

// An employee is a person with a job and work stats
class Employee extends Person {
  // Can be made from an existing Person: new Employee(person, jobTitle)
  // or from scratch: new Employee(name, age, nationality, jobTitle)
  constructor(name, age, nationality, jobTitle, pay) {
    // if (typeof personOrName === "object") {
    //   // made from a Person (e.g. a hired Applicant)
    
    //   super(personOrName.name, personOrName.age, personOrName.nationality)
    //   this.jobTitle = ageOrJobTitle
    // }
    // else {
    //   // made from scratch
    //   super(personOrName, ageOrJobTitle, nationality)
    //   this.jobTitle = jobTitle
    //   this.pay = pay
    // }
    super(name, age, nationality)
    this.jobTitle = jobTitle
    this.pay = pay
    this.productivity = floor(random(11))  // random 0 to 10
    this.leaveStartedOn = null // the time the employee went for leave
  }

  // handle promotion
  handlePromotion(){
    this.pay = this.pay + 4
    this.productivity += 1
  }

  handleDemotion(){
    if (this.pay >= 5){
      this.pay = this.pay - 5
      this.productivity -= 1
    }
    else {
      this.pay = 0
    }
    
  }

  // handle leave
  acceptLeaveRequest(){
    this.leaveStartedOn =  new Date();
  }

  endLeave(){
    this.leaveStartedOn = null
  }

  // Gives the employee a task if they're not on leave or already busy
  assignTask() {
    if (millis() < this.leaveEnd) {
      print(`${this.name} is currently on leave`)
      return
    }
    if (this.taskAssigned === true) {
      print(`${this.name} already has a task assigned`)
      return
    }
    this.taskAssigned = true
    print(`${this.name} has been assigned a task`)
  }

  // Happiness goes down by 2
  denyPromotion() {
    this.happiness = max(0, this.happiness - 2)
    print(`${this.name} was denied a promotion, happiness dropped to ${this.happiness}`)
  }

  // Happiness goes down by 1.5
  ingnoreComplaint() {
    this.happiness = max(0, this.happiness - 1.5)
    print(`${this.name}'s complaint was ignored, happiness dropped to ${this.happiness}`)
  }

  // Happiness goes down by 1
  denyLeave() {
    this.happiness = max(0, this.happiness - 1)
    print(`${this.name}'s leave request was denied, happiness dropped to ${this.happiness}`)
  }

  // Happiness goes up by 2 (max 10)
  givePromotion() {
    this.happiness = min(10, this.happiness + 2)
    print(`${this.name} was promoted, happiness rose to ${this.happiness}`)
  }

  // Happiness goes up by 1.5 (max 10)
  addressComplaint() {
    this.happiness = min(10, this.happiness + 1.5)
    print(`${this.name}'s complaint was addressed, happiness rose to ${this.happiness}`)
  }

  // Happiness goes up by 1 and they go on leave for 60 seconds
  giveLeave() {
    this.happiness = min(10, this.happiness + 1)
    this.leaveEnd = millis() + 60000
    print(`${this.name}'s leave was approved, happiness rose to ${this.happiness}`)
  }

  // Happiness goes down by 1, productivity goes up by 1
  warn() {
    this.happiness = max(0, this.happiness - 1)
    this.productivity = min(10, this.productivity + 1)
    print(`${this.name} was warned, happiness dropped to ${this.happiness}`)
  }
}
