// get the sliders and the page background
const redControl = document.getElementById('red');
const greenControl = document.getElementById('green');
const blueControl = document.getElementById('blue');
// this is the page background
const html = document.querySelector('html'); 

// function to change the background color based on slider values
function changeBackgroundColor() {
    const r = redControl.value; // red slider
    const g = greenControl.value; //green slider
    const b = blueControl.value; // blue slider

      // make one color from these numbers
    const rgbColor = `rgb(${r}, ${g}, ${b})`; 

    //change the page background to that color
    html.style.backgroundColor = rgbColor;

     // let us know what color we got
    console.log(`Background color updated to: ${rgbColor}`);
}

// update background when sliders are moved
redControl.addEventListener('input', changeBackgroundColor);
greenControl.addEventListener('input', changeBackgroundColor);
blueControl.addEventListener('input', changeBackgroundColor);

// set a starting color when the page loads
changeBackgroundColor();