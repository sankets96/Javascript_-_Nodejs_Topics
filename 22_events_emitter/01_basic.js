//EventEmitter is a class provided by Node.js that allows objects to:

// Emit (trigger) events
// Listen for events
// Execute callbacks when events occur


//EventEmitter is a Node.js class used to implement 
// event-driven programming by allowing objects to emit events and 
// register listeners.
const EventEmitter = require("events");
const emitter = new EventEmitter();


emitter.on("greet", () => {
    console.log("Hello Sanket");
});
emitter.emit("greet");


//passing data to event


emitter.on("login", (username) => {
    console.log(`${username} logged in`);
});

emitter.emit("login", "Sanket");