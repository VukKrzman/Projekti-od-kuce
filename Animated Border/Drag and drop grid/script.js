var cards=document.getElementsByClassName("card");
// console.log(cards);
var grid=document.getElementById("drag-and-drop");
console.log(grid.clientWidth,grid.clientHeight)
var rows=4;

var cardWidth=grid.clientWidth/4;
var cardHeigth=200;
for(var i=0;i<cards.length;i++){
    var x=i%rows;
    var y=Math.floor(i/rows);
    cards[i].style.top=`${y*cardHeigth}px`;
}