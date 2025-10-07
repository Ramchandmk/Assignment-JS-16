// Create an object named Admin

// let Admin = {
//     userld: prompt("Enter user ID:"),
//     role: prompt("Enter role (user/admin)"),
//     password: prompt("Enter password")
// };

// // Access and log values using dot and bracket notation

// console.log(Admin.userld);  // dot notation
// console.log(Admin["role"]);  // bracket notation
// console.log(Admin.password);

// // Add Date property after creation
// Admin.date = new Date();
// console.log("After adding date:",Admin);

// // Update Password
// Admin.password = prompt("Enter new password:");
// console.log("Updated Password", Admin.password);

// // Delete one property
// delete Admin.role;
// console.log("After deleting role property:", Admin);


//-------------------------------------------------------

// Problem-1

// Create a Product Object

// const user = {
//     name: "Ramchand",
//     email: "ramchandmawan@gamil.com",
//     displayInfo: function(){
//         console.log(`Name: ${this.name}. Email: ${this.email}`);
        
//     }
// };

// user.displayInfo(); // Call the method

//-----------------------------------------------------------

// Problem-2

// Loop through object properties Instrucrion

// const person = {
//     name: "Ramchand",
//     age: 20,
//     city: "Hyderabad",
// };

// for(let key in person){
//     console.log(`${key}: ${person[key]}`);
    
// }

//----------------------------------------------------------

// Problem-3

// Object Method to Calculate Age: instruction

const person2 = {
    name: "Ramchand",
    BirthYear: 2005,
    calculateAge: function(){
        const currentYear = 2025;
        return currentYear - this.BirthYear;
    }
};

console.log(`${person2.name}'s age is: ${person2.calculateAge()}`);





