// Helper generators for JSON-LD structured schemas

export function getRestaurantSchema(branches = []) {
  const defaultBranch = branches[0] || {
    name: 'Zaikedar Hyderabadi Flagship',
    address: '12, Royal Plaza, Banjara Hills, Hyderabad, 500034',
    phone: '+91 99999 99999'
  };

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    'name': 'Zaikedar Hyderabadi',
    'image': 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=800&auto=format&fit=crop',
    'priceRange': '$$',
    'telephone': defaultBranch.phone,
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': defaultBranch.address,
      'addressLocality': 'Hyderabad',
      'addressRegion': 'Telangana',
      'postalCode': '500034',
      'addressCountry': 'IN'
    },
    'servesCuisine': ['Hyderabadi', 'Indian', 'Biryani'],
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        'opens': '11:00',
        'closes': '23:30'
      },
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Saturday', 'Sunday'],
        'opens': '11:00',
        'closes': '00:00'
      }
    ]
  };
}

export function getAggregateRatingSchema(count, average) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    'name': 'Zaikedar Hyderabadi Dining',
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': average || '4.9',
      'reviewCount': count || '10'
    }
  };
}
