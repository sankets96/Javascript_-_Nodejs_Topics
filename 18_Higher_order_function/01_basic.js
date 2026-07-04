//functional programming
function area(i){
    return Math.round(Math.PI* i* i);
}
function diameter(i){
    return i*2;
}

let radius = [3, 1, 2, 4];
function calculate(radius,logic){
    let output =[]
    radius.forEach((i)=>{
        output.push(logic(i))
    })
    return output
}

let result = calculate(radius,area)
console.log("area",result)

let result2 = calculate(radius,diameter)
console.log("area",result2)

Array.prototype.calculateresult =function(logic){
    let output=[]
    this.forEach((i)=>{
        output.push(logic(i))
    })
    return output
}

let a =radius.calculateresult(area)
console.log(a)