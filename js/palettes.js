// ============================================================
// VEXILLUM — Colour Palettes
// Curated sets of colours that work well together in flags
// ============================================================

const PALETTES = [
  {
    id: 'heraldic',
    name: 'Heraldic Tinctures',
    bases: ['#C8102E', '#003087', '#005C2E', '#FFD700', '#6B2D8B'],
    colors: [
      { hex: '#C8102E', name: 'Gules' },
      { hex: '#003087', name: 'Azure' },
      { hex: '#005C2E', name: 'Vert' },
      { hex: '#1C1C1C', name: 'Sable' },
      { hex: '#FFD700', name: 'Or' },
      { hex: '#FFFFFF', name: 'Argent' },
      { hex: '#6B2D8B', name: 'Purpure' },
      { hex: '#C46210', name: 'Tenné' },
      { hex: '#808080', name: 'Cendrée' },
      { hex: '#5B92C8', name: 'Bleu Celeste' },
    ]
  },
  {
    id: 'nordic',
    name: 'Nordic',
    bases: ['#003580', '#C60C30', '#006AA7', '#FECC02', '#D4A017'],
    colors: [
      { hex: '#003580', name: 'Deep Navy' },
      { hex: '#C60C30', name: 'Scarlet' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#FECC02', name: 'Gold' },
      { hex: '#006AA7', name: 'Swedish Blue' },
      { hex: '#003897', name: 'Finnish Blue' },
      { hex: '#EF2B2D', name: 'Nordic Red' },
      { hex: '#002868', name: 'Midnight' },
      { hex: '#F0F0F0', name: 'Ice' },
      { hex: '#D4A017', name: 'Amber' },
    ]
  },
  {
    id: 'pan-african',
    name: 'Pan-African',
    bases: ['#CE1126', '#009A44', '#FCD116', '#1C1C1C', '#4169E1'],
    colors: [
      { hex: '#009A44', name: 'African Green' },
      { hex: '#FCD116', name: 'Gold' },
      { hex: '#CE1126', name: 'Red' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#006400', name: 'Forest' },
      { hex: '#FF8C00', name: 'Orange' },
      { hex: '#8B0000', name: 'Dark Red' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#4169E1', name: 'Royal Blue' },
      { hex: '#FFE066', name: 'Light Gold' },
    ]
  },
  {
    id: 'islamic',
    name: 'Islamic',
    bases: ['#006600', '#C8102E', '#FFD700', '#003087', '#9B59B6'],
    colors: [
      { hex: '#006600', name: 'Emerald' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#C8102E', name: 'Red' },
      { hex: '#FFD700', name: 'Gold' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#003087', name: 'Royal Blue' },
      { hex: '#228B22', name: 'Forest' },
      { hex: '#9B59B6', name: 'Purple' },
      { hex: '#E8D5B0', name: 'Sand' },
      { hex: '#C0AB8E', name: 'Desert' },
    ]
  },
  {
    id: 'east-asian',
    name: 'East Asian',
    bases: ['#DE2910', '#FFDE00', '#003153', '#4CAF50', '#800020'],
    colors: [
      { hex: '#DE2910', name: 'China Red' },
      { hex: '#FFDE00', name: 'Imperial Yellow' },
      { hex: '#003153', name: 'Navy' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#4CAF50', name: 'Jade' },
      { hex: '#FF6B35', name: 'Vermillion' },
      { hex: '#D4AF37', name: 'Antique Gold' },
      { hex: '#2E86AB', name: 'Sky Blue' },
      { hex: '#800020', name: 'Burgundy' },
    ]
  },
  {
    id: 'natural',
    name: 'Natural',
    bases: ['#228B22', '#8B4513', '#87CEEB', '#4682B4', '#F4A460'],
    colors: [
      { hex: '#228B22', name: 'Forest' },
      { hex: '#8B4513', name: 'Earth' },
      { hex: '#87CEEB', name: 'Sky' },
      { hex: '#DEB887', name: 'Sand' },
      { hex: '#2F4F4F', name: 'Pine' },
      { hex: '#4682B4', name: 'Ocean' },
      { hex: '#F4A460', name: 'Clay' },
      { hex: '#9ACD32', name: 'Meadow' },
      { hex: '#FFFACD', name: 'Cream' },
      { hex: '#A0522D', name: 'Sienna' },
    ]
  },
  {
    id: 'bold',
    name: 'Bold & Modern',
    bases: ['#E53935', '#1E88E5', '#43A047', '#FFB300', '#8E24AA'],
    colors: [
      { hex: '#E53935', name: 'Red' },
      { hex: '#1E88E5', name: 'Blue' },
      { hex: '#43A047', name: 'Green' },
      { hex: '#FFB300', name: 'Amber' },
      { hex: '#8E24AA', name: 'Purple' },
      { hex: '#FB8C00', name: 'Orange' },
      { hex: '#00ACC1', name: 'Teal' },
      { hex: '#F06292', name: 'Pink' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#FFFFFF', name: 'White' },
    ]
  },
  {
    id: 'slavic',
    name: 'Slavic',
    bases: ['#D52B1E', '#003DA5', '#FFD700', '#006400', '#4B0082'],
    colors: [
      { hex: '#D52B1E', name: 'Red' },
      { hex: '#003DA5', name: 'Blue' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#FFD700', name: 'Gold' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#006400', name: 'Green' },
      { hex: '#8B0000', name: 'Dark Red' },
      { hex: '#C0C0C0', name: 'Silver' },
      { hex: '#FF8C00', name: 'Orange' },
      { hex: '#4B0082', name: 'Indigo' },
    ]
  },
  {
    id: 'mediterranean',
    name: 'Mediterranean',
    bases: ['#C0392B', '#2471A3', '#D4AC0D', '#196F3D', '#117A65'],
    colors: [
      { hex: '#C0392B', name: 'Terracotta' },
      { hex: '#2471A3', name: 'Aegean Blue' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#D4AC0D', name: 'Gold' },
      { hex: '#196F3D', name: 'Olive Green' },
      { hex: '#F0B27A', name: 'Sand' },
      { hex: '#1A5276', name: 'Deep Sea' },
      { hex: '#922B21', name: 'Pompeii' },
      { hex: '#F7DC6F', name: 'Lemon' },
      { hex: '#117A65', name: 'Teal' },
    ]
  },
  {
    id: 'oceanic',
    name: 'Oceanic',
    bases: ['#0E6655', '#1A5276', '#76D7C4', '#27AE60', '#F39C12'],
    colors: [
      { hex: '#0E6655', name: 'Deep Teal' },
      { hex: '#1A5276', name: 'Navy' },
      { hex: '#76D7C4', name: 'Aquamarine' },
      { hex: '#F0E68C', name: 'Sand' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#27AE60', name: 'Seagrass' },
      { hex: '#2980B9', name: 'Pacific' },
      { hex: '#F39C12', name: 'Coral Gold' },
      { hex: '#154360', name: 'Abyss' },
      { hex: '#ABEBC6', name: 'Seafoam' },
    ]
  },
  {
    id: 'pastel',
    name: 'Pastel',
    bases: ['#F1948A', '#85C1E9', '#82E0AA', '#F8C471', '#C39BD3'],
    colors: [
      { hex: '#F1948A', name: 'Rose' },
      { hex: '#85C1E9', name: 'Sky' },
      { hex: '#82E0AA', name: 'Mint' },
      { hex: '#F8C471', name: 'Peach' },
      { hex: '#C39BD3', name: 'Lavender' },
      { hex: '#FDFEFE', name: 'White' },
      { hex: '#A9CCE3', name: 'Powder Blue' },
      { hex: '#F9E79F', name: 'Butter' },
      { hex: '#A8D5A2', name: 'Sage' },
      { hex: '#FADADD', name: 'Blush' },
    ]
  },
  {
    id: 'dark-heraldic',
    name: 'Dark Heraldic',
    bases: ['#7B0000', '#00204A', '#B8860B', '#4B0082', '#1A3D00'],
    colors: [
      { hex: '#7B0000', name: 'Crimson' },
      { hex: '#00204A', name: 'Midnight' },
      { hex: '#1A3D00', name: 'Forest' },
      { hex: '#B8860B', name: 'Dark Gold' },
      { hex: '#1C1C1C', name: 'Sable' },
      { hex: '#C0C0C0', name: 'Silver' },
      { hex: '#4B0082', name: 'Indigo' },
      { hex: '#8B4513', name: 'Bronze' },
      { hex: '#F5F5DC', name: 'Bone' },
      { hex: '#2F4F2F', name: 'Hunter' },
    ]
  },
  {
    id: 'latin-american',
    name: 'Latin American',
    bases: ['#C0392B', '#27AE60', '#F1C40F', '#2C3E50', '#8E44AD'],
    colors: [
      { hex: '#C0392B', name: 'Red' },
      { hex: '#27AE60', name: 'Green' },
      { hex: '#F1C40F', name: 'Yellow' },
      { hex: '#2C3E50', name: 'Navy' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#E67E22', name: 'Orange' },
      { hex: '#8E44AD', name: 'Purple' },
      { hex: '#1ABC9C', name: 'Teal' },
      { hex: '#2980B9', name: 'Blue' },
      { hex: '#D35400', name: 'Burnt Orange' },
    ]
  },
  {
    id: 'tropical',
    name: 'Tropical',
    bases: ['#FF6B35', '#F7931E', '#FFD700', '#00A86B', '#007FFF'],
    colors: [
      { hex: '#FF6B35', name: 'Coral' },
      { hex: '#F7931E', name: 'Mango' },
      { hex: '#FFD700', name: 'Yellow' },
      { hex: '#00A86B', name: 'Jade Green' },
      { hex: '#007FFF', name: 'Azure' },
      { hex: '#FF1493', name: 'Hibiscus' },
      { hex: '#00CED1', name: 'Turquoise' },
      { hex: '#FF4500', name: 'Flame' },
      { hex: '#00FF7F', name: 'Spring Green' },
      { hex: '#FFFFFF', name: 'White' },
    ]
  },
  {
    id: 'arctic',
    name: 'Arctic',
    bases: ['#B0D4E8', '#7BAFD4', '#4A90B8', '#2C5F7A', '#E8F4F8'],
    colors: [
      { hex: '#E8F4F8', name: 'Ice White' },
      { hex: '#B0D4E8', name: 'Glacier' },
      { hex: '#7BAFD4', name: 'Arctic Blue' },
      { hex: '#4A90B8', name: 'Polar Blue' },
      { hex: '#2C5F7A', name: 'Deep Ice' },
      { hex: '#A8D8EA', name: 'Frost' },
      { hex: '#FFFFFF', name: 'Snow' },
      { hex: '#D4E9F7', name: 'Pale Sky' },
      { hex: '#5B9EC9', name: 'Tundra' },
      { hex: '#1C4F6E', name: 'Abyss' },
    ]
  },
  {
    id: 'desert',
    name: 'Desert',
    bases: ['#C19A6B', '#E5C07B', '#8B4513', '#D2691E', '#F4A460'],
    colors: [
      { hex: '#C19A6B', name: 'Sand' },
      { hex: '#E5C07B', name: 'Dune' },
      { hex: '#8B4513', name: 'Saddle Brown' },
      { hex: '#D2691E', name: 'Rust' },
      { hex: '#F4A460', name: 'Sandy Brown' },
      { hex: '#CD853F', name: 'Peru' },
      { hex: '#DEB887', name: 'Burlywood' },
      { hex: '#A0522D', name: 'Sienna' },
      { hex: '#FFF8DC', name: 'Cornsilk' },
      { hex: '#6B3A2A', name: 'Terra Cotta' },
    ]
  },
  {
    id: 'medieval',
    name: 'Medieval',
    bases: ['#8B0000', '#4B0082', '#006400', '#B8860B', '#2F4F4F'],
    colors: [
      { hex: '#8B0000', name: 'Blood Red' },
      { hex: '#4B0082', name: 'Indigo' },
      { hex: '#006400', name: 'Forest' },
      { hex: '#B8860B', name: 'Dark Gold' },
      { hex: '#2F4F4F', name: 'Dark Slate' },
      { hex: '#F5F5DC', name: 'Parchment' },
      { hex: '#8B6914', name: 'Bronze' },
      { hex: '#C0C0C0', name: 'Silver' },
      { hex: '#1C1C1C', name: 'Jet Black' },
      { hex: '#8B8B00', name: 'Olive' },
    ]
  },
  {
    id: 'maritime',
    name: 'Maritime',
    bases: ['#003087', '#C60C30', '#FFFFFF', '#002868', '#006994'],
    colors: [
      { hex: '#003087', name: 'Navy' },
      { hex: '#C60C30', name: 'Signal Red' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#FFD700', name: 'Gold' },
      { hex: '#002868', name: 'Deep Navy' },
      { hex: '#006994', name: 'Ocean' },
      { hex: '#B22222', name: 'Firebrick' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#4682B4', name: 'Steel Blue' },
      { hex: '#F0E68C', name: 'Pale Yellow' },
    ]
  },
  {
    id: 'celtic',
    name: 'Celtic',
    bases: ['#006400', '#FF8C00', '#FFD700', '#4B0082', '#8B0000'],
    colors: [
      { hex: '#006400', name: 'Shamrock' },
      { hex: '#FF8C00', name: 'Celtic Orange' },
      { hex: '#FFD700', name: 'Gold' },
      { hex: '#4B0082', name: 'Woad' },
      { hex: '#8B0000', name: 'War Red' },
      { hex: '#F5F5DC', name: 'Parchment' },
      { hex: '#228B22', name: 'Irish Green' },
      { hex: '#1C1C1C', name: 'Charcoal' },
      { hex: '#B8860B', name: 'Amber' },
      { hex: '#2F4F4F', name: 'Slate' },
    ]
  },
  {
    id: 'neon',
    name: 'Neon',
    bases: ['#FF0090', '#00FFCC', '#FFFF00', '#00AAFF', '#FF6600'],
    colors: [
      { hex: '#FF0090', name: 'Neon Pink' },
      { hex: '#00FFCC', name: 'Neon Teal' },
      { hex: '#FFFF00', name: 'Neon Yellow' },
      { hex: '#00AAFF', name: 'Neon Blue' },
      { hex: '#FF6600', name: 'Neon Orange' },
      { hex: '#9900FF', name: 'Neon Purple' },
      { hex: '#00FF41', name: 'Neon Green' },
      { hex: '#FF0000', name: 'Neon Red' },
      { hex: '#00FFFF', name: 'Cyan' },
      { hex: '#FFFFFF', name: 'White' },
    ]
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    bases: ['#1C1C1C', '#555555', '#888888', '#BBBBBB', '#F0F0F0'],
    colors: [
      { hex: '#1C1C1C', name: 'Jet' },
      { hex: '#333333', name: 'Charcoal' },
      { hex: '#555555', name: 'Dark Grey' },
      { hex: '#777777', name: 'Mid Grey' },
      { hex: '#999999', name: 'Grey' },
      { hex: '#BBBBBB', name: 'Light Grey' },
      { hex: '#D0D0D0', name: 'Silver' },
      { hex: '#E8E8E8', name: 'Pale' },
      { hex: '#F5F5F5', name: 'Almost White' },
      { hex: '#FFFFFF', name: 'White' },
    ]
  },
  {
    id: 'sunset',
    name: 'Sunset',
    bases: ['#FF4500', '#FF8C00', '#FFD700', '#FF69B4', '#C71585'],
    colors: [
      { hex: '#FF4500', name: 'Crimson Dusk' },
      { hex: '#FF6347', name: 'Tomato' },
      { hex: '#FF8C00', name: 'Amber' },
      { hex: '#FFD700', name: 'Gold' },
      { hex: '#FFA07A', name: 'Salmon' },
      { hex: '#FF69B4', name: 'Hot Pink' },
      { hex: '#C71585', name: 'Deep Rose' },
      { hex: '#4B0082', name: 'Dusk Purple' },
      { hex: '#2C3E50', name: 'Night' },
      { hex: '#FFF3E0', name: 'Horizon' },
    ]
  },
  {
    id: 'pride',
    name: 'Pride Rainbow',
    bases: ['#FF0018', '#FFA52C', '#FFFF41', '#008018', '#0000F9'],
    colors: [
      { hex: '#FF0018', name: 'Red' },
      { hex: '#FFA52C', name: 'Orange' },
      { hex: '#FFFF41', name: 'Yellow' },
      { hex: '#008018', name: 'Green' },
      { hex: '#0000F9', name: 'Blue' },
      { hex: '#86007D', name: 'Violet' },
      { hex: '#FF69B4', name: 'Pink' },
      { hex: '#55CDFC', name: 'Sky Blue' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#F7A8B8', name: 'Light Pink' },
    ]
  },
  {
    id: 'caribbean',
    name: 'Caribbean',
    bases: ['#00A3C4', '#F9D423', '#E8272D', '#009B5D', '#FF7F50'],
    colors: [
      { hex: '#00A3C4', name: 'Lagoon' },
      { hex: '#F9D423', name: 'Sunshine' },
      { hex: '#E8272D', name: 'Hibiscus' },
      { hex: '#009B5D', name: 'Palm' },
      { hex: '#FF7F50', name: 'Coral' },
      { hex: '#FFFFFF', name: 'Sand White' },
      { hex: '#0B3D6B', name: 'Deep Sea' },
      { hex: '#FFB703', name: 'Mango' },
      { hex: '#1C1C1C', name: 'Volcanic' },
      { hex: '#8ED1C6', name: 'Shallows' },
    ]
  },
  {
    id: 'south-america',
    name: 'South American',
    bases: ['#FCD116', '#003893', '#CE1126', '#74ACDF', '#009739'],
    colors: [
      { hex: '#FCD116', name: 'Sol Yellow' },
      { hex: '#003893', name: 'Cobalt' },
      { hex: '#CE1126', name: 'Crimson' },
      { hex: '#74ACDF', name: 'Celeste' },
      { hex: '#009739', name: 'Selva' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#F6B40E', name: 'Sun of May' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#D52B1E', name: 'Chilean Red' },
      { hex: '#0A2F6B', name: 'Pacific' },
    ]
  },
  {
    id: 'balkan',
    name: 'Balkan',
    bases: ['#C6363C', '#0C4076', '#FFFFFF', '#FFD200', '#117A65'],
    colors: [
      { hex: '#C6363C', name: 'Red' },
      { hex: '#0C4076', name: 'Blue' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#FFD200', name: 'Gold' },
      { hex: '#117A65', name: 'Green' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#8B1A2B', name: 'Burgundy' },
      { hex: '#4F7CAC', name: 'Slate Blue' },
      { hex: '#E8C547', name: 'Wheat' },
      { hex: '#D6D1C4', name: 'Stone' },
    ]
  },
  {
    id: 'baltic',
    name: 'Baltic',
    bases: ['#9E3039', '#FFFFFF', '#0072CE', '#FFB612', '#006A44'],
    colors: [
      { hex: '#9E3039', name: 'Maroon' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#0072CE', name: 'Blue' },
      { hex: '#FFB612', name: 'Amber' },
      { hex: '#006A44', name: 'Green' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#BA0C2F', name: 'Red' },
      { hex: '#E8E3D0', name: 'Linen' },
      { hex: '#4A5B6D', name: 'Slate' },
      { hex: '#7AA7C7', name: 'Sky' },
    ]
  },
  {
    id: 'central-asia',
    name: 'Central Asian',
    bases: ['#00AFCA', '#1EB53A', '#CE1126', '#FFD100', '#0F47AF'],
    colors: [
      { hex: '#00AFCA', name: 'Turquoise' },
      { hex: '#1EB53A', name: 'Green' },
      { hex: '#CE1126', name: 'Red' },
      { hex: '#FFD100', name: 'Gold' },
      { hex: '#0F47AF', name: 'Blue' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#7C2D12', name: 'Rust' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#F4A261', name: 'Saffron' },
      { hex: '#264653', name: 'Teal Slate' },
    ]
  },
  {
    id: 'southeast-asia',
    name: 'Southeast Asian',
    bases: ['#CE1126', '#FFCC00', '#0038A8', '#006A4E', '#FFFFFF'],
    colors: [
      { hex: '#CE1126', name: 'Red' },
      { hex: '#FFCC00', name: 'Gold' },
      { hex: '#0038A8', name: 'Blue' },
      { hex: '#006A4E', name: 'Jade' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#EF3340', name: 'Coral Red' },
      { hex: '#012169', name: 'Navy' },
      { hex: '#F7B731', name: 'Saffron' },
      { hex: '#2E8B57', name: 'Rice Field' },
    ]
  },
  {
    id: 'pacific',
    name: 'Pacific Islands',
    bases: ['#0033A0', '#D52B1E', '#FFFFFF', '#00A19C', '#FEDD00'],
    colors: [
      { hex: '#0033A0', name: 'Ocean Blue' },
      { hex: '#D52B1E', name: 'Red' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#00A19C', name: 'Lagoon Green' },
      { hex: '#FEDD00', name: 'Yellow' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#F26522', name: 'Orange' },
      { hex: '#00843D', name: 'Palm Green' },
      { hex: '#9ED8DB', name: 'Reef' },
      { hex: '#7A2A90', name: 'Orchid' },
    ]
  },
  {
    id: 'solar-system',
    name: 'Solar System',
    bases: ['#D3A567', '#C1440E', '#4B70DD', '#7BC8D6', '#3D2645'],
    colors: [
      { hex: '#6E6A5E', name: 'Mercury Grey' },
      { hex: '#D3A567', name: 'Venus Gold' },
      { hex: '#5E9B3E', name: 'Earth Green' },
      { hex: '#C1693C', name: 'Mars Copper' },
      { hex: '#9E4A2B', name: 'Jupiter Rust' },
      { hex: '#C9B26E', name: 'Saturn Sand' },
      { hex: '#83C4D0', name: 'Uranus Ice' },
      { hex: '#3F51B5', name: 'Neptune Blue' },
      { hex: '#7A5C42', name: 'Pluto Brown' },
      { hex: '#4A1D3A', name: 'Planet Nine' },
    ]
  },
  {
    id: 'earthy',
    name: 'Earth & Clay',
    bases: ['#9C4A1A', '#C98B3F', '#5C6B3A', '#3E2C23', '#E3D5B8'],
    colors: [
      { hex: '#9C4A1A', name: 'Terracotta' },
      { hex: '#C98B3F', name: 'Ochre' },
      { hex: '#5C6B3A', name: 'Olive' },
      { hex: '#3E2C23', name: 'Umber' },
      { hex: '#E3D5B8', name: 'Parchment' },
      { hex: '#7D4E2D', name: 'Clay' },
      { hex: '#B5651D', name: 'Burnt Orange' },
      { hex: '#2F3E2E', name: 'Moss' },
      { hex: '#D9B382', name: 'Sandstone' },
      { hex: '#1C1C1C', name: 'Charcoal' },
    ]
  },
  {
    id: 'autumn',
    name: 'Autumn',
    bases: ['#B7410E', '#E9A23B', '#7B3F00', '#556B2F', '#8C2F39'],
    colors: [
      { hex: '#B7410E', name: 'Rust' },
      { hex: '#E9A23B', name: 'Pumpkin' },
      { hex: '#7B3F00', name: 'Chestnut' },
      { hex: '#556B2F', name: 'Fern' },
      { hex: '#8C2F39', name: 'Cranberry' },
      { hex: '#F2CC8F', name: 'Maize' },
      { hex: '#3D2B1F', name: 'Bark' },
      { hex: '#A44A3F', name: 'Brick' },
      { hex: '#D8C3A5', name: 'Oat' },
      { hex: '#264653', name: 'Dusk' },
    ]
  },
  {
    id: 'spring',
    name: 'Spring',
    bases: ['#7BC96F', '#FFD166', '#EF8EAD', '#6EC6E6', '#FFFFFF'],
    colors: [
      { hex: '#7BC96F', name: 'Fresh Green' },
      { hex: '#FFD166', name: 'Buttercup' },
      { hex: '#EF8EAD', name: 'Blossom' },
      { hex: '#6EC6E6', name: 'Sky' },
      { hex: '#FFFFFF', name: 'White' },
      { hex: '#B8E0A2', name: 'Mint' },
      { hex: '#F4A261', name: 'Peach' },
      { hex: '#C8A2E8', name: 'Lilac' },
      { hex: '#2D6A4F', name: 'Leaf' },
      { hex: '#FFE8A3', name: 'Cream' },
    ]
  },
  {
    id: 'jewel',
    name: 'Jewel Tones',
    bases: ['#0F5257', '#8E1B4A', '#2B2D8C', '#C19A2C', '#2F6B3A'],
    colors: [
      { hex: '#0F5257', name: 'Emerald Teal' },
      { hex: '#8E1B4A', name: 'Garnet' },
      { hex: '#2B2D8C', name: 'Sapphire' },
      { hex: '#C19A2C', name: 'Topaz' },
      { hex: '#2F6B3A', name: 'Jade' },
      { hex: '#5B2A86', name: 'Amethyst' },
      { hex: '#B3261E', name: 'Ruby' },
      { hex: '#1C1C1C', name: 'Onyx' },
      { hex: '#E8DCC0', name: 'Pearl' },
      { hex: '#127C8C', name: 'Aquamarine' },
    ]
  },
  {
    id: 'retro',
    name: 'Retro 70s',
    bases: ['#D9531E', '#F2B134', '#1F7A8C', '#6B2D5C', '#F4E6C8'],
    colors: [
      { hex: '#D9531E', name: 'Burnt Orange' },
      { hex: '#F2B134', name: 'Mustard' },
      { hex: '#1F7A8C', name: 'Teal' },
      { hex: '#6B2D5C', name: 'Plum' },
      { hex: '#F4E6C8', name: 'Cream' },
      { hex: '#8A9A5B', name: 'Avocado' },
      { hex: '#A63D2F', name: 'Brick' },
      { hex: '#3C2A21', name: 'Walnut' },
      { hex: '#E8A87C', name: 'Apricot' },
      { hex: '#2B2D42', name: 'Ink' },
    ]
  },
  {
    id: 'military',
    name: 'Military',
    bases: ['#4B5320', '#8B7D5A', '#3C3F36', '#A8A58E', '#1C1C1C'],
    colors: [
      { hex: '#4B5320', name: 'Army Green' },
      { hex: '#8B7D5A', name: 'Khaki' },
      { hex: '#3C3F36', name: 'Gunmetal' },
      { hex: '#A8A58E', name: 'Sage' },
      { hex: '#1C1C1C', name: 'Black' },
      { hex: '#6B4F2A', name: 'Tan Brown' },
      { hex: '#C2B280', name: 'Sand' },
      { hex: '#5A6B4E', name: 'Lichen' },
      { hex: '#8E2A2A', name: 'Signal Red' },
      { hex: '#D8D4C0', name: 'Bone' },
    ]
  },
  {
    id: 'ice',
    name: 'Ice & Glacier',
    bases: ['#CFE8F3', '#7FB3D5', '#1F4E79', '#FFFFFF', '#5D6D7E'],
    colors: [
      { hex: '#CFE8F3', name: 'Frost' },
      { hex: '#7FB3D5', name: 'Glacier' },
      { hex: '#1F4E79', name: 'Deep Ice' },
      { hex: '#FFFFFF', name: 'Snow' },
      { hex: '#5D6D7E', name: 'Slate' },
      { hex: '#A9CCE3', name: 'Pale Blue' },
      { hex: '#0B2545', name: 'Midnight' },
      { hex: '#E8F4F8', name: 'Mist' },
      { hex: '#4A90B8', name: 'Fjord' },
      { hex: '#2C3E50', name: 'Storm' },
    ]
  },
  {
    id: 'candy',
    name: 'Candy',
    bases: ['#FF6FB5', '#7DDFFF', '#FFE066', '#A78BFA', '#7CF2B0'],
    colors: [
      { hex: '#FF6FB5', name: 'Bubblegum' },
      { hex: '#7DDFFF', name: 'Sky Pop' },
      { hex: '#FFE066', name: 'Lemon Drop' },
      { hex: '#A78BFA', name: 'Grape' },
      { hex: '#7CF2B0', name: 'Mint' },
      { hex: '#FF8A65', name: 'Tangerine' },
      { hex: '#FFFFFF', name: 'Sugar' },
      { hex: '#F8BBD0', name: 'Candy Floss' },
      { hex: '#4D4D6D', name: 'Licorice' },
      { hex: '#FFC4D6', name: 'Marshmallow' },
    ]
  },
  {
    id: 'coffee',
    name: 'Coffee & Cream',
    bases: ['#4B2E1E', '#8B5E3C', '#C8A27A', '#F1E4D3', '#2B1B12'],
    colors: [
      { hex: '#4B2E1E', name: 'Espresso' },
      { hex: '#8B5E3C', name: 'Mocha' },
      { hex: '#C8A27A', name: 'Latte' },
      { hex: '#F1E4D3', name: 'Cream' },
      { hex: '#2B1B12', name: 'Dark Roast' },
      { hex: '#A67B5B', name: 'Caramel' },
      { hex: '#6F4E37', name: 'Coffee' },
      { hex: '#D9C2A3', name: 'Biscuit' },
      { hex: '#E8D5B7', name: 'Oat Milk' },
      { hex: '#1C1C1C', name: 'Black' },
    ]
  },
];

// Default active palette index
let activePaletteIdx = 0;

function getActivePalette() {
  return PALETTES[activePaletteIdx];
}

function setActivePalette(idx) {
  activePaletteIdx = idx;
  // Refresh any open pickers
  document.querySelectorAll('.cp-chips').forEach(el => refreshPickerChips(el));
}

function refreshPickerChips(chipsEl) {
  const palette = getActivePalette();
  const chips = chipsEl.querySelectorAll('.cp-chip[data-idx]');
  chips.forEach((chip, i) => {
    const col = palette.colors[i];
    if (col) {
      chip.style.background = col.hex;
      chip.title = col.name;
      chip.dataset.hex = col.hex;
    }
  });
}
