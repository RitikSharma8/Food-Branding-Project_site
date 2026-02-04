var btn=document.querySelectorAll("#cart button")
var total=document.getElementById("total-items")
var total_price_show=document.getElementById("price_show")
var totalnew=0
var totalprice=1


btn.forEach(nn  =>{



    nn.addEventListener("click" , ()=>{


totalnew+=1
total.innerText="Total Items : "+totalnew


var price = parseFloat(nn.getAttribute("data-price"));
totalprice+=price
total_price_show.innerText="Total Price : "+totalprice
console.log(totalprice)
})



})



var div=document.getElementById("cart1")
var div_prev=document.getElementById("cart")

function showdiv(){

if(div.style.display='none'){
div.style.display="block"
div_prev.style.display="none"

}}


