//evenets:
//evenet is an action or occurunce that happed  in browser js isreact

//eamples of events
// 1 clicking abutton
// 2hover Mouse


// document.getElementById("first").onclick = function() {
//     alert("You clicked the image!");
// }

// document.getElementById("first").addEventListener("click", function(e) {
//     alert("You clicked the image!");
//     console.log(e);
// }   );

//type  timestamp defualtprevent, target, toEelemenet,,screenx,screeny,shiftkey,altkey,keycode

//evenetbubbling and capturing
// document.getElementById("second").addEventListener("click", function(e) {
   
//     console.log("second clicked");
// }   , true); 

// document.getElementById("parent").addEventListener("click", function(e) {
//    e.stopPropagation(); //to stop propagation
//     console.log("parent cliecked");
// }   , true);


//for bubbling u put false as parameter first run child then parent
//for capturing u put true as parameter first run parent then child

document.getElementById("parent").addEventListener("click", function(e) {
    console.log(e.target.parentNode);
    let a = e.target.parentNode
    //a.remove()
    a.parentNode.removeChild(a);


}, false);





