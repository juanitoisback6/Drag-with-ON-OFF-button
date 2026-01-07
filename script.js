

const block = document.getElementById("containerContent");
const activateBtn = document.getElementById("activateBtn");


let draggable = false;
let offsideX, offsideY;
let activate = false;


activateBtn.addEventListener("click", () => {
if (activate === false){
          activate = true;
          block.style.cursor = "grab" ;
          activateBtn.textContent = "ON";
} else {
          activate = false;
          block.style.cursor = "default";
          activateBtn.textContent = "OFF";
}

});

block.addEventListener("mousedown", (e) => {

draggable = true;
console.log(e.target);

offsideX = e.clientX - block.getBoundingClientRect().left; 
offsideY = e.clientY - block.getBoundingClientRect().top;

});

document.addEventListener("mousemove", (e)=>{

if (activate){

          if (!draggable) return;
                    block.style.display = "flex;"
                    block.style.position= "absolute";
                    let x = e.clientX - offsideX;
                    let y = e.clientY - offsideY;
                    block.style.top=`${y}px`;
                    block.style.left=`${x}px`;
}


          
});


document.addEventListener("mouseup", () => {
          draggable=false;
});

// Create a logic with a keyframes that the boxshadow changes every timethe box is dragged, the box shadow should have to be in the direction of the drag, if its moving down, the boxshadow should be more pronunciated in its top part