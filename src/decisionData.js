export const decisionCategories = {
  Travel: {
    title: "⏳ Real-Time Travel Choices",
    options: [
      {
        id: 'metro',
        title: 'Metro Rail Express',
        description: 'Bypasses surface traffic entirely. High-speed electric transit.',
        ecoImpact: '🌱 Emits 0.1kg CO₂ — Equivalent to planting 1 tree!',
        metricBadge: '⚡ Fastest & Cleanest',
        coinsReward: 120,
        isRecommended: true
      },
      {
        id: 'bike-taxi',
        title: 'Electric Bike Taxi',
        description: 'Fast single-rider navigation. Avoids major congestion lanes.',
        ecoImpact: '🛵 Emits 0.5kg CO₂ — 60% lower than standard combustion cars.',
        metricBadge: '💰 Most Budget Friendly',
        coinsReward: 60,
        isRecommended: false
      },
      {
        id: 'cab',
        title: 'Private Ride-Hailing Cab',
        description: 'Individual internal combustion vehicle traveling through gridlock.',
        ecoImpact: '⚠️ Emits 2.8kg CO₂ — High ambient road impact.',
        metricBadge: '🛑 4x More Emissions',
        coinsReward: 10,
        isRecommended: false
      }
    ]
  },
  Food: {
    title: "🍔 Sustainable Dining Choices",
    options: [
      {
        id: 'plant-meal',
        title: 'Plant-Based Gourmet Meal',
        description: 'Prepared using locally sourced, organic agricultural items.',
        ecoImpact: '🌱 70% lower production emissions than livestock equivalents.',
        metricBadge: '🌟 Earth First',
        coinsReward: 100,
        isRecommended: true
      },
      {
        id: 'local-rest',
        title: 'Partnered Local Restaurant',
        description: 'Sourced within a 5km operational radius, reducing food-mile freight.',
        ecoImpact: '🚚 Eliminates long-haul logistic transport footprints.',
        metricBadge: '🏪 Supports Neighborhoods',
        coinsReward: 70,
        isRecommended: false
      },
      {
        id: 'reusable-pkg',
        title: 'Standard Meal + Zero-Waste Circular Packaging',
        description: 'Delivered in a returnable sanitized container system.',
        ecoImpact: '♻️ Prevents 45g of single-use microplastic waste.',
        metricBadge: '📦 Plastic-Free Delivery',
        coinsReward: 50,
        isRecommended: false
      }
    ]
  }
};