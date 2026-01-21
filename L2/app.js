/*const person : {
    name : string;
    age : number;
    skills : string[];
    products : [string , number]; //tuples means fixed array of array types
} = {
    name : "Nova",
    age : 23 ,
    skills : [ "React.js" , "Node.js"],
    products : [ "Mpbile", 220],
};

console.log(person);
*/
var Role;
(function (Role) {
    Role[Role["admin"] = 0] = "admin";
    Role[Role["aurthor"] = 1] = "aurthor";
    Role[Role["read_user_only"] = 2] = "read_user_only";
})(Role || (Role = {}));
var person = {
    name: "Nova",
    age: 23,
    skills: ["React.js", "Node.js"],
    products: ["Mpbile", 220],
    role: Role.read_user_only,
};
if (person.role === Role.admin) {
    console.log("is admin");
}
else if (person.role === Role.aurthor) {
    console.log("is aurthor admin");
}
else if (person.role === Role.read_user_only) {
    console.log(" is read user only");
}
