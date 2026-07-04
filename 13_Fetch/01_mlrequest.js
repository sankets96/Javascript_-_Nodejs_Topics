
const { XMLHttpRequest } = require('xmlhttprequest');
//XMLReuest
let requrl = "https://jsonplaceholder.typicode.com/posts/1";

const xhr = new XMLHttpRequest();
xhr.open("GET", requrl, true);
xhr.onreadystatechange=()=>{
console.log(xhr.readyState);
if(xhr.readyState===4){
    if (xhr.status === 200) {
            try {
                const text = xhr.responseText || xhr.response; // responseText is provided by xmlhttprequest
                const data = JSON.parse(text);
                console.log(data);
            } catch (err) {
                console.error("Failed to parse JSON:", err.message);
                console.error("Raw response:", xhr.responseText || xhr.response);
            }
        } else {
            console.error("Request failed. Status:", xhr.status, xhr.statusText);
        }
}}

xhr.send();

