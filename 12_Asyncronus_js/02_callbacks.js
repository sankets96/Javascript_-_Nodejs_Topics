//callback : function pass as an argument to another function called as callback function

//fuction execution u dont controll u can pass controll to another function , they wll decide when that function is execute


function getname(name,fn){
    console.log(`${name} this is name`);
    fn();
    
}
function greet(){
    console.log("Hellow Welcome");
    
}

getname("sanket",greet); //only pass ref


//problems with callbac
//1 callback hell
//nested asyn callback function : this is not perfromce issue its readiility problem
getUser(id, (user) => {

    getOrders(user.id, (orders) => {

        getPayment(orders.id, (payment) => {

            console.log(payment);

        });

    });

});


//2Inversion of Control
//You lose control of:

// When callback executes
// How many times it executes
// Whether it executes at all