
document.body.addEventListener('click',(event)=>{

let circle = document.createElement('div');
    circle.className = "circle";
    circle.textContent="Hi";               // circle.classList.add('cirlce');  /// or using setAttribute()

    let x = event.clientX;
    let y = event.clientY;
     

    circle.style.left = `${x-25}px`;
    circle.style.top = `${y-25}px`;

    const color = ["red","blue","yellow","orange","gold","pruple","pink"];
    circle.style.backgroundColor = color[Math.floor(Math.random()*color.length)];

    document.body.appendChild(circle);

    setTimeout(()=>{
        circle.remove();
    }, 5000);
})