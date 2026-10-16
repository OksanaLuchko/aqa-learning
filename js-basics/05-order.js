const itemName = "Coffee";
const price = 2.50;
const quantity = 5;
const total = price * quantity;
const hasDelivery = true;

console.log(typeof itemName);
console.log(typeof price);
console.log(typeof quantity);
console.log(typeof hasDelivery);

console.log(`Order: ${itemName} ${quantity} * ${price} = ${total}, delivery: ${hasDelivery}`);
