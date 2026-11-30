const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
  },
  {
    title: "Historic Canal House",
    description:
      "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Private Island Retreat",
    description:
      "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description:
      "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
  },
  {
    title: "Historic Brownstone in Boston",
    description:
      "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Boston",
    country: "United States",
  },
  {
    title: "Beachfront Bungalow in Bali",
    description:
      "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
  },
  {
    title: "Mountain View Cabin in Banff",
    description:
      "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Banff",
    country: "Canada",
  },
  {
    title: "Art Deco Apartment in Miami",
    description:
      "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Miami",
    country: "United States",
  },
  {
    title: "Tropical Villa in Phuket",
    description:
      "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
  },
  {
    title: "Historic Castle in Scotland",
    description:
      "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Scottish Highlands",
    country: "United Kingdom",
  },
  {
    title: "Desert Oasis in Dubai",
    description:
      "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 5000,
    location: "Dubai",
    country: "United Arab Emirates",
  },
  {
    title: "Rustic Log Cabin in Montana",
    description:
      "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Montana",
    country: "United States",
  },
  {
    title: "Beachfront Villa in Greece",
    description:
      "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Mykonos",
    country: "Greece",
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description:
      "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 750,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Historic Cottage in Charleston",
    description:
      "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Charleston",
    country: "United States",
  },
  {
    title: "Modern Apartment in Tokyo",
    description:
      "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description:
      "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New Hampshire",
    country: "United States",
  },
  {
    title: "Luxury Villa in the Maldives",
    description:
      "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
  },
  {
    title: "Ski Chalet in Aspen",
    description:
      "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Secluded Beach House in Costa Rica",
    description:
      "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Luxury Beach Villa",
    description: "A stunning private villa with ocean views, a swimming pool and spacious interiors.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811" },
    price: 6500,
    location: "North Goa",
    country: "India",
    geometry: { type: "Point", coordinates: [73.8278, 15.2993] }
  },
  {
    title: "Mountain View Cottage",
    description: "A cozy wooden cottage surrounded by pine forests and beautiful mountain scenery.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
    price: 2800,
    location: "Manali, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.1892, 32.2396] }
  },
  {
    title: "Modern City Apartment",
    description: "A stylish apartment with modern furniture and beautiful city skyline views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" },
    price: 3500,
    location: "Mumbai, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [72.8777, 19.0760] }
  },
  {
    title: "Riverside Wooden Cabin",
    description: "A peaceful cabin near the river, perfect for a relaxing weekend getaway.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
    price: 2200,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [78.2676, 30.0869] }
  },
  {
    title: "Royal Heritage Haveli",
    description: "Experience royal hospitality in this beautifully restored traditional Rajasthani haveli.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" },
    price: 5200,
    location: "Jaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [75.7873, 26.9124] }
  },
  {
    title: "Private Pool Retreat",
    description: "Enjoy a luxurious private pool, comfortable bedrooms and peaceful surroundings.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
    price: 7500,
    location: "Lonavala, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [73.4062, 18.7546] }
  },
  {
    title: "Glass House in the Hills",
    description: "A unique glass house offering panoramic views of green valleys and mountains.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
    price: 3800,
    location: "Mussoorie, Uttarakhand",
    country: "India",
    geometry: { type: "Point", coordinates: [78.0644, 30.4598] }
  },
  {
    title: "Peaceful Farmhouse",
    description: "A spacious farmhouse surrounded by greenery, ideal for families and groups.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef" },
    price: 3000,
    location: "Indore, Madhya Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [75.8577, 22.7196] }
  },
  {
    title: "Snow View Mountain Lodge",
    description: "A comfortable mountain lodge with breathtaking views of snow-covered peaks.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
    price: 4200,
    location: "Shimla, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.1734, 31.1048] }
  },
  {
    title: "Luxury Houseboat Stay",
    description: "Experience a memorable stay on a traditional houseboat with beautiful lake views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1540541338287-41700207dee6" },
    price: 5500,
    location: "Srinagar, Jammu and Kashmir",
    country: "India",
    geometry: { type: "Point", coordinates: [74.7973, 34.0837] }
  },
  {
    title: "Desert Luxury Camp",
    description: "Enjoy a luxury tent stay under the stars with an unforgettable desert atmosphere.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7" },
    price: 4000,
    location: "Jaisalmer, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [70.9083, 26.9157] }
  },
  {
    title: "Cozy Studio Apartment",
    description: "A compact and modern studio with everything needed for a comfortable city stay.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267" },
    price: 1800,
    location: "Bhopal, Madhya Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.4126, 23.2599] }
  },
  {
    title: "Tropical Garden Villa",
    description: "A beautiful villa surrounded by tropical gardens and peaceful natural scenery.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1613977257363-707ba9348227" },
    price: 5800,
    location: "Kochi, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [76.2673, 9.9312] }
  },
  {
    title: "Luxury Penthouse",
    description: "An elegant penthouse with modern interiors, spacious balconies and city views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d" },
    price: 8500,
    location: "Bengaluru, Karnataka",
    country: "India",
    geometry: { type: "Point", coordinates: [77.5946, 12.9716] }
  },
  {
    title: "Beachside Wooden Cottage",
    description: "A charming cottage just steps away from the beach, perfect for couples.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2" },
    price: 3200,
    location: "Alibaug, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [72.8727, 18.6414] }
  },
  {
    title: "Forest Treehouse",
    description: "A unique treehouse surrounded by lush forests and beautiful natural views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8" },
    price: 2900,
    location: "Wayanad, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [76.1320, 11.6854] }
  },
  {
    title: "Traditional Kerala Villa",
    description: "A traditional Kerala-style home featuring wooden architecture and a garden.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" },
    price: 4500,
    location: "Alleppey, Kerala",
    country: "India",
    geometry: { type: "Point", coordinates: [76.3388, 9.4981] }
  },
  {
    title: "Lakeside Luxury Resort",
    description: "A relaxing property overlooking a beautiful lake with premium amenities.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d" },
    price: 7000,
    location: "Udaipur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [73.7125, 24.5854] }
  },
  {
    title: "Minimalist Designer Home",
    description: "A beautifully designed minimalist home with elegant furniture and natural lighting.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c" },
    price: 3600,
    location: "Pune, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [73.8567, 18.5204] }
  },
  {
    title: "Adventure Mountain Camp",
    description: "A scenic camping experience with mountain views and outdoor activities nearby.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d" },
    price: 1600,
    location: "Kasol, Himachal Pradesh",
    country: "India",
    geometry: { type: "Point", coordinates: [77.3152, 32.0098] }
  },
  {
    title: "Luxury Heritage Palace",
    description: "Stay in a grand heritage property featuring traditional architecture and elegant rooms.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0" },
    price: 9500,
    location: "Jodhpur, Rajasthan",
    country: "India",
    geometry: { type: "Point", coordinates: [73.0243, 26.2389] }
  },
  {
    title: "Modern Beach Apartment",
    description: "A bright apartment with modern interiors and easy access to popular beaches.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d" },
    price: 3900,
    location: "Pondicherry",
    country: "India",
    geometry: { type: "Point", coordinates: [79.8083, 11.9416] }
  },
  {
    title: "Hilltop Sunrise Cottage",
    description: "Wake up to stunning sunrise views from this peaceful hilltop cottage.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
    price: 3100,
    location: "Ooty, Tamil Nadu",
    country: "India",
    geometry: { type: "Point", coordinates: [76.6950, 11.4102] }
  },
  {
    title: "Private Garden Bungalow",
    description: "A spacious bungalow with a private garden, outdoor seating and cozy interiors.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1613977257363-707ba9348227" },
    price: 3400,
    location: "Nagpur, Maharashtra",
    country: "India",
    geometry: { type: "Point", coordinates: [79.0882, 21.1458] }
  },
  {
    title: "Luxury Snow Retreat",
    description: "A premium mountain retreat with warm interiors and spectacular Himalayan views.",
    image: { filename: "listingimage", url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739" },
    price: 6200,
    location: "Gulmarg, Jammu and Kashmir",
    country: "India",
    geometry: { type: "Point", coordinates: [74.3805, 34.0484] }
  }
];

module.exports = { data: sampleListings };