'use strict'

// Setup variables
let mailLogo
let clicksfx
let globeLogo
let notificationFx
let composing = false // bool to compose email
let screen = 1 // tab number
let emailView = false // bool to view email
let emailList = [] // list of emails
let employeeList = [] // list of employees
let applicantList = [] //list of applicantList
let doubleCheck = false // double check for employee fire or demotion flag
let doubleCheckAction = '' // double check for employee fire or demotion action
let selectedEmployeeIndex = 0 // index of Employee selected for firing
let selectedEmployee // selected employee for demotion
let emailError = '' // default email error text
let avgProductivity = 0
let currentEmail // selected email
let lastTimeEmailSchedule = 0 // schedule settings to add a random email every 60 seconds
let intervalEmailSchedule = 60000 // schedule settings to add a random email every 60 seconds
let timer = 0 // start timer
let errorMessage = '' // blank error message
let checkBox // checkbox
let emailReplyBox // email reply box
let replyButton // reply button
let deleteButton // delete email button
let confirmFire // confirm fire button
let changeMindButton // change mind button
let acceptResume // accept resume
let denyResume // deny resume
let sendButton // send email button
let emailBox // email textbox
let addressBox // email address textbox
let emailSlider // email slider
let viewEmployeeButton // view employees button
let exitCompose // exit compose email button
let composeEmailButton // compose email button
let enterMail // enter mail button
let exitEmail // exit mail button
let enterApplicationsButton // enter resume viewer button
let emailMESSAGE = '' // blank email message
let emailVal = -1 // email value
// Setup functions
async function setup() {
  // load images
  mailLogo = await loadImage('Email Logo.png')
  clicksfx = await loadSound("mouseClick.mp3")
  globeLogo = await loadImage('Globe.png')
  notificationFx = await loadSound('Notification.mp3')
  // call functions
  generateEmployees()
  generateEmails(5)
  generateResumes(8)
  createGUIFeatures()
  createCanvas(550,400)
}

function generateEmployees(){
  // pushing default employees
  employeeList.push(new Employee("Parker C", 32, "Canada", "Janitor",15))
  employeeList.push(new Employee("Asim Z", 28, "Syria", "Accountant",25))
  employeeList.push(new Employee("Alaa A", 67, "Syria", "Taste Tester",20))
  employeeList.push(new Employee ("Jason", 23, "USA", "Veteran", 15))
  employeeList.push(new Employee("Lucia", 23, "USA", "Delivery Driver", 15))
  employeeList.push(new Employee("Mandy", 23, "USA", "Designer", 20))
  employeeList.push(new Employee("Dunk", 21, "USA", "Pharmacist", 30))
}

// creates GUI features (button, text, slider etc)
function createGUIFeatures(){
  
  checkBox = createCheckbox('Close application',false)
  checkBox.position(400,377)
  // All buttons and textboxes for the various tabs
  emailReplyBox = new textbox(140,270,'',200) // Email reply text box
  replyButton = new button(0,260,'blue','Reply',replyFunc,80,40) // Reply button
  deleteButton = new button(0,320,'red','DELETE',deleteFunc,80,30) // email delete button
  confirmFire = new button(195,225,'green','Confirm',confirmFunc,70,25) // confirm fire button
  changeMindButton = new button(285,225,'red','Cancel',cancelFunc,70,25) // change mind button
  acceptResume = new button(225,300,'green','Hire',selectResume,80,40) // accept resume button
  denyResume = new button(325,300,'red','Ignore',ignoreResume,80,40) // deny resume button
  sendButton = new button(0,260,'white','Send',sendMessage,80,40) // send email button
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

// generates random applicants
function generateResumes(numApplicants){
  let letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z']
  let applicantNames = ['Vijay', 'Filip', 'Owen', 'Brandy', 'Babur', 'Caden', 'Blake', 'Zach', 'Austin', 'Avivir','Tom','Bob','Steph','Barb','Fern','Leann','Gerbet','Emily','Kate','Sheila','Jeff','Jane','Lucy','Mia','Zoe','Steve']
  let applicantNationalities = ['USA', 'Canada', 'UAE', 'India', 'Pakistan', 'Korea', 'Japan', 'UK', 'Germany', 'France','Brazil','Peru','Austria','Barbados']
  let applicantJobs = ['Software Engineer', 'Accountant', 'Receptionist', 'Salesman', 'Cleaner', 'Dishwasher','Computer Repair','Decorator','Handyman','Supervisor']
  let applicantEducations = ['University of Waterloo', 'University of Toronto', 'McMaster', 'Guelph', 'Harvard', 'Cornell', 'Connestoga College','MIT','ETH Zurich','Oxford']
  let applicantDegrees = ['CS', 'CFM', 'Math', 'Health Science', 'Gender Studies', 'History', 'Literature', 'Nuclear Engineering','Business Technology','Mathematics','Communications']
  for (let i = 0; i < numApplicants; i++){
    let newApplicant = new Applicant(`${random(applicantNames)} ${random(letters)}`, round(random(18,65)), random(applicantNationalities), round(random(0, 13)), random(applicantEducations), random(applicantDegrees), round(random(15, 60)))
    applicantList.push(newApplicant)
  }
}

// generates random emails
function generateEmails(numberOfEmails){
  let emailTypes = ["Leave Request","qhwuu", "Partnership", "Complaint", "Promotion"];
  for(let x = 0;x < numberOfEmails;x++){
    let employeeIndex = floor(random(0,employeeList.length));
    let email = new Email(employeeList[employeeIndex], random(emailTypes))
    emailList.push(email) // pushing employees into email list and generating random emails
  }
}

// schedules a new email to appear in the inbox every 60 seconds
function scheduleEmails(){
  if (millis() - lastTimeEmailSchedule >= intervalEmailSchedule) {
    generateEmails(1)
    generateResumes(1)
    notificationFx.play();
    lastTimeEmailSchedule = millis() // reset the timer
  }
}

function draw() {
  scheduleEmails()
  // close application
  if (!checkBox.checked()){
    background(230,230,230)
    // Dashboard
    if(screen == 1){
      drawDashboard()
    }
    //email screen
    else if(screen == 2){
      drawEmailScreen()
      displayMessage(errorMessage)
    }
    //View employee progress
    else if (screen == 3){
      drawViewEmployeeScreen()
    }
    //Application viewer
    else if(screen == 4){
      drawApplicationViewerScreen()
    }
  }

  // click checkbox to close application (turns background into black)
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

// draws main dashboard/menu
function drawDashboard(){
    checkBox.show()
    sendButton.visible(false)
    fill(0)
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

// draws email tab
function drawEmailScreen(){
  let yChange = emailSlider.slider.value()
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

    // reply email screen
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

// draw employee tab
function drawViewEmployeeScreen(){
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
      if (employeeList[x].leaveStartedOn != null){
        let currentTime = new Date();
        let elapsedMs = currentTime - employeeList[x].leaveStartedOn; // Difference in milliseconds
        
        if (elapsedMs >= 30000) {
          console.log('works')
          employeeList[x].endLeave();
        }
      }
      if (employeeList[x].leaveStartedOn != null){
        rect(0 + 137*(x % 4),40 + (60*(floor(x/4))),137,60) // 137
        fill('red')
        rect(102 + 137*(x % 4),80 + (60*(floor(x/4))),35,20)
        fill(0,0,0)
        text('FIRE',107 + 137*(x%4),95 + (60*(floor(x/4))))
        text(`Name: ${employeeList[x].name}`,2 + 137*(x%4),55 + (60*(floor(x/4))))
        text(`On Leave`,2 + 137*(x%4),70 + (60*(floor(x/4))))
      }
      else{
        rect(0 + 137*(x % 4),40 + (60*(floor(x/4))),137,60) // 137
        fill('red')
        rect(102 + 137*(x % 4),80 + (60*(floor(x/4))),35,20)
        if (employeeList[x].pay > 0){
          fill(255,140,0)
          rect(102 + 137*(x % 4),80 + (60*(floor(x/4))) - 20,35,20)
          fill(0,0,0)
          text('DEM',107 + 137*(x%4),95 + (60*(floor(x/4))) - 20)
        }
        else{
          employeeList[x].productivity = 0
        }
        fill(0,0,0)
        text('FIRE',107 + 137*(x%4),95 + (60*(floor(x/4))))
        text(`Name: ${employeeList[x].name}`,2 + 137*(x%4),55 + (60*(floor(x/4))))
        text(`Productivity: ${employeeList[x].productivity}`,2 + 137*(x%4),70 + (60*(floor(x/4))))
        text(`Pay: ${employeeList[x].pay}`,2 + 137*(x%4),85 + (60*(floor(x/4))))
        avgProductivity += employeeList[x].productivity
      }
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

// draws resume tab
function drawApplicationViewerScreen(){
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
    text(applicantList.length,8,225)
    text(employeeList.length,8,305)
    if (applicantList.length > 0){
      acceptResume.visible(true)
      denyResume.visible(true)
      text(applicantList[0].name,3,125)
      text('Current Application:',230,80)
      textSize(10)
      const textInfo = applicantList[0].createResume()
      text(textInfo,220,80)
    }
    else{
      text('N/A',3,125)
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
  clicksfx.play()
  let correctAddress = addressBox.textbox.value()
  if (!correctAddress.endsWith('@gmail.com') && !correctAddress.endsWith('@HR.com') || correctAddress === "@gmail.com" || correctAddress === '@HR.com'){
    timer = 150
    errorMessage = 'Invalid Email Address.'
    return
  }
  else{
  timer = 150
  errorMessage = 'Message Sent.'
  }
  emailError = ''
 
  
  emailBox.textbox.value('')
  addressBox.textbox.value('')
  composing = false
}
// select resume function
function selectResume(){
  clicksfx.play()
  const currentApplicant = applicantList[0]
  employeeList.push(new Employee(currentApplicant.name, currentApplicant.age, currentApplicant.nationality, currentApplicant.jobTitle, currentApplicant.pay))
  applicantList.splice(0,1)
    
}
// reply to email function
function replyFunc(){
   emailView = false
    clicksfx.play()
  if (currentEmail.currentType === 'Promotion'){
    if (emailReplyBox.textbox.value() === "yes" || emailReplyBox.textbox.value() === "Yes"){
      currentEmail.employee.handlePromotion()
    }
  }
  else if (currentEmail.currentType === 'Leave Request'){
    if (emailReplyBox.textbox.value() === "yes" || emailReplyBox.textbox.value() === "Yes"){
      currentEmail.employee.acceptLeaveRequest()
    }
  }
  emailList.splice(emailVal,1)
}
// ignore resume function
function ignoreResume(){
  clicksfx.play()
  applicantList.splice(0,1)
    
}
// delete email function
function deleteFunc(){
  emailView = false
  clicksfx.play()
  emailList.splice(emailVal,1)
}
// delete employee function
function confirmFunc(){
  clicksfx.play()
  doubleCheck = false
  if (doubleCheckAction === 'fire'){
    employeeList.splice(selectedEmployeeIndex,1)
  }
  else if (doubleCheckAction === 'demote'){
    selectedEmployee.handleDemotion()
  }
}

// displays error message when user types in the email address in the wrong format
function displayMessage(message){
if(timer > 0 && composing){
  text(message,180,350)
  timer -= 1
}
}
// cancel deleting employee function
function cancelFunc(){
  clicksfx.play()
  doubleCheck = false
}
// Email slider function
function mousePressed(){
  const yChange = emailSlider.slider.value()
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
  // confirm firing employee
  else if (screen == 3 && !doubleCheck){
    for (let x in employeeList){
      if (mouseY > 80 + (60*(floor(x/4))) && mouseY < 100 + (60*(floor(x/4))) && mouseX > 102 + ((x%4)*137) && mouseX < 137 + (x%4)*137){
        clicksfx.play()
        doubleCheck = true
        selectedEmployeeIndex = x
        doubleCheckAction = 'fire'
      }
        // confirm demoting employee
      else if (mouseY > 80 + (60*(floor(x/4))) - 20 && mouseY < 100 + (60*(floor(x/4))) && mouseX > 102 + ((x%4)*137) && mouseX < 137 + (x%4)*137){
        clicksfx.play()
        doubleCheck = true
        selectedEmployee = employeeList[x]
        doubleCheckAction = 'demote'
      }
    }
  }
}
