import assets from '../assets/assets';
export const servicesData = [
  {
    id: 1,
    title: "Advertising",
    description: "We turn bold ideas into powerful digital solutions that connect, engage...",
    icon: assets.ads_icon, // Use actual image path
    category: "marketing"
  },
  {
    id: 2,
    title: "Content marketing", 
    description: "We turn bold ideas into powerful digital solutions that connect, engage and...",
    icon: assets.marketing_icon, // Use actual image path
    category: "marketing",
    highlighted: true
  },
  {
    id: 3,
    title: "Content writing",
    description: "We turn bold ideas into powerful digital solutions that connect, engage...",
    icon: assets.content_icon, // Use actual image path
    category: "content"
  },
  {
    id: 4,
    title: "Social media",
    description: "We turn bold ideas into powerful digital solutions that connect, engage...",
    icon: assets.social_icon, // Use actual image path
    category: "social"
  }
];

export default servicesData;