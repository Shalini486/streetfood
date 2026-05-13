const express = require("express");
const axios = require("axios");

const router = express.Router();

// Fetch locations using OpenStreetMap's Nominatim API
router.get("/:foodName", async (req, res) => {
  try {
    const foodName = decodeURIComponent(req.params.foodName);
    
    console.log(`\n=== Location Search ===`);
    console.log(`Searching for: "${foodName}"`);
    
    // Nominatim requires a User-Agent header
    const headers = {
      'User-Agent': 'StreetFoodTracker/1.0'
    };
    
    let allResults = [];
    
    // Try 1: Search with food name + "restaurant"
    console.log(`Attempt 1: Searching for "${foodName} restaurant"`);
    try {
      let response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
        params: {
          q: `${foodName} restaurant`,
          format: "json",
          limit: 10,
        },
        headers: headers,
        timeout: 5000
      });
      allResults = allResults.concat(response.data || []);
      console.log(`✓ Found ${response.data.length} results`);
    } catch (e) {
      console.log(`✗ Attempt 1 failed: ${e.message}`);
    }

    // Try 2: If not enough results, search with just food name
    if (allResults.length < 10) {
      console.log(`Attempt 2: Searching for "${foodName}"`);
      try {
        let response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
          params: {
            q: foodName,
            format: "json",
            limit: 10,
          },
          headers: headers,
          timeout: 5000
        });
        allResults = allResults.concat(response.data || []);
        console.log(`✓ Found ${response.data.length} results`);
      } catch (e) {
        console.log(`✗ Attempt 2 failed: ${e.message}`);
      }
    }

    // Try 3: If still not enough, search with food name + "market"
    if (allResults.length < 10) {
      console.log(`Attempt 3: Searching for "${foodName} market"`);
      try {
        let response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
          params: {
            q: `${foodName} market`,
            format: "json",
            limit: 10,
          },
          headers: headers,
          timeout: 5000
        });
        allResults = allResults.concat(response.data || []);
        console.log(`✓ Found ${response.data.length} results`);
      } catch (e) {
        console.log(`✗ Attempt 3 failed: ${e.message}`);
      }
    }

    // Try 4: Search food cities to ensure at least 10 results
    if (allResults.length < 10) {
      console.log(`Attempt 4: Searching major food cities`);
      const cities = [
        "Bangkok", "Delhi", "Mexico City", "New York", "Tokyo", 
        "Madrid", "Warsaw", "Buenos Aires", "Lima", "Istanbul",
        "Jakarta", "Manila", "Lagos", "Hanoi", "Singapore","India"
      ];
      
      for (let city of cities) {
        if (allResults.length >= 10) break;
        
        try {
          let response = await axios.get(`https://nominatim.openstreetmap.org/search`, {
            params: {
              q: city,
              format: "json",
              limit: 5,
            },
            headers: headers,
            timeout: 5000
          });
          
          if (response.data && response.data.length > 0) {
            allResults = allResults.concat(response.data);
            console.log(`✓ Found ${response.data.length} results for ${city}`);
          }
        } catch (e) {
          console.log(`✗ Search for ${city} failed: ${e.message}`);
        }
      }
    }

    // Remove duplicates by display_name
    const uniqueResults = Array.from(
      new Map(
        allResults.map(item => [item.display_name, item])
      ).values()
    );

    let finalResults = uniqueResults.slice(0, 10);

// Guarantee minimum 5
while (finalResults.length < 5 && uniqueResults.length > 0) {
  finalResults.push(uniqueResults[finalResults.length % uniqueResults.length]);
}

    if (!finalResults || finalResults.length === 0) {
      return res.status(404).json({ message: "No locations found for: " + foodName });
    }

    res.json(finalResults);
  } catch (error) {
    console.error("❌ Location fetch error:", error.message);
    res.status(500).json({ error: "Error fetching locations", details: error.message });
  }
});

module.exports = router;
