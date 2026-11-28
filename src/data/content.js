const U = (id) => `https://images.unsplash.com/${id}?w=900&q=80`;

export const categories = [
  { name: 'Honeymoon', icon: 'bi-heart-fill' },
  { name: 'Family', icon: 'bi-people-fill' },
  { name: 'Adventure', icon: 'bi-compass-fill' },
  { name: 'Beach', icon: 'bi-umbrella-fill' },
  { name: 'Luxury', icon: 'bi-gem' },
  { name: 'Heritage', icon: 'bi-bank2' },
  { name: 'Pilgrimage', icon: 'bi-flower1' },
  { name: 'City', icon: 'bi-buildings-fill' },
];

export const packageLinks = {
  international: 'https://www.myvacationvibes.com/international-tour-packages',
  domestic: 'https://www.myvacationvibes.com/india-tour-packages',
};

export const destinations = [
  { name: 'Kashmir', type: 'domestic', q: 'Kashmir', tag: 'Paradise on Earth', image: U('photo-1566837945700-30057527ade0'), link: 'https://www.myvacationvibes.com/india-tour-packages/jammu-and-kashmir' },
  { name: 'Goa', type: 'domestic', q: 'Goa', tag: 'Beaches & Nightlife', image: U('photo-1512343879784-a960bf40e7f2'), link: 'https://www.myvacationvibes.com/india-tour-packages/goa' },
  { name: 'Kerala', type: 'domestic', q: 'Kerala', tag: 'Backwaters & Hills', image: U('photo-1602216056096-3b40cc0c9944'), link: 'https://www.myvacationvibes.com/india-tour-packages/kerala' },
  { name: 'Rajasthan', type: 'domestic', q: 'Rajasthan', tag: 'Land of Kings', image: U('photo-1477587458883-47145ed94245'), link: 'https://www.myvacationvibes.com/india-tour-packages/rajasthan' },
  { name: 'Ladakh', type: 'domestic', q: 'Ladakh', tag: 'High-Altitude Desert', image: U('photo-1506905925346-21bda4d32df4'), link: 'https://www.myvacationvibes.com/india-tour-packages/leh-ladakh' },
  { name: 'Andaman', type: 'domestic', q: 'Andaman', tag: 'Island Escape', image: U('photo-1589197331516-4d84b72ebde3'), link: 'https://www.myvacationvibes.com/india-tour-packages/andaman' },
  { name: 'Dubai', type: 'international', q: 'Dubai', tag: 'City of Gold', image: U('photo-1512453979798-5ea266f8880c'), link: 'https://www.myvacationvibes.com/international-tour-packages/dubai' },
  { name: 'Bali', type: 'international', q: 'Bali', tag: 'Island of Gods', image: U('photo-1537996194471-e657df975ab4'), link: 'https://www.myvacationvibes.com/international-tour-packages/bali' },
  { name: 'Thailand', type: 'international', q: 'Thailand', tag: 'Land of Smiles', image: U('photo-1528181304800-259b08848526'), link: 'https://www.myvacationvibes.com/international-tour-packages/thailand' },
  { name: 'Maldives', type: 'international', q: 'Maldives', tag: 'Paradise Islands', image: U('photo-1514282401047-d79a71a590e8'), link: 'https://www.myvacationvibes.com/international-tour-packages/maldives' },
  { name: 'Europe', type: 'international', q: 'Europe', tag: 'Alps & Paris', image: U('photo-1530122037265-a5f1f91d3b99'), link: 'https://www.myvacationvibes.com/international-tour-packages/europe' },
  { name: 'Singapore', type: 'international', q: 'Singapore', tag: 'The Lion City', image: U('photo-1525625293386-3f8f99389edd'), link: 'https://www.myvacationvibes.com/international-tour-packages/singapore' },
];

export const testimonials = [
  { name: 'Rohit Sharma', trip: 'Dubai Family Trip', text: 'Everything was perfectly planned. Hotels, transfers and tours were all excellent. Kids loved the desert safari!' },
  { name: 'Priya & Aman', trip: 'Bali Honeymoon', text: 'Our Bali honeymoon was a dream. The private pool villa and candle light dinner were beyond expectations.' },
  { name: 'Amit Khanna', trip: 'Kashmir with Parents', text: 'Very responsive team and a comfortable trip for my parents. Houseboat stay was the highlight.' },
  { name: 'Neha Gupta', trip: 'Thailand Friends Trip', text: 'Great value for money. Itinerary was balanced between sightseeing and fun. Will book again!' },
];

export const faqs = [
  { q: 'How do I book a holiday package?', a: 'Choose a package, click Enquire Now or WhatsApp us. Our travel expert will confirm availability, customise the itinerary and share a payment link.' },
  { q: 'Can I customise a package?', a: 'Yes. Every package can be customised: hotel category, number of days, activities, flights and more.' },
  { q: 'What is the payment process?', a: 'A small booking amount confirms your trip and the balance is due before departure. We accept UPI, net banking, cards and bank transfer.' },
  { q: 'Do you provide visa assistance?', a: 'Yes. We guide you with documents, appointments and filing for popular destinations. Visa approval is at the discretion of the embassy.' },
  { q: 'What is the cancellation policy?', a: 'Cancellation charges depend on how close to departure you cancel and on supplier policies. Exact terms are shared at the time of booking.' },
];

export const blogs = [
  { id: 1, title: 'Himachal Pradesh Tour Package From Delhi: Cost, Itinerary & Travel Tips', category: 'Domestic', date: 'Himachal', image: U('photo-1626621341517-bbf3d9990a23'),
    excerpt: 'Planning Shimla and Manali from Delhi? Check the cost, a day-wise itinerary and useful travel tips.',
    link: 'https://myvacationvibes.odoo.com/blog/news-2/himachal-pradesh-tour-package-from-delhi-cost-itinerary-travel-tips-349' },
  { id: 2, title: 'Alleppey to Kovalam: How to Reach and What to Know', category: 'Domestic', date: 'Kerala', image: U('photo-1602216056096-3b40cc0c9944'),
    excerpt: 'Everything you need to know about travelling from Alleppey to Kovalam in Kerala.',
    link: 'https://myvacationvibes.odoo.com/blog/news-2/alleppey-to-kovalam-420' },
  { id: 3, title: 'Alleppey to Kovalam: Distance, Travel Time, Route & Best Ways To Reach', category: 'Domestic', date: 'Kerala', image: U('photo-1589197331516-4d84b72ebde3'),
    excerpt: 'Distance, travel time, route options and the best ways to get from Alleppey to Kovalam.',
    link: 'https://my-vacationvibes.mystrikingly.com/blog/alleppey-to-kovalam-distance-travel-time-route-best-ways-to-reach' },
];

export const visaCountries = [
  { name: 'Dubai (UAE)', time: '3 - 4 working days', type: 'e-Visa' },
  { name: 'Thailand', time: '5 - 7 working days', type: 'Tourist visa' },
  { name: 'Singapore', time: '4 - 5 working days', type: 'e-Visa' },
  { name: 'Schengen (Europe)', time: '15 - 20 working days', type: 'Sticker visa' },
  { name: 'United Kingdom', time: '15 - 20 working days', type: 'Sticker visa' },
  { name: 'USA', time: 'Appointment based', type: 'B1/B2' },
  { name: 'Vietnam', time: '3 - 5 working days', type: 'e-Visa' },
  { name: 'Turkey', time: '3 - 4 working days', type: 'e-Visa' },
  { name: 'Bali (Indonesia)', time: 'On arrival / 3 days', type: 'VOA / e-Visa' },
];

export const visaDocs = [
  'Original passport (valid 6+ months, 2 blank pages)',
  'Recent passport-size photographs (white background)',
  'Aadhaar & PAN card copies',
  'Last 6 months bank statements',
  'Income tax returns / employment letter',
  'Confirmed flight & hotel bookings',
];

export const galleryImages = [
  U('photo-1507525428034-b723cf961d3e'), U('photo-1530122037265-a5f1f91d3b99'), U('photo-1506905925346-21bda4d32df4'),
  U('photo-1512453979798-5ea266f8880c'), U('photo-1537996194471-e657df975ab4'), U('photo-1602216056096-3b40cc0c9944'),
  U('photo-1477587458883-47145ed94245'), U('photo-1514282401047-d79a71a590e8'), U('photo-1524231757912-21f4fe3a7200'),
  U('photo-1528181304800-259b08848526'), U('photo-1566837945700-30057527ade0'), U('photo-1589197331516-4d84b72ebde3'),
];

export const team = [
  { name: 'Rahul Mehta', role: 'Founder & CEO', image: U('photo-1507003211169-0a1dd7228f2d') },
  { name: 'Anita Singh', role: 'Head of Operations', image: U('photo-1494790108377-be9c29b29330') },
  { name: 'Karan Verma', role: 'International Expert', image: U('photo-1500648767791-00dcc994a43e') },
  { name: 'Sneha Kapoor', role: 'Customer Care Lead', image: U('photo-1438761681033-6461ffad8d80') },
];