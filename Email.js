'use strict';
class Email {
  constructor(max_email,y) {
    this.postionx = 80;
    this.postiony = y;
    this.max_email = new Array(max_email);
    this.num_email_daily = 5;
    this.emailtype = [Leave,Drunk,Partnership,Complaints,Promotion]
    this.currentType = ""; 
    this.email_list = [];
    
  }


   type_email() {
    this.currentType = random(this.emailtype);
    return this.currentType; 
   }


  print_email(type,other_info){
    this.currentType = type;
    let message = "";

    if(type === "Leave"){
      message = `Subject:Leave Request \nFrom${this.name}\n\nHi Boss, I need to request time off starting ${otherClassdata.date}`}

    else if(type === "Drunk"){
      message = `Subject: u UPPPP?!?\nFrom${this.name}\n\nIMMMA telL Yuo thAt yuer duh woRst BOSs i HaVE,U wOn't GEt ofF mY ASs FoR nOT dOINg worK, I hOpe U ..... `}

    else if(type === "Partnership"){
      message = `Subject:Partnership\nFrom${totherClassdata.company}\n\nWe would love to partner with ${otherClassdata.company}`}

    else if(type === "Complaint"){
      message = `Subject: Complaint \nFrom${this.name}\n\nHi Boss, I would like to complain about ${otherClassdata.issue}`}

    else if(type === "Promotion"){
      message = `Subject:Leave Promotion \nFrom${this.name}\n\nHi Boss, I would like to ask to be promoted to ${otherClassdata.Newrole}`}
    }


  
  reply_email(user_imput){
    let command = user_input.trim.toLowerCase()
    let reply = "";

    if(this.currentType === 'Leave'){
      if(command === "yes"){
        let reply = `To: ${this.name} - Your leave has been aproved.`;
      }
      if(command === "no"){
        let reply = `To: ${this.name} - Your leave has not been aproved.`;
      }
      else {
        reply = "Invalid manual command. Type 'Yes' or 'No'.";
      }
    }

    else if(this.currentType === 'Drunk'){
      if(command === "ignore"){
        let reply = `You have ignored ${this.name} message.`
      }
      if(command === "warn"){
        let reply = `To: ${this.name} - Please keep you messages profesional.`
      }
      else {
        reply = "Invalid manual command. Type 'Ingnore' or 'Warn'.";
      }
    }

    else if(this.currentType === 'Partnership'){
      if(command === "accept"){
        let reply = `To : ${otherClassData.company} - We accept your partnership offer.`
      }
      if(command === "decline"){
        let reply = `To: ${otherClassData.company} - We would have to decline your partnership offer.`
      }
      else {
        reply = "Invalid manual command. Type 'Accept' or 'Decline'";
      }
    }

    else if(this.currentType === 'Complaint'){
      if(command === "Fix"){
        let reply = `To : ${this.name} - We will fix this problem ASAP.`
      }
      if(command === "ignore"){
        let reply = `You have ignored ${this.name} complaint`
      }
      else {
        reply = "Invalid manual command. Type 'FIx' or 'Ignore`";
      }
    }

    else if(this.currentType === 'Promotion'){
      if(command === "accept"){
        let reply = `To : ${this.name} - We have decided that you will be promoted`
      }
      if(command === "decline"){
        let reply = `To : ${this.name} - We have decided that you will not be promoted`
      }
      else {
        reply = "Invalid manual command. Type 'Accept' or 'Decline`";
      }
      
    }
    
  }


email_effect(outcome,employee_data){
  if(outcome === "aprove_leave"){
    Employee.happiness += 10;
    this.Onleave = true 
  }
  else if (outcome === "deny_leave"){
    Employee.happiness -= 10;
    }
  else if (outcome === "warn_drunk"){
    Employee.productivity -=5;
    Employee.happiness -=5;
  }
  else if (outcome === "accept_partnership"){
    Employee.performance += 5;
  }
  else if (outcome === "fix_complaint"){
    Employee.happiness += 10;
  }
  else if (outcome === "ignore_complaint"){
    Employee.happiness -= 10;
  }
  else if (outcome === "comfirm_promotion"){
    Employee.happiness += 20;
    Employee.productivity += 10;
    Employee.performance += 10;
    Employee.accept_promotion();
  }
  }


}
