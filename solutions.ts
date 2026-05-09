//Problem 1:
const arryn:number[]=[1, 2, 3, 4, 5, 6];
const newarr:number[]=[];

const filterEvenNumbers=(T:number[])=>{
T.map((num)=>{if(num%2==0)
{
newarr.push(num);
}

})
return newarr;
}





//Problem 2:

let revstring:string="";

const reverseString=(st:string)=>
{
const arr:string[]=[];
const revarr:string[]=[];

for(let i=0;i<st.length;i++)
{
arr.push(st[i]!);
}
for(let i=st.length-1;i>=0;i--)
{
  revarr.push(arr[i]!);
}
 
 return revstring=revarr.join("");


}





//Problem 3:
type StringOnNumber = string | number;

const checkType = (value: StringOnNumber) => {

    if (typeof value === "string") {
        return "String";
    }

    else {
        return "Number";
    }

}



//Problem 4:

const user = {
    id: 1,
    name: "arafat",
    age: 21
};

const getProperty = <T, K extends keyof T>(obj: T, key: K) => {

    return obj[key];

}



//Problem 5:
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}

const myBook: Book = {
    title: "Basic math",
    author: "arafat",
    publishedYear: 2026
}

const toggleReadStatus = (obj: Book) => {

    return {
        ...obj,
        isRead: true
    }

}




//Problem 6:

class Person {
    name:string;
    age:number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

class Student extends Person {
    grade: string;

    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }

    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}





//Problem 7:

const getIntersection = (arr1: number[], arr2: number[]) => {
    return arr1.filter(num => arr2.includes(num));
};




