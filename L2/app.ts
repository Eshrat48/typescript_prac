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

enum Role {admin, aurthor, read_user_only}

const person = {
    name : "Nova",
    age : 23,
    skills : ["React.js" , "Node.js"],
    products : [ "Mpbile", 220],
    role : Role.read_user_only,
}

if (person.role === Role.admin) {
    console.log("is admin");
} else if (person.role === Role.aurthor) {
    console.log("is aurthor admin");
} else if (person.role === Role.read_user_only ){
    console.log(" is read user only");
}