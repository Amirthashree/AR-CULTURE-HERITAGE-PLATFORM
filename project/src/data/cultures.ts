import { Culture } from '../types/culture';

export const cultures: Culture[] = [
  {
    id: 'rajasthani',
    name: 'Rajasthani Culture',
    region: 'Rajasthan',
    description: 'The vibrant culture of the desert state, known for its royal heritage, colorful festivals, and magnificent architecture.',
    primaryColor: '#E53E3E',
    accentColor: '#FED7D7',
    image: "https://www.rajasthantoursindia.com/wp-content/uploads/2024/07/Hawa-Mahal.jpg",
    arModelPath: '/models/rajasthani-palace.glb',
    highlights: [
      'Magnificent palaces and forts with intricate architecture',
      'Vibrant folk dances like Ghoomar and Kalbelia',
      'Rich handicrafts including miniature paintings and jewelry',
      'Colorful festivals celebrating desert life and seasons'
    ],
    historicalPeriod: '6th Century - Present',
    modernRelevance: 'Rajasthani culture continues to influence global fashion, Bollywood cinema, and luxury tourism. Traditional crafts are now part of international design trends.',
    keyTraditions: ['Ghoomar Dance', 'Miniature Paintings', 'Desert Festivals', 'Royal Architecture', 'Folk Music']
  },
  {
    id: 'bengali',
    name: 'Bengali Culture',
    region: 'West Bengal',
    description: 'A rich intellectual and artistic culture known for literature, music, and profound philosophical traditions.',
    primaryColor: '#3182CE',
    accentColor: '#BEE3F8',
    image: 'https://t3.ftcdn.net/jpg/09/70/54/56/360_F_970545659_4w4SGWR3b45btfAsudR8kkb1HMG5lBzU.jpg',
    arModelPath: '/models/bengali-temple.glb',
    highlights: [
      'Home to Nobel laureate Rabindranath Tagore',
      'Rich literary tradition with modern Bengali literature',
      'Classical music and Rabindra Sangeet',
      'Elaborate Durga Puja celebrations with artistic pandals'
    ],
    historicalPeriod: '8th Century - Present',
    modernRelevance: 'Bengali culture has produced internationally acclaimed filmmakers, writers, and artists. The intellectual legacy continues to influence modern Indian thought and arts.',
    keyTraditions: ['Rabindra Sangeet', 'Durga Puja', 'Bengali Literature', 'Classical Dance', 'Intellectual Discourse']
  },
  {
    id: 'tamil',
    name: 'Tamil Culture',
    region: 'Tamil Nadu',
    description: 'One of the world\'s oldest living cultures with ancient literature, classical arts, and temple traditions.',
    primaryColor: '#D69E2E',
    accentColor: '#FAF089',
    image: 'https://i0.wp.com/iastoday.in/wp-content/uploads/2017/01/jallikattu-Tamil-nadu.jpg?fit=799%2C533&ssl=1',
    arModelPath: '/models/tamil-temple.glb',
    highlights: [
      'Ancient Sangam literature dating back 2000+ years',
      'Magnificent Dravidian temple architecture',
      'Classical Bharatanatyam dance and Carnatic music',
      'Rich tradition of bronze sculpture and stone carving'
    ],
    historicalPeriod: '300 BCE - Present',
    modernRelevance: 'Tamil culture continues to thrive through cinema, classical arts, and technology. Tamil diaspora worldwide preserves and promotes the heritage.',
    keyTraditions: ['Bharatanatyam', 'Carnatic Music', 'Temple Architecture', 'Classical Literature', 'Bronze Arts']
  },
  {
    id: 'punjabi',
    name: 'Punjabi Culture',
    region: 'Punjab',
    description: 'Vibrant culture known for energetic music, dance, agricultural traditions, and warm hospitality.',
    primaryColor: '#38A169',
    accentColor: '#C6F6D5',
    image: 'https://www.responsibletravel.com/ImagesClient/dtg-cr3836-punjab-golden-temple-dusk.jpg ',
    arModelPath: '/models/golden-temple.glb',
    highlights: [
      'Energetic Bhangra dance celebrating harvest festivals',
      'Golden Temple - a masterpiece of Sikh architecture',
      'Rich agricultural traditions and community spirit',
      'Vibrant music that has influenced global pop culture'
    ],
    historicalPeriod: '15th Century - Present',
    modernRelevance: 'Punjabi culture has global appeal through music, dance, and cuisine. The diaspora has spread Punjabi traditions worldwide, influencing international entertainment.',
    keyTraditions: ['Bhangra Dance', 'Sikh Heritage', 'Agricultural Festivals', 'Folk Music', 'Community Service']
  },
  {
    id: 'odia',
    name: 'Odia Culture',
    region: 'Odisha',
    description: 'Ancient culture known for classical dance, magnificent temples, traditional crafts, and the famous Jagannath tradition.',
    primaryColor: '#805AD5',
    accentColor: '#E9D8FD',
    image: 'https://www.namasteindiatrip.com/blog/wp-content/uploads/2014/09/odissi-dance.jpeg',
    arModelPath: '/models/jagannath-temple.glb',
    highlights: [
      'Classical Odissi dance - one of India\'s eight classical dance forms',
      'Magnificent Sun Temple at Konark - UNESCO World Heritage Site',
      'Famous Jagannath Temple and Rath Yatra festival',
      'Rich tradition of Pattachitra paintings and silver filigree work'
    ],
    historicalPeriod: '3rd Century BCE - Present',
    modernRelevance: 'Odia culture continues through classical arts, temple traditions, and handicrafts. Modern artists blend traditional techniques with contemporary themes.',
    keyTraditions: ['Odissi Dance', 'Jagannath Worship', 'Pattachitra Art', 'Temple Architecture', 'Rath Yatra']
  }
];

export const getCultureById = (id: string): Culture | undefined => {
  return cultures.find(culture => culture.id === id);
};