// Matching algorithm for Abbotsford City Carpool
// Matches drivers with passengers based on routes, time, and preferences

/**
 * Calculate compatibility score between two rides
 * @param {Object} ride1 - First ride (offer or request)
 * @param {Object} ride2 - Second ride (must be opposite type)
 * @returns {Object} - Match result with score and type
 */
export function calculateMatch(ride1, ride2) {
  // Can't match two offers or two requests
  if (ride1.type === ride2.type) {
    return { match: false, score: 0, matchType: 'none' };
  }

  let compatibilityScore = 0;
  let matchType = 'none';

  // 1. Location Matching (50 points max)
  const locationScore = calculateLocationScore(
    ride1.fromLocation,
    ride1.toLocation,
    ride2.fromLocation,
    ride2.toLocation
  );
  
  compatibilityScore += locationScore.score;
  matchType = locationScore.type;

  // If no route overlap at all, return no match
  if (locationScore.score === 0) {
    return { match: false, score: 0, matchType: 'none' };
  }

  // 2. Time Matching (30 points max)
  const timeScore = calculateTimeScore(
    ride1.date,
    ride1.time,
    ride2.date,
    ride2.time,
    ride1.flexibleTime,
    ride2.flexibleTime
  );
  
  compatibilityScore += timeScore;

  // If time difference is too large, return no match
  if (timeScore === 0) {
    return { match: false, score: 0, matchType: 'none' };
  }

  // 3. Capacity Check (10 points)
  const offer = ride1.type === 'offer' ? ride1 : ride2;
  const request = ride1.type === 'request' ? ride1 : ride2;
  
  const capacityScore = calculateCapacityScore(
    offer.availableSeats,
    request.passengers
  );
  
  compatibilityScore += capacityScore;

  // If capacity doesn't work, return no match
  if (capacityScore === 0) {
    return { match: false, score: 0, matchType: 'none' };
  }

  // 4. User Preferences (10 points bonus)
  // This can be expanded based on user preferences like verified only, students only, etc.
  const preferenceScore = 10; // Default bonus for now
  compatibilityScore += preferenceScore;

  // Total score out of 100
  const finalScore = Math.min(100, compatibilityScore);

  return {
    match: finalScore >= 50, // Minimum 50% match required
    score: finalScore,
    matchType: matchType,
    details: {
      locationScore: locationScore.score,
      timeScore: timeScore,
      capacityScore: capacityScore
    }
  };
}

/**
 * Calculate location compatibility score
 * Checks for exact matches and partial route overlaps
 */
function calculateLocationScore(from1, to1, from2, to2) {
  // Exact match (both locations same)
  if (from1 === from2 && to1 === to2) {
    return { score: 50, type: 'exact' };
  }

  // Check for partial matches
  let score = 0;
  let type = 'none';

  // Same starting point
  if (from1 === from2) {
    score += 15;
    type = 'partial';
  }

  // Same destination
  if (to1 === to2) {
    score += 15;
    type = 'partial';
  }

  // One ride's destination is along the route of another
  // This is simplified - in real app would use actual map routes
  if (isAlongRoute(from1, to1, from2) || isAlongRoute(from1, to1, to2)) {
    score += 20;
    type = 'partial';
  }

  return { score, type };
}

/**
 * Check if a location is along a route
 * Simplified version - in production would use Google Maps API
 */
function isAlongRoute(routeStart, routeEnd, checkLocation) {
  // Common routes in Abbotsford
  const routes = {
    'Clearbrook-UFV Campus': ['Mill Lake', 'Abbotsford Centre'],
    'UFV Campus-Clearbrook': ['Abbotsford Centre', 'Mill Lake'],
    'Mill Lake-Downtown Abbotsford': ['Abbotsford Centre'],
    'Downtown Abbotsford-Mill Lake': ['Abbotsford Centre'],
    'Clearbrook-Langley (BC)': ['UFV Campus', 'Abbotsford Centre'],
    'Langley (BC)-Clearbrook': ['Abbotsford Centre', 'UFV Campus']
  };

  const routeKey = `${routeStart}-${routeEnd}`;
  const locationsOnRoute = routes[routeKey] || [];

  return locationsOnRoute.includes(checkLocation);
}

/**
 * Calculate time compatibility score
 * Considers date, time, and flexibility
 */
function calculateTimeScore(date1, time1, date2, time2, flex1, flex2) {
  // Must be same date
  if (date1 !== date2) {
    return 0;
  }

  // Parse times
  const [hours1, minutes1] = time1.split(':').map(Number);
  const [hours2, minutes2] = time2.split(':').map(Number);

  const totalMinutes1 = hours1 * 60 + minutes1;
  const totalMinutes2 = hours2 * 60 + minutes2;

  const timeDifference = Math.abs(totalMinutes1 - totalMinutes2);

  // Exact time match
  if (timeDifference === 0) {
    return 30;
  }

  // Within 15 minutes
  if (timeDifference <= 15) {
    return 25;
  }

  // Within 30 minutes (only if at least one has flexibility)
  if (timeDifference <= 30 && (flex1 || flex2)) {
    return 20;
  }

  // Within 45 minutes (only if both have flexibility)
  if (timeDifference <= 45 && flex1 && flex2) {
    return 15;
  }

  // Within 60 minutes (only if both have flexibility)
  if (timeDifference <= 60 && flex1 && flex2) {
    return 10;
  }

  // Time difference too large
  return 0;
}

/**
 * Calculate capacity compatibility score
 */
function calculateCapacityScore(availableSeats, requestedSeats) {
  // Ensure both are numbers
  const available = parseInt(availableSeats);
  const requested = parseInt(requestedSeats);

  // Not enough seats
  if (available < requested) {
    return 0;
  }

  // Perfect fit or close
  if (available === requested || available === requested + 1) {
    return 10;
  }

  // Good fit
  return 8;
}

/**
 * Find all matches for a given ride from a list of rides
 * @param {Object} ride - The ride to find matches for
 * @param {Array} ridesList - List of all available rides
 * @param {number} minScore - Minimum compatibility score (default 50)
 * @returns {Array} - Array of matches sorted by score
 */
export function findMatches(ride, ridesList, minScore = 50) {
  const matches = [];

  for (const otherRide of ridesList) {
    // Skip same ride
    if (otherRide.id === ride.id) continue;

    // Skip if same user
    if (otherRide.userId === ride.userId) continue;

    const matchResult = calculateMatch(ride, otherRide);

    if (matchResult.match && matchResult.score >= minScore) {
      matches.push({
        ride: otherRide,
        compatibility: matchResult.score,
        matchType: matchResult.matchType,
        details: matchResult.details
      });
    }
  }

  // Sort by compatibility score (highest first)
  matches.sort((a, b) => b.compatibility - a.compatibility);

  return matches;
}

/**
 * Calculate distance between two locations (simplified)
 * In production, would use Google Maps Distance Matrix API
 */
export function calculateDistance(location1, location2) {
  // Simplified distances in km between common Abbotsford locations
  const distances = {
    'Clearbrook-UFV Campus': 5,
    'UFV Campus-Clearbrook': 5,
    'Mill Lake-Downtown Abbotsford': 3,
    'Downtown Abbotsford-Mill Lake': 3,
    'Clearbrook-Mill Lake': 4,
    'Mill Lake-Clearbrook': 4,
    'UFV Campus-Abbotsford Centre': 6,
    'Abbotsford Centre-UFV Campus': 6,
    'Clearbrook-Langley (BC)': 15,
    'Langley (BC)-Clearbrook': 15,
    'UFV Campus-Langley (BC)': 18,
    'Langley (BC)-UFV Campus': 18
  };

  const key = `${location1}-${location2}`;
  return distances[key] || 10; // Default 10km if not found
}

export default {
  calculateMatch,
  findMatches,
  calculateDistance
};
