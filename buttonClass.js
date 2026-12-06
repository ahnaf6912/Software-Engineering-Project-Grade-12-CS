'use strict'

class button{
  constructor(xpos,ypos,colour,name,action,sizeX,sizeY){
    this.button = createButton(name) // creates button
    this.button.hide() // hides button
    this.button.size(sizeX,sizeY) // button dimensions
    this.button.position(xpos,ypos) // button position
    this.button.style('backgroundColor',colour) // button color
    this.button.mousePressed(action) // clicking on button
    
  }

  // takes showhide input and show button depending on whether showhide is true or false 
  visible(showhide){
    if (showhide){
      this.button.show()
    }
    else{
      this.button.hide()
    }
  }
}

class slider{
  constructor(x,y,startValue){
    this.slider = createSlider(0,400) // creates slider
    this.slider.hide() // hides slider
    this.slider.position(x,y) // slider position
    this.slider.style('transform','rotate(-90deg)') // changes look of the slider
    this.slider.size(300) // slider size
    this.slider.value(startValue) // starting y value for slider
    this.slider.style('accent-color','#4A4A4A') // slider color
  }
  // takes showhide input and show button depending on whether showhide is true or false 
  visible(showhide){
    if (showhide){
      this.slider.show()
    }
    else{
      this.slider.hide()
    }
  }
}

class textbox{
  constructor(x,y,name,size){
    this.textbox = createInput(name) // create textbox input
    this.textbox.hide() // hide textbox input
    this.textbox.position(x,y) // textbox position
    this.textbox.size(size) //textbox size
  }

  // takes showhide input and show button depending on whether showhide is true or false 
  visible(showhide){
    if (showhide){
      this.textbox.show()
    }
    else{
      this.textbox.hide()
    }
  }
}
