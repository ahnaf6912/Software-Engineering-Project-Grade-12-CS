'use strict';

class Email {
  constructor(employee) {
    this.emailTypes = ["Leave Request", "Drunk", "Partnership", "Complaint", "Promotion Request"];
    this.companiesList = ["NovaTech", "BlueLeaf", "OrbitLog", "PixForge"];
    this.issuesList = ["the broken coffee machine", "too much overtime", "a rude coworker", "the noisy office", "low pay"];

    this.currentEmployee = employee;                      // the Employee who sent this email
    this.name = employee.name;                            // their name
    this.emailaddress = `${this.name}@HR.com`;            // their email address
    this.currentType = random(this.emailTypes);           // random email type
    this.currentCompany = random(this.companiesList);     // company, for partnership emails
    this.issue = random(this.issuesList);                 // issue, for complaints
    this.partnerships = 0;                                // count of accepted partnership offers
  }

  // Returns the email as a string
  nextEmail() {
    if (this.currentType === "") return "No new emails.";
    return this.createEmail(this.currentType, this.currentEmployee);
  }

  // Builds the email text
  createEmail(type, employee) {
    if (type === "Leave Request") {
      return `Subject: Leave Request\nFrom: ${this.name}\n\nHi Boss, I would like to request some time off.`;
    }
    if (type === "Promotion Request") {
      return `Subject: Promotion Request\nFrom: ${this.name}\n\nHi Boss, I believe I've been performing really well as ${employee.jobTitle}, so \nI would like to ask for a promotion.`;
    }
    if (type === "Complaint") {
      return `Subject: Complaint\nFrom: ${this.name}\n\nHi Boss, I would like to complain about ${this.issue}.`;
    }
    if (type === "Drunk") {
      return `Subject: u UPPPP?!?\nFrom: ${this.name}\n\nIMMMA telL Yuo thAt yuer duh woRst BOSs i HaVE,\n U wOn't GEt ofF mY ASs FoR nOT dOINg worK, I hOpe U .....`;
    }
    // Partnership (comes from a company, not an employee)
    return `Subject: Partnership\nFrom: ${this.currentCompany}\n\nHello, we would love to partner with your company.`;
  }

  // valid commands for each email type
  getCommands(type) {
    if (type === "Leave Request") return ["yes", "no"];
    if (type === "Promotion Request") return ["accept", "decline"];
    if (type === "Complaint") return ["fix", "ignore"];
    if (type === "Drunk") return ["ignore", "warn"];
    if (type === "Partnership") return ["accept", "decline"];
    return [];
  }

  // Pass in whatever the user typed. Returns the reply text.
  reply(userInput) {
    if (this.currentType === "") return "There is no email to reply to.";

    let command = userInput.trim().toLowerCase();
    let employee = this.currentEmployee;
    let reply = null;

    if (this.currentType === "Leave Request") {
      if (command === "yes") {
        employee.giveLeave();
        reply = `To: ${employee.name} - Your leave has been approved.`;
      } else if (command === "no") {
        employee.denyLeave();
        reply = `To: ${employee.name} - Your leave has not been approved.`;
      }
    }

    else if (this.currentType === "Promotion Request") {
      if (command === "accept") {
        employee.givePromotion();
        reply = `To: ${employee.name} - We have decided that you will be promoted.`;
      } else if (command === "decline") {
        employee.denyPromotion();
        reply = `To: ${employee.name} - We have decided that you will not be promoted.`;
      }
    }

    else if (this.currentType === "Complaint") {
      if (command === "fix") {
        employee.addressComplaint();
        reply = `To: ${employee.name} - We will fix this problem ASAP.`;
      } else if (command === "ignore") {
        employee.ingnoreComplaint();
        reply = `You have ignored ${employee.name}'s complaint.`;
      }
    }

    else if (this.currentType === "Drunk") {
      if (command === "ignore") {
        reply = `You have ignored ${employee.name}'s message.`;
      } else if (command === "warn") {
        // Employee class needs a happiness method to implement here
        employee.happiness = max(0, employee.happiness - 1);
        employee.productivity = min(10, employee.productivity + 1);
        reply = `To: ${employee.name} - Please keep your messages professional.`;
      }
    }

    else if (this.currentType === "Partnership") {
      if (command === "accept") {
        this.partnerships++;
        reply = `To: ${this.currentCompany} - We accept your partnership offer.`;
      } else if (command === "decline") {
        reply = `To: ${this.currentCompany} - We have to decline your partnership offer.`;
      }
    }

    // invalid command: keep the email open and tell the user the options
    if (reply === null) {
      return "Invalid command. Type " + this.getCommands(this.currentType).join(" or ");
    }

    this.currentType = "";
    return reply;
  }
}
