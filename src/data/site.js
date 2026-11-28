export const site = {
  name: 'My Vacation Vibes',
  tagline: 'Holidays Made Memorable',
  phone: '+91 90904 84850',
  whatsapp: '919090484850',
  email: 'info@myvacationvibes.com',
  address: '3rd Floor, 4A/36, Behind Axis Bank, Block 4A, Tilak Nagar, Delhi, 110018',
  hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
  socials: { facebook: 'https://www.facebook.com/myvacationvibes', instagram: 'https://www.instagram.com/my_vacation_vibes/', youtube: 'https://www.youtube.com/@myvacation_vibes', linkedin: 'https://www.linkedin.com/company/myvacationvibes/' },
};

export const waLink = (text) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');
