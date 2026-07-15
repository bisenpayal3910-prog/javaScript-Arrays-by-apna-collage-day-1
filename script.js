//  ARRAYS IN JAVASCRIPT
// ---Collection Of Items
//                                                    note-- String =immutable;   
//                                                           array = mutable;

// ------Create Array -------//

let heroes =["ironman", "thor", "batman"];

//  info......

let info =["rahul", 86, "delhi"];
console.log(info)
console.log(info.length)
console.log(typeof info)


// marks.......

let marks =[20,40,60,60,70];
marks[2] =50
console.log(marks);
console.log(marks.length);
console.log(typeof marks);

console.log(marks[0]);
console.log(marks[5])


// ____________Looping over an array____________
// ---- print all elements of an array -----

let heroess =["ironman", "thor", "batman","Spiderman", "hulk"];

for(let i = 0; i< heroess.length; i++){
    console.log(heroess[i])
}


// for of
for(let hero of heroess){
    console.log(hero);
}


// city for of loop

let cities= ["delhi", "pune", "mumbai", "gujrat", "hyderaba"];

for(let city of cities){
    console.log(city.toUpperCase())
}


// let's Practice question-------------
// find the average marks of the entire class

let studentsMark =[85,97,44,37,60]
let sum = 0;
for(let value of studentsMark){
    sum += value
   
}
 let average = sum/studentsMark.length

    console.log(average)

    

// All items have an offer 10% OFF on them change the array to store final price after applying affer

let items = [250,645,400, 900,480,50];
let offer =0;

for(let i = 0; i<items.length; i++){
    
 offer = items[i]/10;
 items[i] -= offer
  
}

  console.log(items)
