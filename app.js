const movableObject = document.querySelector(".movable_object")
movableObject.classList.add("positioning")

let x = 0;
let y = 0;
const step = 10;

const movableObjectHeight = 50;
const movableObjectWidth = 50;

const maxX = window.innerWidth - movableObjectWidth;
const maxY = window.innerHeight - movableObjectHeight;
// WASD controls
document.addEventListener("keydown", e => {
    // up
    if (e.key === "w" || e.key === "ArrowUp") {
        y -= step;
    }
    // down
    else if (e.key === "s" || e.key === "ArrowDown"){
        y += step;
    }
    // left
    else if (e.key === "a" || e.key === "ArrowLeft"){
        x -= step;
    }
    // right
    else if (e.key === "d" || e.key === "ArrowRight"){
        x += step;
    }
    // takes min 0 and max inner height/width of window minus obj width/height
    x = Math.max(0, Math.min(x, maxX));
    y = Math.max(0, Math.min(y, maxY));

    // this updates positions y and x axis
    movableObject.style.left = `${x}px`
    movableObject.style.top = `${y}px`

})

// click controls

document.addEventListener("click", e => {
    // gets the x and y coordinates of the click
    const clickX = e.clientX;
    const clickY = e.clientY;

    x = clickX - movableObjectWidth / 2;
    y = clickY - movableObjectHeight / 2;

    x = Math.max(0, Math.min(x, maxX))
    y = Math.max(0, Math.min(y, maxY))
    
    movableObject.style.left = `${x}px`
    movableObject.style.top = `${y}px`
})

