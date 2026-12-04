// Setup variables
let composing = false // bool to compose email
let screen = 1 // tab number
let enterMail
let exitEmail
let emailView = false // bool to view email
let emailList = [] // list of emails
let employeeList = [] // list of employees
let applicants = [] //list of applicants
let doubleCheck = false // double chek for employee firing
let selectedEmp = 0 // Employee selected for firing
let emailError = '' // default email error text
let avgProductivity = 0
let currentEmail;
// Setup functions
async function setup() {
  checkBox = createCheckbox('Close application',false)
  checkBox.position(410,380)
  mailLogo = await loadImage('Email Logo.png')
  clicksfx = await loadSound("mouseClick.mp3")
  globeLogo = await loadImage('Globe.png')
  // pushing employees
  employeeList.push(new Employee("Parker", 32, "Canada", "Janitor",10))
  employeeList.push(new Employee("Asim", 28, "Syria", "Accountant",25))
  employeeList.push(new Employee("Alaa", 67, "Syria", "Taste Tester",20))
  employeeList.push(new Employee ("Jason", 23, "USA", "Veteran", 15))
  employeeList.push(new Employee("Lucia", 23, "USA", "Delivery Driver", 10))
  employeeList.push(new Employee("Mandy", 23, "USA", "Designer", 20))
  employeeList.push(new Employee("Dunk", 21, "USA", "Pharmacist", 30))
  
  // All buttons and textboxes for the various tabs
  emailReplyBox = new textbox(140,270,'',200) // Email reply text box
  replyButton = new button(300,300,'blue','reply',replyFunc) // Reply button
  deleteButton = new button(0,320,'red','DELETE',deleteFunc,80,30) // email delete button

  emailTypes = ["Leave Request","qhwuu", "Partnership", "Complaint", "Promotion"];
  for(let x = 0;x <= 5;x++){
    employeeIndex = floor(random(0,employeeList.length));
    email = new Email(employeeList[employeeIndex], random(this.emailTypes))
    emailList.push(email) // pushing employees into email list and generating random emails
  }
  confirmFire = new button(195,225,'green','Confirm',confirmFunc,70,25) // confirm fire button
  changeMindButton = new button(285,225,'red','Cancel',cancelFunc,70,25) // change mind button

  // applicants that show up in the resume viewer
  applicants.push(new Applicant("Vijay",22,"India",4,"Harvard","CS", 40)) 
  applicants.push(new Applicant("Owen", 56, "Canada", 2, "Brock University", "Gender Studies", 20))
  applicants.push(new Applicant("Filip", 89, "Serbia", 0, "Wilfrid Laurier University", "Business", 30))

  
  acceptResume = new button(225,300,'green','Hire',selectResume,80,40) // accept resume button
  denyResume = new button(325,300,'red','Ignore',ignoreResume,80,40) // deny resume button
  sendButton = new button(227,320,'white','Send',sendMessage,80,40) // send email button
  emailBox = new textbox(120,270,'',300) // email textbox
  addressBox = new textbox(120,170,'',200) // email address textbox
  emailSlider = new slider(380,220,400) // email slider
  viewEmployeeButton = new button(225,0,'#89CFF0','View Employees',viewEmpFunc,100,60) // view employee button
  exitCompose = new button(0,100,'#89CFF0','Inbox',exitComposeFunc,80,40) // exist email compose button
  composeEmailButton = new button(0,200,'blue','Compose',composeEmail,80,40) // compose email button
  enterMail = new button(350,0,'#89CFF0','Email',enterEmail,100,60) // enter email tab button
  exitEmail = new button(0,360,'#89CFF0','Home',exitEmailFunc,80,40) // exit email tab button
  enterApplicationsButton = new button(100,0,'#89CFF0','Resumes',enterApplications,100,60) // enter resume tab button
}

function draw() {
  createCanvas(550,400)
  
  if (!checkBox.checked()){
    background(230,230,230)
    let yChange = emailSlider.slider.value()
  // Dashboard
  if(screen == 1){
    checkBox.show()
    sendButton.visible(false)
    textSize(45)
    text('ManagHR™',150,150)
    textSize(18)
    text('Human Relations Made Easy!',150,180)
    fill(200,200,200)
    rect(0,0,550,60)
    image(globeLogo,198,200,160,150)
    denyResume.visible(false)
    acceptResume.visible(false)
    addressBox.visible(false)
    enterMail.visible(true)
    exitEmail.visible(false)
    viewEmployeeButton.visible(true)
    enterApplicationsButton.visible(true)
    emailSlider.visible(false)
    composeEmailButton.visible(false)
    emailBox.visible(false)
    exitCompose.visible(false)
  }
  //email screen
  else if(screen == 2){
    checkBox.hide()
    replyButton.visible(false)
    for(let x in emailList){
        textSize(20)
        fill(150,150,150)
        rect(80,yChange - (320 - 30*x),440,30)
        fill(0,0,0)
        text(emailList[x].currentType,380,yChange - (298 - 30*x))
        if(emailList[x].currentType == 'Partnership'){
          text(emailList[x].company,90,yChange - (298 - 30*x))
          text(`${emailList[x].company}@HR.com`,190,yChange - (298 - 30*x))
        }
        else{
          text(emailList[x].name,90,yChange - (298 - 30*x))
          text(emailList[x].emailaddress,190,yChange - (298 - 30*x))
        } 
      }
    fill(200,200,200)
    rect(520,0,23,400)
    rect(0,0,520,50)
    rect(80,50,440,30)
    rect(0,50,80,350)
    fill('black')
    textSize(18)
    text('Email',190,72)
    text('Subject',379,72)
    text('Name',90,72)
    textSize(40)
    text('Email ManagHR™',145,40)
    textSize(20)
    text('Inbox',10,80)
    triangle(529,78,531.5,73,534,78)
    triangle(529,388,531.5,393,534,388)
    if(!composing && !emailView){
      image(mailLogo,13,0,55,48)
      exitEmail.visible(true)
      composeEmailButton.visible(true)
      emailSlider.visible(true)
      exitCompose.visible(false)
      emailBox.visible(false)
      addressBox.visible(false)
      sendButton.visible(false)
      emailReplyBox.visible(false)
      emailReplyBox.textbox.value('')
      deleteButton.visible(false)
    }
      // compose email screen
    else if (composing){
      fill(200,200,200)
      rect(0,0,550,400)
      fill(0,0,0)
      textSize(40)
      text('Compose Email:',120,50)
      textSize(20)
      text('Email address:',120,150)
      text('Enter message:',120,250)
      exitEmail.visible(false)
      composeEmailButton.visible(false)
      emailSlider.visible(false)
      exitCompose.visible(true)
      emailBox.visible(true)
      addressBox.visible(true)
      sendButton.visible(true)
    }
    else{
      fill(200,200,200)
      rect(0,0,550,400)
      fill(0,0,0)
      textSize(15)
      text(emailMESSAGE,100,100)
      replyButton.visible(true)
      emailReplyBox.visible(true)
      exitEmail.visible(false)
      composeEmailButton.visible(false)
      emailSlider.visible(false)
      exitCompose.visible(true) 
      deleteButton.visible(true)
    }
    enterMail.visible(false)
    viewEmployeeButton.visible(false)
    enterApplicationsButton.visible(false)
    
  }
  //View employee progress
  else if (screen == 3){
    checkBox.hide()
    viewEmployeeButton.visible(false)
    fill(100,100,100)
    rect(0,0,550,40)
    fill(0,0,0)
    textSize(35)
    text('Employee ViewHR™',40,30)
    textSize(15)
      text(`Current Employees: ${employeeList.length}`,370,17)
    textSize(12)
    avgProductivity = 0
    for(let x in employeeList){
      fill(200,200,200)
      rect(0 + 137*(x % 4),40 + (60*(floor(x/4))),137,60)
      fill('red')
      rect(102 + 137*(x % 4),80 + (60*(floor(x/4))),35,20)
      fill(0,0,0)
      text('FIRE',107 + 137*(x%4),95 + (60*(floor(x/4))))
      text(`Name: ${employeeList[x].name}`,2 + 137*(x%4),55 + (60*(floor(x/4))))
      text(`Productivity: ${employeeList[x].productivity}`,2 + 137*(x%4),70 + (60*(floor(x/4))))
      text(`Pay: ${employeeList[x].pay}`,2 + 137*(x%4),85 + (60*(floor(x/4))))
      avgProductivity += employeeList[x].productivity
    }
    textSize(15)
    if(employeeList.length > 0){
      text(`Average Productivity : ${round(int(avgProductivity) / employeeList.length)}`,370,35)
    }
    else{
      text(`Average Productivity : 0`,370,35)
    }
    
    if(!doubleCheck){
    enterMail.visible(false)
    exitEmail.visible(true)
    enterApplicationsButton.visible(false)
      confirmFire.visible(false)
      changeMindButton.visible(false)
    }
    else{
      exitEmail.visible(false)
      confirmFire.visible(true)
      changeMindButton.visible(true)
      fill(200,200,200)
      rect(175,100,200,200)
      fill(0,0,0)
      textSize(20)
      text('Are you sure?',212,150)
    }
    
  }
  //Application viewer
  else if(screen == 4){
    checkBox.hide()
    fill(200,200,200)
    rect(0,0,550,60)
    rect(0,60,80,340)
    fill(0,0,0)
    textSize(15)
    text('Current \nResume:',8,80)
    text('Total \nResumes:',8,170)
    text('Employee\nCount:',8,260)
    textSize(40)
    text('Application ManagHR™',50,50)
    textSize(18)
    text(applicants.length,24,225)
    text(employeeList.length,24,305)
    if (applicants.length > 0){
      acceptResume.visible(true)
      denyResume.visible(true)
      text(applicants[0].name,15,125)
      text('Current Application:',230,80)
      textSize(10)
      textInfo = applicants[0].createResume()
      text(textInfo,220,80)
    }
    else{
      text('N/A',15,125)
      textSize(20)
      text('No current applications.',200,200)
      acceptResume.visible(false)
      denyResume.visible(false)
    }
    viewEmployeeButton.visible(false)
    enterMail.visible(false)
    exitEmail.visible(true)
    enterApplicationsButton.visible(false)
  }
  }
  else{
    background(0,0,0)
    enterMail.visible(false)
    viewEmployeeButton.visible(false)
    enterApplicationsButton.visible(false)
    textSize(40)
    fill('white')
    text('Application closed',120,205)
  }
  
}
// enter email function
function enterEmail(){
  screen = 2
    clicksfx.play()
}
// exit email function
function exitEmailFunc(){
  screen = 1
    clicksfx.play()
}
// view employees function
function viewEmpFunc(){
  screen = 3
    clicksfx.play()
}
// see applications function
function enterApplications(){
  clicksfx.play()
  screen = 4  
}
// compose email function
function composeEmail(){
  clicksfx.play()
  composing = true
}
// exit compose email function
function exitComposeFunc(){
  composing = false
  emailView = false
    clicksfx.play()
}
// send email function
function sendMessage(){
  let correctAddress = addressBox.textbox.value()
  if (!correctAddress.endsWith('@gmail.com') && !correctAddress.endsWith('@HR.com') || correctAddress === "@gmail.com" || correctAddress === '@HR.com'){
    print("Invalid Email Address")
    return
  }
  emailError = ''
  clicksfx.play()
  print('MESSAGE SENT')
  
  emailBox.textbox.value('')
  addressBox.textbox.value('')
  composing = false
}
// select resume function
function selectResume(){
  clicksfx.play()
  employeeList.push(new Employee(applicants[0]))
  applicants.splice(0,1)
    
}
// reply to email function
function replyFunc(){
   emailView = false
    clicksfx.play()
  compose = false
  if (currentEmail.currentType === 'Promotion'){
    if (emailReplyBox.textbox.value() === "yes" || emailReplyBox.textbox.value() === "Yes"){
      currentEmail.employee.handlePromotion(true)
    }
  }
  emailList.splice(emailVal,1)
}
// ignore resume function
function ignoreResume(){
  clicksfx.play()
  applicants.splice(0,1)
    
}
// delete email function
function deleteFunc(){
  emailView = false
  clicksfx.play()
  compose = false
  emailList.splice(emailVal,1)
}
// delete employee function
function confirmFunc(){
  clicksfx.play()
  doubleCheck = false
  employeeList.splice(selectedEmp,1)
}
// cancel deleting employee function
function cancelFunc(){
  clicksfx.play()
  doubleCheck = false
}
// Email slider function
function mousePressed(){
  yChange = emailSlider.slider.value()
  if(screen == 2 && !composing && !emailView){
    for(let x in emailList){
    if (mouseX > 80 && mouseX < 440 && mouseY > yChange - (320 - 30*x) && mouseY < ((yChange - (320 - 30*x)) + 30)){
      clicksfx.play()
      emailView = true
      currentEmail = emailList[x]
      emailMESSAGE = currentEmail.getEmailBody()
      emailVal = x
      
    }
  }
  }
  else if (screen == 3 && !doubleCheck){
    //print('yes.')
    for (let x in employeeList){
      if (mouseY > 80 + (60*(floor(x/4))) && mouseY < 100 + (60*(floor(x/4))) && mouseX > 102 + ((x%4)*137) && mouseX < 137 + (x%4)*137){
        clicksfx.play()
        doubleCheck = true
        selectedEmp = x
      }
    }
  }
}
