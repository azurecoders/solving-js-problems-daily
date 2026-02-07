/*
Task: I have been given the task to find the average amount of items in the order whose status is "completed"
*/

const orders = [
  { id: 1, amount: 200, status: "completed", items: 3 },
  { id: 2, amount: 450, status: "pending", items: 5 },
  { id: 3, amount: 300, status: "completed", items: 2 },
  { id: 4, amount: 150, status: "completed", items: 1 },
];

// First I will filter the orders with status "completed", then it will give a list so I have looped through that list and calculated the average value for each order item

const result = orders
  .filter((order) => order.status === "completed")
  .reduce(
    (acc, order) => {
      acc.totalAmount += order.amount;
      acc.totalItems += order.items;

      return acc;
    },
    { totalAmount: 0, totalItems: 0 },
  );

const averageValue = result.totalAmount / result.totalItems;
console.log("Average: ", averageValue);

// Approach 2 - For Loop

let newArr = [];
for (let i = 0; i < orders.length; i++) {
  if (orders[i].status === "completed") {
    newArr.push(orders[i]);
  }
}

let totalAmount = 0;
let totalItems = 0;
for (let j = 0; j < newArr.length; j++) {
  totalAmount += newArr[j].amount;
  totalItems += newArr[j].items;
}

const forLoopAverageValue = totalAmount / totalItems;
console.log(forLoopAverageValue);

// Approach - 3
let newTotalAmount = 0;
let newTotalItems = 0;

for (let i = 0; i < orders.length; i++) {
  if (orders[i].status === "completed") {
    newTotalAmount += orders[i].amount;
    newTotalItems += orders[i].items;
  }
}

const newForLoopAverageValue = newTotalAmount / newTotalItems;
console.log(newForLoopAverageValue);
