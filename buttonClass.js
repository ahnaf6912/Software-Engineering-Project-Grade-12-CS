'Use Strict';
// A p5 button that starts hidden
class button {
  // xpos, ypos = position, colour = background colour, name = button text,
  // action = function to run when clicked, sizeX, sizeY = width and height
  constructor(xpos, ypos, colour, name, action, sizeX, sizeY) {
    this.button = createButton(name)              // make the button with its text
    this.button.hide()                            // hidden until visible(true) is called
    this.button.size(sizeX, sizeY)                // set width and height
    this.button.position(xpos, ypos)              // place it on the screen
    this.button.style('backgroundColor', colour)  // set its colour
    this.button.mousePressed(action)              // run action when clicked
  }

  // true shows the button, false hides it
  visible(showhide) {
    if (showhide) {
      this.button.show()
    }
    else {
      this.button.hide()
    }
  }
}

// A vertical p5 slider that starts hidden
class slider {
  // x, y = position, startValue = where the slider starts (0 to 400)
  constructor(x, y, startValue) {
    this.slider = createSlider(0, 400)                  // slider goes from 0 to 400
    this.slider.hide()                                  // hidden until visible(true) is called
    this.slider.position(x, y)                          // place it on the screen
    this.slider.style('transform', 'rotate(-90deg)')    // turn it to stand upright
    this.slider.size(300)                               // length of the slider
    this.slider.value(startValue)                       // set its starting value
    this.slider.style('accent-color', '#4A4A4A')        // make it dark grey
  }

  // true shows the slider, false hides it
  visible(showhide) {
    if (showhide) {
      this.slider.show()
    }
    else {
      this.slider.hide()
    }
  }
}

// A p5 text input box that starts hidden
class textbox {
  // x, y = position, name = starting text in the box, size = width
  constructor(x, y, name, size) {
    this.textbox = createInput(name)  // make the box with starting text
    this.textbox.hide()               // hidden until visible(true) is called
    this.textbox.position(x, y)       // place it on the screen
    this.textbox.size(size)           // set its width
  }

  // true shows the text box, false hides it
  visible(showhide) {
    if (showhide) {
      this.textbox.show()
    }
    else {
      this.textbox.hide()
    }
  }
}
