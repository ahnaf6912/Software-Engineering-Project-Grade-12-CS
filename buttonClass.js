class button{
  constructor(xpos,ypos,colour,name,action,sizeX,sizeY){
    this.button = createButton(name)
    this.button.hide()
    this.button.size(sizeX,sizeY)
    this.button.position(xpos,ypos)
    this.button.style('backgroundColor',colour)
    this.button.mousePressed(action)
    
  }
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
    this.slider = createSlider(0,400)
    this.slider.hide()
    this.slider.position(x,y)
    this.slider.style('transform','rotate(-90deg)')
    this.slider.size(300)
    this.slider.value(startValue)
    this.slider.style('accent-color','#4A4A4A')
  }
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
    this.textbox = createInput(name)
    this.textbox.hide()
    this.textbox.position(x,y)
    this.textbox.size(size)
  }
  visible(showhide){
    if (showhide){
      this.textbox.show()
    }
    else{
      this.textbox.hide()
    }
  }
}
