let itemPrice = Number(prompt("Enter item price:"));
let quantity = Number(prompt("How many items?"));
let isMember = prompt("Are you a VIP member? (yes/no)");

let total = itemPrice * quantity;
let totalAfterDiscount;
let totalAfterAllDiscount;
let discount;
let vipDiscount='no discount';
if (total > 50) {
  
    totalAfterDiscount = total - (total * 0.10);
    discount = "10%";
    
    if (isMember == "yes") {
  
        totalAfterAllDiscount = totalAfterDiscount - (total * 0.05);
        vipDiscount = "5%";
        
    }
    else{
        totalAfterAllDiscount=totalAfterDiscount;
        vipDiscount = "no discount";}
   

}else if(total < 50){
    if (isMember == "yes") {
  
        totalAfterAllDiscount = total - (total * 0.05);
        totalAfterDiscount=totalAfterAllDiscount;
        vipDiscount = "5%";
        discount = "no discount";
      
    }
    else{
        totalAfterAllDiscount = total;
        totalAfterDiscount= total;
        discount = "no discounts";
        vipDiscount = "no discounts";
        }
}


let shipping;

if (total > 100) {
    shipping = 0;
} else {
    shipping = 5;
}


let finalTotal = totalAfterAllDiscount + shipping;

console.log("itemPrice: $" , itemPrice);
console.log("quantity: " , quantity);
console.log("isMember: " , isMember);
console.log("Subtotal : " , total.toFixed(2),"$");
console.log("Discount : " , discount);
console.log("VIPDiscount : " , vipDiscount);
console.log("Shipping: $" , shipping);
console.log("Final total: $" , finalTotal.toFixed(2));