var canvas=document.getElementsByTagName("canvas")[0];
var brush=canvas.getContext("2d");

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

var circleCount=500;
var circles=[];
var colors=[
    "#DAF7A6",
    "#FFC300",
    "#FF5733",
    "#C70039",
    "#900C3F",
    "#581845"
];

for(var i=0;i<circleCount;i++){
    circles.push({
        x:Math.random()*canvas.width,
        y:Math.random()*canvas.height,
        vx:Math.random()*2-1,
        vy:Math.random()*2-1,
        r:Math.random()*5+5,
        colorId:Math.floor(Math.random()*colors.length)
    });
}
canvas.addEventListener("mousemove",input);
var m={x:0,y:0};
function input(e){
    m.x=e.layerX;
    m.y=e.layerY;
}

function update(){
    for(var i=0;i<circles.length;i++){
        circles[i].x+=circles[i].vx;
        circles[i].y+=circles[i].vy;
        if(circles[i].x<0){
            circles[i].x=0;
            circles[i].vx*=-1;
        }
        if(circles[i].y<0){
            circles[i].y=0;
            circles[i].vy*=-1;
        }
        if(circles[i].x>canvas.width){
            circles[i].x=canvas.width;
            circles[i].vx*=-1;
        }
        if(circles[i].y>canvas.height){
            circles[i].y=canvas.height;
            circles[i].vy*=-1;
        }
    }
}
function draw(){
    for(var i=0;i<circles.length;i++){
        var x=circles[i].x;
        var y=circles[i].y;
        var r=circles[i].r;
        var d=Math.sqrt((x-m.x)*(x-m.x)+(y-m.y)*(y-m.y));
        d=100-d;
        if(d<0)d=0;
        brush.beginPath();
        brush.arc(x,y,r,0,2*Math.PI);
        brush.fillStyle=colors[circles[i].colorId];
        brush.fill();
    }
    for(var i=0;i<circles.length;i++){
        brush.beginPath();
        brush.moveTo(circles[i].x,circles[i].y)
        brush.lineTo(circles[i-1].x,circles[i-1].y);
        brush.fill();
    }
    
}

setInterval(() => {
    brush.clearRect(0,0,canvas.width,canvas.height);
    //brush.rect(0,0,canvas.width,canvas.height)
    //brush.fillStyle="rgba(255,255,255,0.05)";
    //brush.fill();
    update();
    draw();
}, 16);