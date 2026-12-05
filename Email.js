'use strict';

class Email {
  constructor(employee, currentType) {
    this.companiesList = ["NovaTech", "BlueLeaf", "OrbitLog", "PixForge",'Scinote','Halcyon','Zentri','GridBlox'];
    this.issuesList = ["the broken coffee machine", "too much overtime", "a rude coworker", "the noisy office", "low pay",'a broken fingernail'];
    this.employee = employee
    this.currentType = "";        // type of the email that is open right now
    this.currentEmployee = null;  // employee who sent it
    this.currentCompany = "";     // company, for partnership emails
    this.numEmailsDaily = 5;      // how many emails per day
    this.emailsToday = 0;         // how many have been sent today
    this.partnerships = 0;        // count of accepted partnership offers
    this.name = employee.name          // 
    this.emailaddress = `${this.name}@HR.com`;   // email address
    this.currentType = currentType; //random(this.emailTypes);   // random type of email
    this.company = random(this.companiesList); // random company name
    this.issue = random(this.issuesList); // random issue
  }

  // Call at the start of each day
  newDay() {
    this.emailsToday = 0;
  }

  // Picks a random employee and email type, returns the email as a string
  getEmailBody() {
    this.currentEmployee = this.name;
    return this.createEmail(this.currentType, this.employee);
  }

  // Builds the email text
  createEmail(type, employee) {
    if (type === "Leave Request") {
      return `Subject: Leave Request\nFrom: ${this.name}\n\nHi Boss, I would like to request some time off.`;
    }
    if (type === "Promotion") {
      return `Subject: Promotion\nFrom: ${this.name}\n\nHi Boss, I believe I've been performing really well as \n${employee.jobTitle}, so I would like to ask for a promotion.`;
    }
    if (type === "Complaint") {
      return `Subject: Complaint\nFrom: ${this.name}\n\nHi Boss, I would like to complain about \n${this.issue}.`;
    }
    if (type === "qhwuu") {
      return `Subject: qhwuu\nFrom: ${this.name}\n\nIMMMA telL Yuo thAt yuer duh woRst BOSs i HaVE,\n U wOn't GEt ofF mY ASs FoR nOT dOINg worK, \nI hOpe U .....`;
    }
    // Partnership (comes from a company, not an employee)
    
    return `Subject: Partnership\nFrom: ${this.company}\n\nHello, we would love to partner with your company.`;
  }
}
