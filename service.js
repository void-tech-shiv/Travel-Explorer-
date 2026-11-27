"use strict";
const destinationsData=[
  {
    "id": "bali",
    "name": "Bali, Indonesia",
    "description": "Tropical beaches and rich cultural traditions.",
    "price": 899,
    "art": "bali"
  },
  {
    "id": "paris",
    "name": "Paris, France",
    "description": "Iconic landmarks, art and distinctive cuisine.",
    "price": 1299,
    "art": "paris"
  },
  {
    "id": "kyoto",
    "name": "Kyoto, Japan",
    "description": "Historic temples, gardens and cherry blossoms.",
    "price": 1599,
    "art": "kyoto"
  },
  {
    "id": "santorini",
    "name": "Santorini, Greece",
    "description": "Whitewashed architecture and blue-domed buildings.",
    "price": 1099,
    "art": "santorini"
  }
];
const offersData=[
  {
    "id": 1,
    "name": "Beach Resort Deal",
    "description": "Illustrative percentage discount on resort bookings.",
    "discount": "50% OFF"
  },
  {
    "id": 2,
    "name": "Adventure Package",
    "description": "Example multi-tour promotion.",
    "discount": "BUY 3 GET 1"
  },
  {
    "id": 3,
    "name": "Family Vacation",
    "description": "Example family accommodation promotion.",
    "discount": "KIDS STAY FREE"
  }
];
function createTravelService({destinations,offers,wait=ms=>new Promise(resolve=>setTimeout(resolve,ms)),delayDestinations=1500,delayOffers=1200}){
 function request(data,delay,fail){return wait(delay).then(()=>{if(fail)throw new Error("Simulated network failure");return data.map(item=>({...item}));});}
 const fetchDestinations=(fail=false)=>request(destinations,delayDestinations,fail);
 const fetchSpecialOffers=(fail=false)=>request(offers,delayOffers,fail);
 function loadSequential(fail=false){return fetchDestinations(fail).then(d=>fetchSpecialOffers(fail).then(o=>({destinations:d,offers:o})));}
 async function loadConcurrent(fail=false){const [d,o]=await Promise.all([fetchDestinations(fail),fetchSpecialOffers(fail)]);return {destinations:d,offers:o};}
 return {fetchDestinations,fetchSpecialOffers,loadSequential,loadConcurrent};
}
function filterDestinations(rows,query="",sort="featured"){const q=String(query).trim().toLowerCase();const result=rows.filter(d=>(d.name+" "+d.description).toLowerCase().includes(q));if(sort==="low")result.sort((a,b)=>a.price-b.price);if(sort==="high")result.sort((a,b)=>b.price-a.price);return result;}
if(typeof module!=="undefined"&&module.exports)module.exports={destinationsData,offersData,createTravelService,filterDestinations};
