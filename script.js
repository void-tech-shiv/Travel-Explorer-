// Sample destination data - in a real app this would come from an API
const destinationsData = [
    {
        id: 1,
        name: "Bali, Indonesia",
        description: "Tropical paradise with beautiful beaches and rich culture",
        price: "$899",
        image: "bali"
    },
    {
        id: 2,
        name: "Paris, France",
        description: "City of love with iconic landmarks and exquisite cuisine",
        price: "$1299",
        image: "paris"
    },
    {
        id: 3,
        name: "Kyoto, Japan",
        description: "Historic city with stunning temples and cherry blossoms",
        price: "$1599",
        image: "kyoto"
    },
    {
        id: 4,
        name: "Santorini, Greece",
        description: "Picturesque island with whitewashed buildings and blue domes",
        price: "$1099",
        image: "santorini"
    }
];

// Sample offers data
const offersData = [
    {
        id: 1,
        name: "Beach Resort Deal",
        description: "50% off on all beach resort bookings this summer!",
        discount: "50% OFF",
        validity: "Valid until June 2024"
    },
    {
        id: 2,
        name: "Adventure Package",
        description: "Book 3 adventure tours and get the 4th one free!",
        discount: "BUY 3 GET 1 FREE",
        validity: "Limited time offer"
    },
    {
        id: 3,
        name: "Family Vacation",
        description: "Special family packages with kids stay free!",
        discount: "KIDS STAY FREE",
        validity: "Valid for family bookings"
    }
];

// DOM Elements
const loadDestinationsBtn = document.getElementById('loadDestinations');
const loadOffersBtn = document.getElementById('loadSpecialOffers');
const destinationsList = document.getElementById('destinations-list');
const offersList = document.getElementById('offers-list');

// Function to simulate API call with delay using promises
function fetchDestinations() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(destinationsData);
        }, 1500); // Simulate network delay
    });
}

// Function to simulate fetching special offers
function fetchSpecialOffers() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(offersData);
        }, 1200); // Slightly faster response
    });
}

// Function to display loading indicator
function showLoading(element) {
    element.innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading amazing content...</p>
        </div>
    `;
}

// Function to create destination card HTML with proper image handling
function createDestinationCard(destination) {
    // Using online placeholder images from picsum.photos
    const imageUrls = {
        bali: "https://picsum.photos/seed/bali/300/150",
        paris: "https://picsum.photos/seed/paris/300/150",
        kyoto: "https://picsum.photos/seed/kyoto/300/150",
        santorini: "https://picsum.photos/seed/santorini/300/150"
    };
    
    return `
        <div class="destination-card">
            <div class="destination-image">
                <img src="${imageUrls[destination.image]}" alt="${destination.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/300x150/667eea/ffffff?text=${encodeURIComponent(destination.name)}';">
            </div>
            <div class="destination-info">
                <h3>${destination.name}</h3>
                <p>${destination.description}</p>
                <div class="price">${destination.price}</div>
            </div>
        </div>
    `;
}

// Function to create offer card HTML
function createOfferCard(offer) {
    // Using a generic placeholder image for offers
    return `
        <div class="offer-card">
            <div class="offer-image">
                <img src="https://picsum.photos/seed/offer/300/150" alt="${offer.name}" onerror="this.onerror=null;this.src='https://via.placeholder.com/300x150/ff6b6b/ffffff?text=Special+Offer';">
            </div>
            <div class="offer-info">
                <h3>${offer.name}</h3>
                <p>${offer.description}</p>
                <div class="price">${offer.discount}</div>
                <p><small>${offer.validity}</small></p>
            </div>
        </div>
    `;
}

// Async function to load destinations using await
async function loadDestinations() {
    try {
        showLoading(destinationsList);
        
        // Using await to handle the promise
        const destinations = await fetchDestinations();
        
        // Display destinations
        destinationsList.innerHTML = destinations.map(createDestinationCard).join('');
        
        console.log("Destinations loaded successfully!");
    } catch (error) {
        console.error("Error loading destinations:", error);
        destinationsList.innerHTML = `<p>Error loading destinations. Please try again later.</p>`;
    }
}

// Async function to load special offers using await
async function loadSpecialOffers() {
    try {
        showLoading(offersList);
        
        // Using await to handle the promise
        const offers = await fetchSpecialOffers();
        
        // Display offers
        offersList.innerHTML = offers.map(createOfferCard).join('');
        
        console.log("Special offers loaded successfully!");
    } catch (error) {
        console.error("Error loading special offers:", error);
        offersList.innerHTML = `<p>Error loading special offers. Please try again later.</p>`;
    }
}

// Function to demonstrate promise chaining
function loadBothWithChaining() {
    showLoading(destinationsList);
    showLoading(offersList);
    
    // Chaining promises to load destinations first, then offers
    fetchDestinations()
        .then(destinations => {
            destinationsList.innerHTML = destinations.map(createDestinationCard).join('');
            console.log("Destinations loaded via chaining!");
            
            // Return promise for next step in chain
            return fetchSpecialOffers();
        })
        .then(offers => {
            offersList.innerHTML = offers.map(createOfferCard).join('');
            console.log("Special offers loaded via chaining!");
        })
        .catch(error => {
            console.error("Error in promise chain:", error);
            destinationsList.innerHTML = `<p>Error loading content. Please try again later.</p>`;
            offersList.innerHTML = '';
        });
}

// Event Listeners
loadDestinationsBtn.addEventListener('click', loadDestinations);
loadOffersBtn.addEventListener('click', loadSpecialOffers);

// Optional: Load both on page load using promise chaining
// Uncomment the line below if you want to auto-load content on page load
// loadBothWithChaining();

// Bonus: Demonstrate concurrent API calls using Promise.all
async function loadBothConcurrently() {
    try {
        showLoading(destinationsList);
        showLoading(offersList);
        
        // Using Promise.all to run both API calls concurrently
        const [destinations, offers] = await Promise.all([
            fetchDestinations(),
            fetchSpecialOffers()
        ]);
        
        // Display both sets of data
        destinationsList.innerHTML = destinations.map(createDestinationCard).join('');
        offersList.innerHTML = offers.map(createOfferCard).join('');
        
        console.log("Both destinations and offers loaded concurrently!");
    } catch (error) {
        console.error("Error loading content concurrently:", error);
        destinationsList.innerHTML = `<p>Error loading content. Please try again later.</p>`;
        offersList.innerHTML = '';
    }
}

// Uncomment the line below to see concurrent loading in action
// loadBothConcurrently();

console.log("Travel Explorer App initialized! Click the buttons to load content.");