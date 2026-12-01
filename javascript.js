//let, const, var

// const account = "jdnfjn";
// let name= "shilpi";
// var last="kumari";
// console.log(name);
// console.log(last);
// let lasttonum = Number(name);
// console.log(lasttonum);



//Type conversion

// let num= 33;
// let numtostring= String(num);
// console.log(numtostring);
// console.log(typeof num);
// console.log(typeof numtostring);

//Operation
// let str1= "Shilpi";
// let str2 = " Kumari";
// let name = str1+ str2;
// console.log(name) ;
// console.log("1"+2);
// console.log(1+"2");
// console.log("1"+2+3);
// console.log(1+2+"3");

// comparision
// console.log(2>3);
// console.log(2==2)
// console.log("2"==2);
// console.log(2===2);
// console.log(2==="2");

//Datatype
//It is totall depend how we store our data in memory(callByValue, callByRferance)
//Two type: primitive , non primitive
// primitive data type is callByValue - pass a value /copy of the original /whatever changes are made in the code not in the original file
//7 type of primitve data type: string,Number,Boolen,Null,Undefined,Symbol(to make element unique),BigInt
//Non primitve data type is callByReferance - in this we can make change in original data by using there memory address
//Array, Object
//JavaScript is dynamically type languge we donot need to define there type

//Array & Object

// const hero=["shaktiman", "Spiderman","betma",];
// console.log(hero);
// let menum={
//     name:"burger",
//     priice: 22
// }
// console.log(menum);

// Function

// const myFun = function(){
//     console.log("hellow word");
// }
// console.log(myFun());

//Stack(primitve datatype used) & Heap(non primitve data type used)

// let myInfo= "Shilpi Kumari";
// let selfInfo= myInfo;
// selfInfo="tanya"
// console.log(selfInfo);

// let productdetail={
//     name:"Burger",
//     price: 56,
//     quality: "good"
// }
// let product= productdetail;

//String
// string interpolition (``)

// const detail="shilpi";
// const age=23;
// console.log(`my detai is name ${detail} and age of person ${age} age`)

// const game= new String('shilpi');
// console.log(game[0]);
// console.log(game.__proto__);
// console.log(game.length);
// console.log(game.toUpperCase());
// console.log(game.charAt(3));


//array
//it is shallow copy
// split- it not include last range & not not make changes in orignal array  splice- it include last range and in this origin array get change
const arra=[2,2,3,4,5,6,7];
// console.log(arra[2]);
// const newarra= new Array(1,2,3,3,4,5);
// console.log(newarra[4]);

// console.log(arra.slice(1,3));
// console.log(arra);
// console.log(arra.splice(1,3));
// console.log(arra);


//Object
//singleton object
// const program= new Object()//singleton
// const tinder = {}//nonsingleton
// tinder.name="shilpi";
// tinder.age= 23
// console.log(tinder);
// console.log(Object.keys(tinder));

//spread operator
// to combine the two object and element in separate form 
// const tinder = {}//nonsingleton
// tinder.name="shilpi";
// tinder.age= 23
// console.log(tinder);
// console.log(Object.keys(tinder));
// console.log(Object.values(tinder));
// console.log(Object.entries(tinder));

//Object destructure

// const course={
//     name: "javascript",
//     price: 256,
//     duration: 1,
//     time: "Morning"
// }
// console.log(course.time);
// const {time: t}=course;
// console.log(t);

//Function

// function mydetails (){
//     console.log("shilpi kumari")
// }
// console.log(mydetails());

function sum(n1, n2){
    console.log(n1+n2);
}
//console.log(sum(2,3));
// const result= sum(2,5);
// const value= result;

// console.log(value);// output will be undefined because here we defined the function but that function is not returning anything for this


// function add(n1,n2){
//     let value=n1+n2;
//     return value;
// }

// const main= add(5,7);
// console.log(main);// here we will get the output in this we make the function return type so it return some value that we will store in any variable

const product={
    produnctname:"Chips",
    Producttype:"food",
    productprice:45,
    productuse: "eat"
}
function productinfo(anyobject){
    console.log(`pruduct name is ${product.produnctname} is used for ${product.productuse}`);
}
console.log(productinfo());
