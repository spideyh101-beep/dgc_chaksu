// Location types for categorization

export const locationTypes = {
  BLOCK: 'Block',
  FLOOR: 'Floor',
  ROOM: 'Room',
  LABORATORY: 'Laboratory',
  CLASSROOM: 'Classroom',
  OFFICE: 'Office',
  LIBRARY: 'Library',
  SEMINAR_HALL: 'Seminar Hall',
  AUDITORIUM: 'Auditorium',
  CAFETERIA: 'Cafeteria',
  RESTROOM: 'Restroom',
  PARKING: 'Parking',
  GATE: 'Gate',
  OTHER: 'Other',
};

export const facilityTypes = {
  LABORATORY: 'Laboratory',
  LIBRARY: 'Library',
  CLASSROOM: 'Classroom',
  OFFICE: 'Office',
  SEMINAR_HALL: 'Seminar Hall',
  AUDITORIUM: 'Auditorium',
  CAFETERIA: 'Cafeteria',
  SPORTS: 'Sports Facility',
  COMPUTER_CENTER: 'Computer Center',
  OTHER: 'Other',
};

export const verificationStatus = {
  PENDING: 'PENDING',
  VERIFIED: 'VERIFIED',
  REJECTED: 'REJECTED',
};

export const locationTypeIcons = {
  [locationTypes.BLOCK]: '🏢',
  [locationTypes.FLOOR]: '📶',
  [locationTypes.ROOM]: '🚪',
  [locationTypes.LABORATORY]: '🔬',
  [locationTypes.CLASSROOM]: '📚',
  [locationTypes.OFFICE]: '💼',
  [locationTypes.LIBRARY]: '📖',
  [locationTypes.SEMINAR_HALL]: '🎤',
  [locationTypes.AUDITORIUM]: '🎭',
  [locationTypes.CAFETERIA]: '🍽️',
  [locationTypes.RESTROOM]: '🚻',
  [locationTypes.PARKING]: '🅿️',
  [locationTypes.GATE]: '🚪',
  [locationTypes.OTHER]: '📍',
};

export default {
  locationTypes,
  facilityTypes,
  verificationStatus,
  locationTypeIcons,
};
