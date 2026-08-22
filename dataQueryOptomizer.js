const numberOfRecords = 10000
const vipPossibility = 0.3 // 30%
const resendPurchaseDay= 30
let customers = []
for (let i=0; i< numberOfRecords; i++){
   Math.random()
   let customer={
      id: i,
      name: `customer_name_${i}`,
      email: `customer@email${1}.com`,
      status: Math.random() <= vipPossibility? 'vip' : 'regular',
      lastPurchase:Math.floor(Math.random()*365)
    }
    customers[i]= customer
}

console.log(`Number of customers in database is ${customers.length}`);
const randomIndex = Math.floor(Math.random()*customers.length);
console.log(`Sample Customer at index ${randomIndex}:`);
console.log(customers[randomIndex])
let results= [];
let i;
let count=0;
for(i=0; i< customers.length; i++) {
     const customer = customers[i]
     if(customer.status !== 'vip') { 
        continue;
     }
     if(customer.lastPurchase > resendPurchaseDay) {
       continue;
     }
     results[count] = customer
     count ++;
     if(results.length === 50) {
        break;
     }}
     
console.log(`found 50 results in ${i} searches`)
console.log(results[0])