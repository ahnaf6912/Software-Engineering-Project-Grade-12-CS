'use strict'
class Employee extends Person{
  constructor(personOrName, ageOrJobTitle, nationality, jobTitle){
    if (typeof personOrName === "object"){
      super(personOrName.name, personOrName.age, personOrName.nationality)
      this.jobTitle = ageOrJobTitle
    }
    else {
      super(personOrName, ageOrJobTitle, nationality)
      this.jobTitle = jobTitle
    }
    this.happiness = round(random(11))
    this.productivity = round(random(11))
    this.performance = round(random(11))
    this.leaveEnd = 0
    this.taskAssigned = false
  }

  assignTask(){
    if (millis() < this.leaveEnd){
      print(`${this.name} is currently on leave`)
    }
    if (this.taskAssigned === true){
      print(`${this.name} already has a task assigned`)
    }
    this.taskAssigned = true
    print(`${this.name} has been assigned a task`)
  }

  getEmails(){
    let inbox = []
    if (this.happiness < 3){
      inbox.push({
        from: this.name,
        type: "Complaint",
        message: "I'm unhappy with the way things are, they need to improve or I will leave the company"
      })
    }
    if (this.performance > 9){
      inbox.push({
        from: this.name,
        type: "Promotion Request",
        message: "I believe I've been performing really well so I would like a promotion from my current position"
      })
    }
    if (random() < 0.2 || this.productivity < 4){
      inbox.push({
        from: this.name,
        type: "Leave Request",
        message: "I would like to ask for leave"
      })
    }
    return inbox
  }
  
  denyPromotion() {
    this.happiness = max(0, this.happiness - 2);
    print(`${this.name} was denied a promotion. Happiness dropped to ${this.happiness}.`);
  }

  ingnoreComplaint() {
    this.happiness = max(0, this.happiness - 1.5)
    print(`${this.name}'s complaint was ignored, happiness dropped to ${this.happiness}'`)
  }

  denyLeave() {
    this.happiness = max(0, this.happiness - 1)
    print(`${this.name}'s leave request was denied, happiness dropped to ${this.happiness}`)
  }

  givePromotion() {
    this.happiness = max(10, this.happiness + 2)
    print(`${this.name} was promoted, happiness rose to ${this.happiness}`)
  }

  addressComplaint() {
    this.happiness = max(10, this.happiness + 1.5)
    print(`${this.name}'s complaint was addressed, happiness rose to ${this.happiness}`)
  }

  giveLeave() {
    this.happiness = max(10, this.happiness + 1)
    this.leaveEnd = millis() + 60000
    print(`${this.name}'s leave was approved, happiness rose to ${this.happiness}`)
  }
}
