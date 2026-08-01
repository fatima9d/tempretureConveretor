let itemPrice = Number(prompt("Enter item price:"));
let quantity = Number(prompt("How many items?"));
let isMember = prompt("Are you a VIP member? (yes/no)");

let total = itemPrice * quantity;
let totalAfterDiscount;
let totalAfterAllDiscount;
let discount;
if (total > 50) {
  
    totalAfterDiscount = total - (total * 0.10);
    discount = "10%";
    
    if (isMember == "yes") {
  
        totalAfterAllDiscount = totalAfterDiscount - (total * 0.05);
        discount = "10% + extra 5%";
        console.log(totalAfterAllDiscount);
    }
    else{totalAfterAllDiscount=totalAfterDiscount;}
   

}else if(total < 50){
    if (isMember == "yes") {
  
        totalAfterAllDiscount = total - (total * 0.05);
        discount = "5% only VIP discount";
        console.log(totalAfterAllDiscount);
    }
    else{
        totalAfterAllDiscount = total;
        discount = "no discounts";
        console.log(totalAfterAllDiscount);}
}


let shipping;

if (total > 100) {
    shipping = 0;
} else {
    shipping = 5;
}


let finalTotal = totalAfterAllDiscount + shipping;

console.log("itemPrice: $" + itemPrice);
console.log("quantity: " + quantity);
console.log("isMember: " + isMember);
console.log("Subtotal: " + total.toFixed(2));
console.log("Discount: " + discount ,totalAfterAllDiscount);
console.log("Shipping: $" + shipping);
console.log("Final total: $" + finalTotal.toFixed(2));