//number to diffrent datatype conversion
let a =10
let b = String(a)
let c = Boolean(a)
let d = parseFloat(a)

console.log(b," ",typeof b); 
console.log(c," ",typeof c);
console.log(d," ",typeof d);

//string to diffrent datatype conversion
let aa ="10ac"
let ab = String(aa)
let ac = Boolean(aa)
let ad = parseFloat(aa)
let ae = Number(aa)
console.log(ab," ",typeof ab);   //10ac
console.log(ac," ",typeof ac);  //true
console.log(ad," ",typeof ad);  //10
console.log(ae," ",typeof ae);  //Nan

//boolean to diffrent datatype conversion
let ba =true
let bb = String(ba)
let bc = Boolean(ba)
let bd = parseFloat(ba)
let be = Number(ba)
console.log("Boolean conversion");

console.log(bb," ",typeof bb);  //true
console.log(bc," ",typeof bc);  //true
console.log(bd," ",typeof bd);  //Nan
console.log(be," ",typeof be);  //1


//float to diffrent datatype conversion
let ca =12.3
let cb = String(ca)
let cc = Boolean(ca)
let cd = parseFloat(ca)
let ce = Number(ca)
console.log(cb," ",typeof cb);  //12.3 
console.log(cc," ",typeof cc);  //true
console.log(cd," ",typeof cd);  //12.3
console.log(ce," ",typeof ce);  //12.3