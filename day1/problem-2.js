/*
Task: I have to find the total of the orders that are completed
*/

const orders = [
  { id: 1, amount: 200, status: "completed" },
  { id: 2, amount: 450, status: "pending" },
  { id: 3, amount: 300, status: "completed" },
  { id: 4, amount: 150, status: "completed" },
];

// First we will filters the orders witht status completed, then using the reduce method I will get the sum of all the orders whose status is "completed"

const sum = orders
  .filter((order) => order.status == "completed")
  .reduce((total, order) => total + order.amount, 0);
console.log("The sum of orders whose status is complete is: ", sum);
