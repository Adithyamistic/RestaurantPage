
import banner from "./banner.png";
function loadhomepage(){
    let maindiv=document.getElementById("content");
    maindiv.innerHTML="";
let heading=document.createElement("h1");
heading.textContent="Nityanand Canteen";
let ima=document.createElement("img");
ima.src=banner;
let para=document.createElement("p");
para.textContent="Nityanand Canteen is a warm and welcoming place that offers delicious and affordable Indian food. It is known for its authentic flavors, especially the wholesome rice plate and spicy Misal Pav. The canteen provides fresh, hygienic meals served in a traditional style. It is a favorite spot for students and food lovers looking for tasty and satisfying food. Overall, it combines quality, taste, and a homely dining experience.";
maindiv.appendChild(heading);
maindiv.appendChild(ima);
maindiv.appendChild(para);
}
function loadmenu(){
    
   let maindiv=document.getElementById("content");
   maindiv.innerHTML="";
   let ls=document.createElement("p");
   ls.textContent="Nityanand Canteen offers a variety of delicious and affordable food options to suit everyone’s taste. The menu includes wholesome meals like Rice Plate, Special Rice Plate, and Dal Rice, providing a complete and satisfying experience. For snacks, popular choices such as Misal Pav, Vada Pav, and Samosa are available, known for their rich and spicy flavors. The canteen also serves light fast food items like Veg Sandwich and Grilled Sandwich. To complement the food, beverages like tea, coffee, buttermilk, and cold drinks are offered, making it a perfect place for a quick and tasty meal.";
   maindiv.appendChild(ls);
}
function loadcontact(){
 let maindiv=document.getElementById("content");
 maindiv.innerHTML="";
   let ls=document.createElement("p");
   ls.textContent="For any inquiries or orders, feel free to contact Nityanand Canteen(+917666672528). We are always ready to serve fresh and delicious food with a smile. You can visit us directly at our canteen during working hours or reach out through our contact number for quick assistance. Our friendly staff ensures a smooth and satisfying experience for every customer. We look forward to serving you and making your dining experience enjoyable.";
   maindiv.appendChild(ls);
}
let b1=document.getElementById("home");
b1.addEventListener('click',()=>{
    loadhomepage();
})
let b2=document.getElementById("Menu");
b2.addEventListener('click',()=>{
    loadmenu();
})
let b3=document.getElementById("Contact");
b3.addEventListener('click',()=>{
    loadcontact();
})