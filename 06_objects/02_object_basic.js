const course = {
    title: "JavaScript - The Complete Guide",
    rating: 5,
    isPublished: true,
    details: {
        description: "Learn JavaScript from scratch",   }
}
//object destructure
const { title, rating, isPublished,details } = course;
console.log(title);
console.log(rating);
console.log(isPublished);
console.log(details);    

console.log("etries ",Object.entries(course))
console.log("keys ",Object.keys(course))
console.log("value ",Object.values(course))

let obj = { a: 1, b: 2, c: 3 };

let result = Object.values(obj).every(v => typeof v === "Number");

console.log(result);
