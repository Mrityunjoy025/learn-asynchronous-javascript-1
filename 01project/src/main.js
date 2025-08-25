import './style.css'

let stocks = {
  Fruits: ["Strawberry", "Grapes", "Banana", "Apple"],
  liquid: ["Water", "Ice"],
  holder: ["cone", "cup", "stick"],
  toppings: ["Chocolates", "Peanuts", "Jelly Beans", "Cashews"]
};

let is_shop_open = true;

function time(ms){
  return new Promise((resolve, reject) => {
    if(is_shop_open){
      setTimeout(resolve, ms);
    } else {
      reject(console.log("Shop is closed."))
    }
  })
}

async function kitchen(){
  try{
     await time(2000)
     console.log(`${stocks.Fruits[0]}`)
 
     await time(1000)
     console.log("Start the production.")

     await time(2000)
     console.log("Cut the fruits.")

     await  time(1000)
     console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added.`)

     await time(1000)
     console.log("Start the machine.")

     await time(2000)
     console.log(`Ice-cream placed on ${stocks.holder[0]}.`)

     await time(3000)
     console.log(`${stocks.toppings[2]} was selected.`)

     await time(2000)
     console.log("Serve ice-cream.")

  } catch(error){
    console.log("The customer left ", error)
  } finally {
    await time(1000)
    console.log("Day ended , shop is closed.")
  }
}

kitchen();













































/*let toppings_choice = () => {
  return new Promise((resolve, reject) =>{
    setTimeout(() =>{
      resolve(
        console.log('Which topping would you love?')
      )
      },3000)
  })
}

async function kitchen () {
console.log(" A ");
console.log(" B ");
console.log(" C ");

await toppings_choice()

console.log(" D ");
console.log(" E ");
}

kitchen();

console.log("cleaning the dishes.")
console.log("cleaning the tables.")
console.log("taking other orders.")

let order = (time, work) => {
  return new Promise((resolve,reject) => {
    if(is_shop_open){
     setTimeout(() =>{
     resolve(work()); 
     },time)
    } else{
      setTimeout(()=>{
     reject(console.log("Our shop is closed."))
      },500)
      }
  })
}
order(2000,() => console.log(`${stocks.Fruits[0]} was selected.`))
.then(()=>{
  return order(1000, () => console.log("Production has started."))
})
.then(()=>{
  return order(2000, () => console.log("The fruit was chopped."))
})
.then(()=>{
  return order(2000, () => console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added.`))
})
.then(() => {
  return order(1000, () => console.log("Start the machine.") )
})
.then(() =>{
  return order(2000, () =>{
    console.log(`Ice-cream placed on ${stocks.holder[0]}.`)
  })
})
.then(() => {
  return order(2000,() =>{
    console.log(`${stocks.toppings[0]} was selected.`)
  })
})
.then(() =>{
  return order(3000, ()=> console.log("Ice-cream is served."))
})
.catch(()=>{
  setTimeout(()=>{
 console.log("Customer left.")
  },1000)
})
.then(()=>{
  setTimeout(()=>{
   console.log("Day ended, work is finished.")
  },2000)
  
})



let order = (Fruit_name, call_production) => {
  setTimeout(()=>{
    console.log(`${stocks.Fruits[Fruit_name]} was selected.`);
    call_production();
  },2000)
   
}

let production = () => {
  setTimeout(() => {
   console.log("Order received, starting production.");
     
      setTimeout(() => {
        console.log("The fruit has  been chopped. ")

         setTimeout(()=>{
          console.log(`${stocks.liquid[0]} and ${stocks.liquid[1]} was added .`)
           
            setTimeout(()=>{
              console.log("Machine has started.")
               
                 setTimeout(()=>{
                  console.log(`Ice-cream was placed on ${stocks.holder[0]}`)

                    setTimeout(()=>{
                      console.log(`${stocks.toppings[0]} was added as toppings.`)

                      setTimeout(()=>{
                        console.log("Serve the ice-cream.")
                      },1000)
                    },1000)
                 }, 1000)
            },1000)
         },1000)
      },2000)
  }, 1000);
  
};

order(0, production);*/


document.querySelector('#app').innerHTML = `
  <div>
   <h1>Hello world</h1>
  </div>
`


