// Importing database functions. DO NOT MODIFY THIS LINE.
import { central, db1, db2, db3, vault } from "./databases.mjs";

async function getUserData(id) {
    const dbs = {
        db1: db1,
        db2: db2,
        db3: db3
    };
    try {
        if(isNaN(id) || id == undefined) throw new Error(`Incorrect ID Input`);

        const returnedValue = await central(id);
        // console.log(returnedValue)

        const basicInfo = await dbs[returnedValue](id);
        // console.log(basicInfo)

        const secureInfo = await vault(id)
        // console.log(secureInfo)

        return{id, ...basicInfo, ...secureInfo}
    }
    catch (error) {
        console.error("error getting DB from central", error)
    }
}

// getUserData(4).then(res => console.log(res))

console.log(await getUserData(4)) // logging data by using await within the console log
// let res = await getUserData(4) // caching the async function and logging it this way
// console.log(res)

// Using an IIFE to log the data without using then
// async function getData() { 
//     let res = await getUserData(4)
//     console.log(res)
// }

// getData()

// Expected Output
// {
//     id: number,
//     name: string,
//     username: string,
//     email: string,
//     address: {
//       street: string,
//       suite: string,
//       city: string,
//       zipcode: string,
//       geo: {
//         lat: string,
//         lng: string
//       }
//     },
//     phone: string,
//     website: string,
//     company: {
//       name: string,
//       catchPhrase: string,
//       bs: string
//     }
// }
