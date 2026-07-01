/* ==========================================================
   EMPLOYEE MANAGEMENT SYSTEM — Pure JavaScript
   Works in browser console, Node.js, or any JS runtime.
   Just call the functions at the bottom (or your own calls).
   ========================================================== */

// ---------- Data Store ----------
let employees = [
  { id: 101, name: "Naveen", dept: "Development", salary: 45000 },
  { id: 102, name: "Arun",   dept: "Testing",     salary: 38000 },
  { id: 103, name: "Priya",  dept: "HR",          salary: 42000 },
];

// ---------- 1. Add Employee ----------
function addEmployee(id, name, dept, salary) {
  employees.push({ id, name, dept, salary });
  console.log(`✔ Added "${name}" (ID ${id}) — ${dept}, ₹${salary}`);
}

// ---------- 2. View Employees ----------
function viewEmployees() {
  console.log("\n--------- Employee List ---------");
  employees.forEach(({ id, name, dept, salary }) => {
    console.log(`ID: ${id} | Name: ${name} | Dept: ${dept} | Salary: ₹${salary}`);
  });
  console.log("----------------------------------\n");
}

// ---------- 3. Search Employee by ID ----------
function searchById(id) {
  const emp = employees.find(e => e.id === id);
  if (emp) {
    console.log(`Found: ${emp.name} | ${emp.dept} | ₹${emp.salary}`);
  } else {
    console.log(`No employee found with ID ${id}`);
  }
  return emp;
}

// ---------- 4. Calculate Salary + Bonus (Currying) ----------
function calculateSalary(baseSalary) {
  return function (bonus) {
    const total = baseSalary + bonus;
    console.log(`Total Salary : ₹${total}`);
    return total;
  };
}

// ---------- 5. Remove Employee ----------
function removeEmployee(id) {
  const index = employees.findIndex(e => e.id === id);
  if (index === -1) {
    console.log(`No employee found with ID ${id}`);
    return null;
  }
  const removed = employees.splice(index, 1)[0];
  console.log(`Removed employee: ${removed.name}`);
  return removed;
}

// ---------- 6. Sort Employees by Salary ----------
function sortBySalary() {
  employees.sort((a, b) => a.salary - b.salary);
  console.log("Sorted by salary (ascending)");
  viewEmployees();
}

// ---------- 7. Find Employee by Name ----------
function findByName(name) {
  const emp = employees.find(e => e.name.toLowerCase() === name.toLowerCase());
  if (emp) {
    console.log(`Found: ID ${emp.id} | ${emp.dept} | ₹${emp.salary}`);
  } else {
    console.log(`No employee found with name "${name}"`);
  }
  return emp;
}

// ---------- 8. Display Employee Details using Destructuring ----------
function displayDetails(id) {
  const emp = employees.find(e => e.id === id);
  if (!emp) {
    console.log(`No employee found with ID ${id}`);
    return;
  }
  const { name, dept, salary } = emp; // Destructuring
  console.log("--------- Employee Details ---------");
  console.log(`Name    : ${name}`);
  console.log(`Dept    : ${dept}`);
  console.log(`Salary  : ₹${salary}`);
  console.log("-------------------------------------");
}

viewEmployees();
addEmployee(104, "Kavya", "Finance", 50000);
searchById(102);
calculateSalary(50000)(5000);
sortBySalary();
findByName("Priya");
displayDetails(101);
removeEmployee(103);
viewEmployees();
