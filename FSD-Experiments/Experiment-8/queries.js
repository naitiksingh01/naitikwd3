// mongosh queries: run with  mongosh queries.js
db = db.getSiblingDB("studentDB");

// 1. Insert 5 student records
db.students.insertMany([
  { name: "Priya", age: 21, course: "BTech CSE" },
  { name: "Amit",  age: 19, course: "BCA" },
  { name: "Sneha", age: 22, course: "MCA" },
  { name: "Vikas", age: 19, course: "BBA" },
  { name: "Neha",  age: 21, course: "BTech IT" }
]);

// 2. Find all students older than 20
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
printjson(db.students.updateOne({ name: "Amit" }, { $set: { age: 20 } }));

// 4. Delete one student
printjson(db.students.deleteOne({ name: "Vikas" }));

printjson(db.students.find().toArray());
