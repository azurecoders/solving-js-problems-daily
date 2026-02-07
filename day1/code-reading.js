// function groupBy(list, getKey) {
//   return list.reduce((acc, item) => {
//     const key = item.role;
//
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(item);
//
//     return acc;
//   }, []);
// }
//
// // Example usage:
// const users = [
//   { name: "A", role: "admin" },
//   { name: "B", role: "user" },
//   { name: "C", role: "admin" },
// ];
//
// const grouped = groupBy(users, (u) => u.role);
// console.log(grouped);

function indexBy(list, getKey) {
  return list.reduce((acc, item) => {
    const key = getKey(item);

    if (!acc[key]) acc[key] = [];

    acc[key].push(item);

    return acc;
  }, {});
}

const users = [
  { id: 10, name: "A", role: "admin" },
  { id: 11, name: "B", role: "user" },
  { id: 12, name: "C", role: "admin" },
  { id: 12, name: "D", role: "user" },
];

const byId = indexBy(users, (u) => u.id);

console.log(byId);
