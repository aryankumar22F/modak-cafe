/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ChefHat,
  Clock,
  Star,
  Wallet,
  ArrowRight,
  Calendar,
  Coffee,
  UtensilsCrossed,
  Sparkles,
  MapPin,
  Phone,
  MessageCircle,
  Wifi,
  Accessibility,
  CheckCircle2,
  Heart,
  Plus,
  X,
  Send,
  Check,
  Search,
  ChevronRight,
  ShoppingBag,
  Info,
  Sun,
  Moon,
  Mic,
  MicOff,
  Share2
} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
  dietary: 'Vegan' | 'Vegetarian' | 'Gluten-Free' | 'Non-Vegetarian';
}

interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  tag: string;
  avatar: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('All');
  const [isMenuModalOpen, setIsMenuModalOpen] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Breakfast');
  const [dietaryFilter, setDietaryFilter] = useState<string>('All');
  const [isReservationOpen, setIsReservationOpen] = useState<boolean>(false);
  const [reservationSuccess, setReservationSuccess] = useState<boolean>(false);
  const [reservationData, setReservationData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: '2 Guests',
    seating: 'Indoor Cozy Corner',
    occasion: 'Casual Dining',
    notes: ''
  });
  const [bookingRef, setBookingRef] = useState<string>('');

  // Review modal state
  const [isReviewOpen, setIsReviewOpen] = useState<boolean>(false);
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
    tag: 'Dining Experience'
  });
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: '1',
      name: 'Priya Sharma',
      rating: 5,
      date: '2 days ago',
      comment: 'The signature saffron modaks are out of this world! Such a cozy aesthetic in Sanawad for family dinners and coffee dates.',
      tag: 'Handcrafted Sweets',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80'
    },
    {
      id: '2',
      name: 'Amit Verma',
      rating: 5,
      date: '1 week ago',
      comment: 'Great ambiance, high-speed Wi-Fi for remote work, and their cold brew coffee is unmatched. Truly lives up to "Good Food...Good Life".',
      tag: 'Artisan Coffee',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80'
    },
    {
      id: '3',
      name: 'Sneha Patel',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Celebrated our anniversary here last weekend. The table service was top-notch and the bistro platter was delightful!',
      tag: 'Celebration',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80'
    }
  ]);

  const menuItemsData: MenuItem[] = [
    // 1. BREAKFAST (17 Items)
    {
      id: 'bf-1',
      name: 'Masala Dosa',
      category: 'Breakfast',
      price: '₹140',
      description: 'Crispy golden fermented crepe stuffed with spiced potato mash, served with coconut chutney and sambar.',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-2',
      name: 'Mysore Masala Dosa',
      category: 'Breakfast',
      price: '₹170',
      description: 'Crispy dosa smeared with fiery red garlic chutney and stuffed with spiced potato filling.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-3',
      name: 'Plain Dosa',
      category: 'Breakfast',
      price: '₹110',
      description: 'Traditional thin and crispy rice crepe served with fresh coconut chutney and hot sambar.',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-4',
      name: 'Onion Uttapam',
      category: 'Breakfast',
      price: '₹150',
      description: 'Thick savory pancake topped with finely chopped onions, green chillies, and fresh coriander.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-5',
      name: 'Idli Sambar',
      category: 'Breakfast',
      price: '₹100',
      description: 'Steamed fluffy rice and lentil cakes served piping hot with flavorful drumstick sambar and coconut chutney.',
      image: 'https://images.unsplash.com/photo-1514944298352-f4d739112c6d?w=600&q=80',
      tag: 'Healthy',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-6',
      name: 'Medu Vada',
      category: 'Breakfast',
      price: '₹120',
      description: 'Crispy golden lentil doughnuts with a fluffy interior, served with tangy sambar and chutney.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-7',
      name: 'Chole Bhature',
      category: 'Breakfast',
      price: '₹190',
      description: 'Fluffy fried bhature served with rich, spicy Punjabi chickpea masala and pickled onions.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-8',
      name: 'Aloo Paratha',
      category: 'Breakfast',
      price: '₹130',
      description: 'Whole wheat flatbread stuffed with spiced mashed potatoes, roasted on tawa with pure butter.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-9',
      name: 'Paneer Paratha',
      category: 'Breakfast',
      price: '₹160',
      description: 'Stuffed whole wheat flatbread loaded with grated cottage cheese, herbs, and spices.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-10',
      name: 'Gobi Paratha',
      category: 'Breakfast',
      price: '₹140',
      description: 'Flaky tawa paratha stuffed with spiced grated cauliflower and aromatic spices.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-11',
      name: 'Poha',
      category: 'Breakfast',
      price: '₹80',
      description: 'Flattened rice tempered with mustard seeds, curry leaves, turmeric, peanuts, and fresh sev.',
      image: 'https://images.unsplash.com/photo-1514944298352-f4d739112c6d?w=600&q=80',
      tag: 'Light',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-12',
      name: 'Vegetable Upma',
      category: 'Breakfast',
      price: '₹90',
      description: 'Savory semolina porridge cooked with mixed garden vegetables, mustard seeds, and cashews.',
      image: 'https://images.unsplash.com/photo-1514944298352-f4d739112c6d?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-13',
      name: 'Bread Omelette',
      category: 'Breakfast',
      price: '₹110',
      description: 'Fluffy masala egg omelette layered between toasted buttered bread slices.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      dietary: 'Non-Vegetarian'
    },
    {
      id: 'bf-14',
      name: 'Veg Sandwich',
      category: 'Breakfast',
      price: '₹100',
      description: 'Triple layered sandwich with fresh cucumber, tomato, potato, mint chutney, and cheese slice.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-15',
      name: 'Cheese Toast',
      category: 'Breakfast',
      price: '₹120',
      description: 'Oven-baked crusty bread topped with melted cheddar, mozzarella, and herbs.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bf-16',
      name: 'Masala Omelette',
      category: 'Breakfast',
      price: '₹90',
      description: 'Three-egg fluffy omelette whipped with onions, green chilies, tomatoes, and fresh coriander.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      dietary: 'Non-Vegetarian'
    },
    {
      id: 'bf-17',
      name: 'South Indian Platter',
      category: 'Breakfast',
      price: '₹250',
      description: 'Combination of mini masala dosa, 2 idlis, 1 medu vada, filter coffee, and assorted chutneys.',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },

    // 2. INDIAN MAIN COURSE (22 Items)
    {
      id: 'imc-1',
      name: 'Paneer Butter Masala',
      category: 'Indian Main Course',
      price: '₹280',
      description: 'Soft cottage cheese cubes simmered in a velvety, buttery tomato and cashew gravy.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-2',
      name: 'Shahi Paneer',
      category: 'Indian Main Course',
      price: '₹290',
      description: 'Royal cottage cheese curry cooked in a rich white gravy of cream, yogurt, and aromatic spices.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-3',
      name: 'Kadai Paneer',
      category: 'Indian Main Course',
      price: '₹270',
      description: 'Cottage cheese tossed with bell peppers, onions, tomatoes, and freshly ground kadai masala.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-4',
      name: 'Palak Paneer',
      category: 'Indian Main Course',
      price: '₹260',
      description: 'Cottage cheese cubes cooked in a smooth, vibrant spinach gravy seasoned with garlic and garam masala.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-5',
      name: 'Paneer Lababdar',
      category: 'Indian Main Course',
      price: '₹300',
      description: 'Cottage cheese in a creamy, tangy, and mildly sweet tomato-onion gravy with grated paneer.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-6',
      name: 'Dal Makhani',
      category: 'Indian Main Course',
      price: '₹240',
      description: 'Whole black lentils and kidney beans simmered overnight over slow charcoal fire with butter and cream.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-7',
      name: 'Dal Tadka',
      category: 'Indian Main Course',
      price: '₹190',
      description: 'Yellow lentils tempered with ghee, garlic, cumin seeds, dried red chillies, and fresh coriander.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-8',
      name: 'Chole Masala',
      category: 'Indian Main Course',
      price: '₹210',
      description: 'Spicy and tangy chickpea curry cooked with roasted pomegranate seeds and whole spices.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-9',
      name: 'Rajma Masala',
      category: 'Indian Main Course',
      price: '₹210',
      description: 'Red kidney beans cooked in a thick onion-tomato gravy infused with Punjabi spices.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-10',
      name: 'Mix Veg',
      category: 'Indian Main Course',
      price: '₹220',
      description: 'Assorted seasonal vegetables tossed in a semi-dry onion gravy with aromatic spices.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-11',
      name: 'Malai Kofta',
      category: 'Indian Main Course',
      price: '₹290',
      description: 'Rich potato and paneer dumplings stuffed with dry fruits, served in a creamy cashew gravy.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-12',
      name: 'Veg Kofta Curry',
      category: 'Indian Main Course',
      price: '₹250',
      description: 'Crispy vegetable dumplings cooked in a flavorful spiced onion and tomato curry.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-13',
      name: 'Aloo Gobi',
      category: 'Indian Main Course',
      price: '₹200',
      description: 'Stir-fried potatoes and cauliflower florets seasoned with turmeric, ginger, and cumin.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-14',
      name: 'Bhindi Masala',
      category: 'Indian Main Course',
      price: '₹210',
      description: 'Tender okra stir-fried with onions, tomatoes, and tangy amchur (dry mango) powder.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-15',
      name: 'Mushroom Masala',
      category: 'Indian Main Course',
      price: '₹270',
      description: 'Fresh button mushrooms cooked in a spicy, aromatic onion-tomato masala.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-16',
      name: 'Jeera Rice',
      category: 'Indian Main Course',
      price: '₹140',
      description: 'Basmati rice tempered with roasted cumin seeds and ghee.',
      image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-17',
      name: 'Veg Pulao',
      category: 'Indian Main Course',
      price: '₹180',
      description: 'Fragrant basmati rice cooked with mixed vegetables, whole spices, and fried onions.',
      image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-18',
      name: 'Veg Biryani',
      category: 'Indian Main Course',
      price: '₹240',
      description: 'Layered basmati rice and garden vegetables cooked in dum style with saffron and mint.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-19',
      name: 'Paneer Biryani',
      category: 'Indian Main Course',
      price: '₹280',
      description: 'Aromatic basmati rice layered with spiced marinated paneer cubes and fried onions.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-20',
      name: 'Steamed Rice',
      category: 'Indian Main Course',
      price: '₹110',
      description: 'Fluffy, long-grain steamed basmati rice.',
      image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-21',
      name: 'Kashmiri Pulao',
      category: 'Indian Main Course',
      price: '₹230',
      description: 'Slightly sweet basmati rice cooked with dry fruits, saffron, and fresh fruits.',
      image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'imc-22',
      name: 'Corn Palak',
      category: 'Indian Main Course',
      price: '₹250',
      description: 'Sweet corn kernels cooked in a creamy, spiced spinach gravy.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      dietary: 'Vegetarian'
    },

    // 3. INDIAN BREADS & COMBOS (13 Items)
    {
      id: 'ibc-1',
      name: 'Butter Naan',
      category: 'Indian Breads & Combos',
      price: '₹55',
      description: 'Soft leavened flatbread baked in tandoor and brushed generously with butter.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-2',
      name: 'Garlic Naan',
      category: 'Indian Breads & Combos',
      price: '₹70',
      description: 'Tandoor-baked flatbread topped with minced garlic, butter, and fresh cilantro.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-3',
      name: 'Plain Naan',
      category: 'Indian Breads & Combos',
      price: '₹45',
      description: 'Classic soft white flour flatbread baked in traditional clay oven.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-4',
      name: 'Tandoori Roti',
      category: 'Indian Breads & Combos',
      price: '₹30',
      description: 'Whole wheat flatbread baked in a clay tandoor oven.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-5',
      name: 'Butter Roti',
      category: 'Indian Breads & Combos',
      price: '₹38',
      description: 'Whole wheat tandoori roti brushed with melted butter.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-6',
      name: 'Lachha Paratha',
      category: 'Indian Breads & Combos',
      price: '₹60',
      description: 'Multi-layered crispy whole wheat flatbread baked with ghee.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-7',
      name: 'Missi Roti',
      category: 'Indian Breads & Combos',
      price: '₹50',
      description: 'Spiced flatbread made from a blend of gram flour (besan) and wheat flour.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-8',
      name: 'Paneer Kulcha',
      category: 'Indian Breads & Combos',
      price: '₹90',
      description: 'Leavened bread stuffed with spiced crumbled paneer and baked in tandoor.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-9',
      name: 'Aloo Kulcha',
      category: 'Indian Breads & Combos',
      price: '₹80',
      description: 'Stuffed bread with seasoned potato mixture, baked golden.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-10',
      name: 'Chole Kulche',
      category: 'Indian Breads & Combos',
      price: '₹170',
      description: 'Classic Delhi style soft kulche served with spicy chickpea curry and salad.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-11',
      name: 'Rajma Rice Combo',
      category: 'Indian Breads & Combos',
      price: '₹180',
      description: 'Comforting home-style rajma masala served with steaming basmati rice and salad.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-12',
      name: 'Dal Makhani Rice Combo',
      category: 'Indian Breads & Combos',
      price: '₹200',
      description: 'Rich creamy dal makhani paired with fragrant jeera rice and pickle.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'ibc-13',
      name: 'Stuffed Naan Platter',
      category: 'Indian Breads & Combos',
      price: '₹220',
      description: 'Assortment of Garlic Naan, Butter Naan, and Lachha Paratha with mint dip.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      dietary: 'Vegetarian'
    },

    // 4. PIZZA & FAST FOOD (17 Items)
    {
      id: 'pff-1',
      name: 'Margherita Pizza',
      category: 'Pizza & Fast Food',
      price: '₹290',
      description: 'Classic hand-tossed pizza topped with San Marzano tomato sauce, fresh mozzarella, and basil.',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-2',
      name: 'Farmhouse Pizza',
      category: 'Pizza & Fast Food',
      price: '₹350',
      description: 'Loaded with crisp capsicum, mushrooms, sweet corn, tomatoes, onions, and extra cheese.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-3',
      name: 'Paneer Tikka Pizza',
      category: 'Pizza & Fast Food',
      price: '₹380',
      description: 'Fusion pizza topped with spicy tandoori paneer chunks, capsicum, onions, and drizzled with makhani sauce.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-4',
      name: 'Mexican Pizza',
      category: 'Pizza & Fast Food',
      price: '₹360',
      description: 'Spicy salsa base, jalapeños, kidney beans, sweet corn, bell peppers, and melted cheese.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-5',
      name: 'Cheese Burst Pizza',
      category: 'Pizza & Fast Food',
      price: '₹420',
      description: 'Double crust pizza filled with molten liquid cheese and topped with fresh veggies.',
      image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-6',
      name: 'Veggie Supreme Pizza',
      category: 'Pizza & Fast Food',
      price: '₹390',
      description: 'Black olives, jalapenos, sun-dried tomatoes, mushrooms, bell peppers, and mozzarella.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-7',
      name: 'Classic Veg Burger',
      category: 'Pizza & Fast Food',
      price: '₹180',
      description: 'Crispy potato and vegetable patty with lettuce, tomatoes, creamy mayo in toasted sesame bun.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-8',
      name: 'Cheese Burger',
      category: 'Pizza & Fast Food',
      price: '₹210',
      description: 'Crispy veg patty layered with melting cheddar cheese slice, lettuce, and special sauce.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-9',
      name: 'Paneer Burger',
      category: 'Pizza & Fast Food',
      price: '₹250',
      description: 'Spiced paneer patty, tandoori mayo, crisp cabbage, and onions in brioche bun.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-10',
      name: 'Crispy Veg Burger',
      category: 'Pizza & Fast Food',
      price: '₹190',
      description: 'Extra crunchy vegetable patty with tangy garlic aioli and lettuce.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-11',
      name: 'French Fries',
      category: 'Pizza & Fast Food',
      price: '₹140',
      description: 'Golden, crispy potato french fries seasoned with sea salt.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegan'
    },
    {
      id: 'pff-12',
      name: 'Peri Peri Fries',
      category: 'Pizza & Fast Food',
      price: '₹160',
      description: 'Crispy french fries tossed in spicy and tangy peri peri seasoning.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegan'
    },
    {
      id: 'pff-13',
      name: 'Cheese Garlic Bread',
      category: 'Pizza & Fast Food',
      price: '₹190',
      description: 'Baguette slices slathered with garlic butter and baked with thick mozzarella cheese.',
      image: 'https://images.unsplash.com/photo-1619860860774-1e247b9af021?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-14',
      name: 'Veg Momos',
      category: 'Pizza & Fast Food',
      price: '₹150',
      description: 'Steamed delicate dumplings stuffed with finely minced vegetables, served with fiery red chutney.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-15',
      name: 'Tandoori Momos',
      category: 'Pizza & Fast Food',
      price: '₹190',
      description: 'Steamed momos marinated in tandoori spices and char-grilled in tandoor.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-16',
      name: 'Paneer Spring Rolls',
      category: 'Pizza & Fast Food',
      price: '₹170',
      description: 'Crispy fried spring rolls stuffed with shredded paneer, noodles, and crunchy vegetables.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'pff-17',
      name: 'Loaded Cheese Nachos',
      category: 'Pizza & Fast Food',
      price: '₹220',
      description: 'Crispy corn tortilla chips smothered with warm cheese sauce, jalapenos, and salsa.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      dietary: 'Vegetarian'
    },

    // 5. PASTA & SANDWICHES (13 Items)
    {
      id: 'ps-1',
      name: 'White Sauce Pasta',
      category: 'Pasta & Sandwiches',
      price: '₹280',
      description: 'Penne pasta tossed in rich, creamy bechamel sauce with garlic, mushrooms, and herbs.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-2',
      name: 'Red Sauce Pasta',
      category: 'Pasta & Sandwiches',
      price: '₹270',
      description: 'Penne pasta in tangy and robust tomato arrabbiata sauce with basil and olives.',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-3',
      name: 'Pink Sauce Pasta',
      category: 'Pasta & Sandwiches',
      price: '₹290',
      description: 'Combination of creamy white and tangy red sauce tossed with exotic vegetables.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-4',
      name: 'Alfredo Pasta',
      category: 'Pasta & Sandwiches',
      price: '₹300',
      description: 'Fuccini pasta drenched in rich parmesan cream sauce with garlic bread.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-5',
      name: 'Arrabbiata Pasta',
      category: 'Pasta & Sandwiches',
      price: '₹260',
      description: 'Spicy tomato sauce pasta spiked with chili flakes, garlic, and fresh herbs.',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-6',
      name: 'Mac and Cheese',
      category: 'Pasta & Sandwiches',
      price: '₹290',
      description: 'Classic macaroni pasta baked in ultra-creamy cheddar and mozzarella cheese sauce.',
      image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-7',
      name: 'Classic Veg Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹140',
      description: 'Fresh vegetables with creamy mayo grilled golden brown.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-8',
      name: 'Grilled Cheese Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹170',
      description: 'Double cheese melted between buttery toasted jumbo bread slices.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-9',
      name: 'Paneer Tikka Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹210',
      description: 'Spicy marinated paneer chunks, bell peppers, and mint mayo in grilled panini.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-10',
      name: 'Club Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹240',
      description: 'Three-tier sandwich loaded with veggies, cheese, coleslaw, and potato crisps.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-11',
      name: 'Corn Cheese Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹180',
      description: 'Sweet corn kernels mixed with melted cheese and herbs inside toasted bread.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-12',
      name: 'Mexican Sandwich',
      category: 'Pasta & Sandwiches',
      price: '₹200',
      description: 'Spicy kidney beans, jalapenos, salsa, and cheese stuffed in grilled bread.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'ps-13',
      name: 'Peri Peri Paneer Wrap',
      category: 'Pasta & Sandwiches',
      price: '₹220',
      description: 'Spiced peri peri paneer strips wrapped in soft tortilla with crunchy lettuce and dressing.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegetarian'
    },

    // 6. MODAK & INDIAN SWEETS (17 Items - Signature Speciality)
    {
      id: 'mis-1',
      name: 'Traditional Steamed Modak',
      category: 'Modak & Indian Sweets',
      price: '₹180',
      description: 'Authentic rice flour dumplings stuffed with freshly grated coconut and jaggery, scented with cardamom.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Signature',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-2',
      name: 'Fried Modak',
      category: 'Modak & Indian Sweets',
      price: '₹190',
      description: 'Crispy golden fried outer shell with sweet coconut and dry fruit filling.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-3',
      name: 'Ukadiche Modak',
      category: 'Modak & Indian Sweets',
      price: '₹210',
      description: 'Traditional Maharashtrian steamed modak served warm with pure cow ghee drizzle.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-4',
      name: 'Chocolate Modak',
      category: 'Modak & Indian Sweets',
      price: '₹220',
      description: 'Fusion modak crafted with rich milk chocolate and roasted almond bits.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-5',
      name: 'Dark Chocolate Modak',
      category: 'Modak & Indian Sweets',
      price: '₹240',
      description: 'Gourmet 70% dark chocolate modak filled with choco-chip ganache.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-6',
      name: 'Royal Kesar Modak',
      category: 'Modak & Indian Sweets',
      price: '₹260',
      description: 'Mawa modak infused with premium Kashmiri saffron strands and silver leaf.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-7',
      name: 'Mawa Modak',
      category: 'Modak & Indian Sweets',
      price: '₹200',
      description: 'Rich milk solids (khoya) sweetened and shaped into delicate traditional modaks.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-8',
      name: 'Coconut Modak',
      category: 'Modak & Indian Sweets',
      price: '₹190',
      description: 'Sweet coconut and condensed milk modak garnished with toasted pistachios.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-9',
      name: 'Dry Fruit Modak',
      category: 'Modak & Indian Sweets',
      price: '₹280',
      description: 'Sugar-free style modak packed with dates, figs, almonds, cashews, and walnuts.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Healthy',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-10',
      name: 'Pista Modak',
      category: 'Modak & Indian Sweets',
      price: '₹230',
      description: 'Fragrant pistachio paste modak with cardamom and green coloring.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-11',
      name: 'Mango Modak',
      category: 'Modak & Indian Sweets',
      price: '₹250',
      description: 'Seasonal Alphonso mango pulp blended with mawa for a fruity twist.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Seasonal',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-12',
      name: 'Rose Modak',
      category: 'Modak & Indian Sweets',
      price: '₹220',
      description: 'Infused with Gulkand (rose petal preserve) and pure rose water.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-13',
      name: 'Motichoor Ladoo',
      category: 'Modak & Indian Sweets',
      price: '₹160',
      description: 'Delicate tiny gram flour pearls fried in ghee and rolled into sweet golden spheres.',
      image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-14',
      name: 'Gulab Jamun',
      category: 'Modak & Indian Sweets',
      price: '₹140',
      description: 'Soft milk-solid spheres deep-fried and soaked in warm rose and cardamom syrup.',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-15',
      name: 'Rasmalai',
      category: 'Modak & Indian Sweets',
      price: '₹180',
      description: 'Soft paneer discs soaked in sweetened, thickened saffron milk garnished with pistachios.',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-16',
      name: 'Kaju Katli',
      category: 'Modak & Indian Sweets',
      price: '₹320',
      description: 'Diamond-shaped fudge made from premium cashew nuts and silver leaf.',
      image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'mis-17',
      name: 'Royal Sweets Platter',
      category: 'Modak & Indian Sweets',
      price: '₹450',
      description: 'Assortment of 6 signature modaks, kaju katli, gulab jamun, and rasmalai.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },

    // 7. CAKES & DESSERTS (17 Items)
    {
      id: 'cd-1',
      name: 'Chocolate Truffle Cake',
      category: 'Cakes & Desserts',
      price: '₹340',
      description: 'Decadent multi-layer chocolate sponge smothered in rich velvety chocolate ganache.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-2',
      name: 'Black Forest Cake',
      category: 'Cakes & Desserts',
      price: '₹310',
      description: 'Classic chocolate sponge layered with whipped cream, cherries, and chocolate shavings.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-3',
      name: 'White Forest Cake',
      category: 'Cakes & Desserts',
      price: '₹310',
      description: 'Vanilla sponge layered with white chocolate flakes, cherries, and fresh cream.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-4',
      name: 'Red Velvet Cake',
      category: 'Cakes & Desserts',
      price: '₹350',
      description: 'Stunning red cocoa sponge layered with rich cream cheese frosting.',
      image: 'https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-5',
      name: 'Pineapple Cake',
      category: 'Cakes & Desserts',
      price: '₹280',
      description: 'Light vanilla sponge moistened with pineapple syrup and fresh fruit chunks.',
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-6',
      name: 'Butterscotch Cake',
      category: 'Cakes & Desserts',
      price: '₹300',
      description: 'Vanilla sponge layered with caramel cream and crunchy butterscotch praline crunch.',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-7',
      name: 'Blueberry Cheesecake',
      category: 'Cakes & Desserts',
      price: '₹390',
      description: 'New York style baked cheesecake topped with tangy blueberry compote.',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-8',
      name: 'Chocolate Lava Cake',
      category: 'Cakes & Desserts',
      price: '₹240',
      description: 'Warm chocolate cake with a gooey, molten chocolate center that flows when cut.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-9',
      name: 'Brownie with Ice Cream',
      category: 'Cakes & Desserts',
      price: '₹260',
      description: 'Fudgy walnut chocolate brownie served warm with a scoop of vanilla ice cream and chocolate drizzle.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-10',
      name: 'Chocolate Mousse',
      category: 'Cakes & Desserts',
      price: '₹210',
      description: 'Light and airy whipped dark chocolate mousse served chilled in a glass.',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-11',
      name: 'Tiramisu',
      category: 'Cakes & Desserts',
      price: '₹320',
      description: 'Italian coffee-soaked ladyfingers layered with mascarpone cream and cocoa powder.',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-12',
      name: 'Waffle with Chocolate',
      category: 'Cakes & Desserts',
      price: '₹250',
      description: 'Crispy golden Belgian waffle drizzled with melted milk and dark chocolate.',
      image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-13',
      name: 'Belgian Chocolate Waffle',
      category: 'Cakes & Desserts',
      price: '₹290',
      description: 'Chocolate waffle loaded with dark chocolate fudge, choco-chips, and whipped cream.',
      image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-14',
      name: 'Classic Pancakes',
      category: 'Cakes & Desserts',
      price: '₹220',
      description: 'Stack of fluffy pancakes served with maple syrup, butter, and fresh berries.',
      image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-15',
      name: 'Vanilla Ice Cream',
      category: 'Cakes & Desserts',
      price: '₹100',
      description: 'Two scoops of premium Madagascar vanilla bean ice cream.',
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-16',
      name: 'Chocolate Ice Cream',
      category: 'Cakes & Desserts',
      price: '₹120',
      description: 'Two scoops of rich and creamy Belgian chocolate ice cream.',
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'cd-17',
      name: 'Sizzling Brownie',
      category: 'Cakes & Desserts',
      price: '₹310',
      description: 'Walnut brownie on a hot sizzling iron plate with vanilla ice cream and hot chocolate fudge.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },

    // 8. BEVERAGES & COFFEE (18 Items)
    {
      id: 'bc-1',
      name: 'Cappuccino',
      category: 'Beverages & Coffee',
      price: '₹170',
      description: 'Rich espresso shot topped with equal parts steamed milk and velvety microfoam.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-2',
      name: 'Cafe Latte',
      category: 'Beverages & Coffee',
      price: '₹180',
      description: 'Smooth espresso with abundant steamed milk and a delicate layer of foam.',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-3',
      name: 'Espresso',
      category: 'Beverages & Coffee',
      price: '₹120',
      description: 'Strong and bold single shot of pure extracted Arabica coffee.',
      image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'bc-4',
      name: 'Americano',
      category: 'Beverages & Coffee',
      price: '₹140',
      description: 'Espresso shot diluted with hot water for a smooth, clean coffee taste.',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'bc-5',
      name: 'Mocha',
      category: 'Beverages & Coffee',
      price: '₹200',
      description: 'Espresso combined with rich chocolate syrup and steamed milk, topped with whipped cream.',
      image: 'https://images.unsplash.com/photo-1578314675249-a6919f80cc4e?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-6',
      name: 'Cold Coffee',
      category: 'Beverages & Coffee',
      price: '₹190',
      description: 'Blended chilled milk, coffee, sugar, and ice cream topped with chocolate powder.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-7',
      name: 'Chocolate Frappe',
      category: 'Beverages & Coffee',
      price: '₹220',
      description: 'Blended iced coffee with chocolate fudge, milk, and whipped cream.',
      image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-8',
      name: 'Vanilla Frappe',
      category: 'Beverages & Coffee',
      price: '₹210',
      description: 'Blended iced coffee flavored with vanilla bean syrup and ice cream.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-9',
      name: 'Iced Latte',
      category: 'Beverages & Coffee',
      price: '₹190',
      description: 'Espresso poured over ice cubes and chilled fresh milk.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-10',
      name: 'Masala Chai',
      category: 'Beverages & Coffee',
      price: '₹70',
      description: 'Traditional Indian milk tea brewed with ginger, cardamom, cloves, and loose tea leaves.',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-11',
      name: 'Ginger Tea',
      category: 'Beverages & Coffee',
      price: '₹60',
      description: 'Refreshing tea infused with freshly grated crushed ginger root.',
      image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-12',
      name: 'Hot Chocolate',
      category: 'Beverages & Coffee',
      price: '₹210',
      description: 'Rich and thick melted chocolate blended with steamed milk and marshmallows.',
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-13',
      name: 'Fresh Lime Soda',
      category: 'Beverages & Coffee',
      price: '₹100',
      description: 'Refreshing sparkling soda with freshly squeezed lime juice, salt, and sugar syrup (sweet/salted/mixed).',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'bc-14',
      name: 'Mango Shake',
      category: 'Beverages & Coffee',
      price: '₹180',
      description: 'Thick and luscious milkshake made with ripe mango pulp and chilled milk.',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80',
      tag: 'Seasonal',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-15',
      name: 'Oreo Shake',
      category: 'Beverages & Coffee',
      price: '₹200',
      description: 'Crushed Oreo cookies blended with vanilla ice cream and milk, topped with cookie crumbs.',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-16',
      name: 'Strawberry Smoothie',
      category: 'Beverages & Coffee',
      price: '₹210',
      description: 'Blended fresh strawberries, yogurt, and honey.',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'bc-17',
      name: 'Mixed Fruit Juice',
      category: 'Beverages & Coffee',
      price: '₹170',
      description: 'Freshly extracted juice of seasonal fruits, vitamin-rich and refreshing.',
      image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'bc-18',
      name: 'Artisan Cold Brew Coffee',
      category: 'Beverages & Coffee',
      price: '₹180',
      description: 'Slow-steeped single-origin Arabica beans served over crystal-clear ice spheres.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      tag: 'Signature',
      dietary: 'Vegan'
    },

    // 9. VEGAN SPECIALTIES (11 Items)
    {
      id: 'vs-1',
      name: 'Vegan Buddha Bowl',
      category: 'Vegan Specialties',
      price: '₹340',
      description: 'Quinoa, roasted chickpeas, avocado, steamed broccoli, cherry tomatoes, and tahini dressing.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      tag: 'Healthy',
      dietary: 'Vegan'
    },
    {
      id: 'vs-2',
      name: 'Vegan Burger',
      category: 'Vegan Specialties',
      price: '₹280',
      description: 'Plant-based beetroot and bean patty with vegan mayo, lettuce, and tomato in whole wheat bun.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegan'
    },
    {
      id: 'vs-3',
      name: 'Vegan Sandwich',
      category: 'Vegan Specialties',
      price: '₹220',
      description: 'Grilled sourdough sandwich packed with avocado, hummus, grilled veggies, and greens.',
      image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'vs-4',
      name: 'Vegan Pasta',
      category: 'Vegan Specialties',
      price: '₹310',
      description: 'Penne pasta in rich dairy-free cashew alfredo sauce with garlic and mushrooms.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegan'
    },
    {
      id: 'vs-5',
      name: 'Vegan Pizza',
      category: 'Vegan Specialties',
      price: '₹370',
      description: 'Hand-tossed crust with tomato marinara, dairy-free vegan cheese, bell peppers, and olives.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'vs-6',
      name: 'Vegan Chocolate Smoothie',
      category: 'Vegan Specialties',
      price: '₹240',
      description: 'Blended raw cacao, banana, almond milk, peanut butter, and chia seeds.',
      image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'vs-7',
      name: 'Vegan Fruit Bowl',
      category: 'Vegan Specialties',
      price: '₹220',
      description: 'Assorted freshly cut seasonal tropical fruits with lime and mint dressing.',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80',
      tag: 'Healthy',
      dietary: 'Vegan'
    },
    {
      id: 'vs-8',
      name: 'Vegan Salad',
      category: 'Vegan Specialties',
      price: '₹260',
      description: 'Mixed greens, cucumber, walnuts, pomegranate arils, and lemon-herb vinaigrette.',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80',
      dietary: 'Vegan'
    },
    {
      id: 'vs-9',
      name: 'Vegan Tofu Rice Bowl',
      category: 'Vegan Specialties',
      price: '₹320',
      description: 'Pan-seared tofu cubes, stir-fried vegetables, brown rice, and soy-ginger glaze.',
      image: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegan'
    },
    {
      id: 'vs-10',
      name: 'Vegan Chocolate Dessert',
      category: 'Vegan Specialties',
      price: '₹280',
      description: 'Avocado and dark chocolate mousse tartlet with crushed nut crust.',
      image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegan'
    },
    {
      id: 'vs-11',
      name: 'Vegan Oat Milk Latte',
      category: 'Vegan Specialties',
      price: '₹210',
      description: 'Espresso combined with creamy steamed oat milk.',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80',
      dietary: 'Vegan'
    },

    // 10. SPECIAL COMBOS & FAMILY MEALS (11 Items)
    {
      id: 'sc-1',
      name: 'Modak Special Combo',
      category: 'Special Combos & Family Meals',
      price: '₹490',
      description: 'Assorted 4 Modaks, Cold Brew Coffee, Veggie Burger, and French Fries.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Signature',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-2',
      name: 'North Indian Thali',
      category: 'Special Combos & Family Meals',
      price: '₹420',
      description: 'Paneer Butter Masala, Dal Makhani, Jeera Rice, 2 Butter Naans, Raita, Salad, and Gulab Jamun.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-3',
      name: 'South Indian Combo',
      category: 'Special Combos & Family Meals',
      price: '₹360',
      description: 'Masala Dosa, 2 Idlis, 1 Medu Vada, Filter Coffee, and Payasam dessert.',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-4',
      name: 'Paneer Meal Combo',
      category: 'Special Combos & Family Meals',
      price: '₹390',
      description: 'Kadai Paneer, Jeera Rice, 2 Garlic Naans, and Brownie with Ice Cream.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-5',
      name: 'Burger and Fries Combo',
      category: 'Special Combos & Family Meals',
      price: '₹310',
      description: 'Paneer Bistro Burger, Large French Fries, and Cold Coffee or Shake.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-6',
      name: 'Pizza and Beverage Combo',
      category: 'Special Combos & Family Meals',
      price: '₹480',
      description: 'Medium Farmhouse Pizza, Cheese Garlic Bread, and 2 Fresh Lime Sodas.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-7',
      name: 'Pasta and Garlic Bread Combo',
      category: 'Special Combos & Family Meals',
      price: '₹390',
      description: 'Choice of White or Red Sauce Pasta, Cheese Garlic Bread, and Iced Latte.',
      image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281297?w=600&q=80',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-8',
      name: 'Coffee and Brownie Combo',
      category: 'Special Combos & Family Meals',
      price: '₹320',
      description: 'Cappuccino or Cold Brew with Warm Fudgy Walnut Brownie and Ice Cream.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-9',
      name: 'Family Dinner Combo',
      category: 'Special Combos & Family Meals',
      price: '₹1250',
      description: 'Serves 4: Paneer Butter Masala, Veg Biryani, Mix Veg, 6 Breads, Starter Platter, and Dessert Assortment.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-10',
      name: 'Friends Party Combo',
      category: 'Special Combos & Family Meals',
      price: '₹990',
      description: '2 Medium Pizzas, French Fries, Garlic Bread, 4 Shakes or Cold Coffees.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: 'sc-11',
      name: 'Maharaja Feast Thali',
      category: 'Special Combos & Family Meals',
      price: '₹550',
      description: 'Grand royal thali with 3 curries, dal makhani, pulao, assorted breads, raita, papad, 2 sweets, and welcome drink.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&q=80',
      tag: 'Signature',
      dietary: 'Vegetarian'
    }
  ];

  const categories = [
    { name: 'Breakfast', icon: Coffee, count: '17 items' },
    { name: 'Indian Main Course', icon: UtensilsCrossed, count: '22 items' },
    { name: 'Indian Breads & Combos', icon: UtensilsCrossed, count: '13 items' },
    { name: 'Pizza & Fast Food', icon: UtensilsCrossed, count: '17 items' },
    { name: 'Pasta & Sandwiches', icon: UtensilsCrossed, count: '13 items' },
    { name: 'Modak & Indian Sweets', icon: Sparkles, count: '17 items' },
    { name: 'Cakes & Desserts', icon: Sparkles, count: '17 items' },
    { name: 'Beverages & Coffee', icon: Coffee, count: '18 items' },
    { name: 'Vegan Specialties', icon: UtensilsCrossed, count: '11 items' },
    { name: 'Special Combos & Family Meals', icon: Sparkles, count: '11 items' }
  ];

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [reviewSubmitting, setReviewSubmitting] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [visits, setVisits] = useState<number>(() => {
    const saved = localStorage.getItem('modak_visits');
    return saved ? parseInt(saved, 10) : 2;
  });
  const [rewardUnlocked, setRewardUnlocked] = useState<boolean>(false);

  interface OrderTransaction {
    id: string;
    itemName: string;
    price: string;
    date: string;
    category: string;
  }

  const [recentOrders, setRecentOrders] = useState<OrderTransaction[]>(() => {
    const saved = localStorage.getItem('modak_recent_orders');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      { id: 'ord-1', itemName: 'Royal Kesar Modak Platter', price: '₹290', date: 'Yesterday', category: 'Modak & Indian Sweets' },
      { id: 'ord-2', itemName: 'Artisan Cold Brew Coffee', price: '₹180', date: '3 days ago', category: 'Beverages & Coffee' },
      { id: 'ord-3', itemName: 'Truffle Paneer Bistro Burger', price: '₹380', date: '5 days ago', category: 'Pizza & Fast Food' }
    ];
  });

  interface CartItem {
    item: MenuItem;
    quantity: number;
  }

  interface SavedOrder {
    id: string;
    items: { name: string; price: string; quantity: number }[];
    subtotal: number;
    taxes: number;
    deliveryFee: number;
    total: number;
    customer: {
      name: string;
      phone: string;
      address: string;
      notes: string;
      orderType: 'Delivery' | 'Pickup';
    };
    status: 'Pending' | 'Confirmed' | 'Preparing' | 'Ready' | 'Completed';
    date: string;
    prepTime: string;
  }

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderSuccessOpen, setIsOrderSuccessOpen] = useState<boolean>(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState<boolean>(false);

  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
    orderType: 'Delivery' as 'Delivery' | 'Pickup'
  });

  const [savedOrders, setSavedOrders] = useState<SavedOrder[]>(() => {
    const saved = localStorage.getItem('modak_saved_orders');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [
      {
        id: 'MODAK-ORD-8392',
        items: [{ name: 'Royal Kesar Modak Platter', price: '₹290', quantity: 1 }, { name: 'Artisan Cold Brew Coffee', price: '₹180', quantity: 2 }],
        subtotal: 650,
        taxes: 32.5,
        deliveryFee: 40,
        total: 722.5,
        customer: { name: 'Amit Sharma', phone: '+91 9876543210', address: 'Main Bazaar, Sanawad', notes: 'Less spicy please', orderType: 'Delivery' },
        status: 'Completed',
        date: 'Yesterday, 08:30 PM',
        prepTime: '25-30 mins'
      }
    ];
  });

  const [currentOrder, setCurrentOrder] = useState<SavedOrder | null>(null);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(ci => ci.item.id === item.id);
      if (existing) {
        return prev.map(ci => ci.item.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci);
      }
      return [...prev, { item, quantity: 1 }];
    });

    const newOrderTx: OrderTransaction = {
      id: 'ord-' + Date.now(),
      itemName: item.name,
      price: item.price,
      date: 'Just now',
      category: item.category
    };
    const updatedTx = [newOrderTx, ...recentOrders].slice(0, 3);
    setRecentOrders(updatedTx);
    localStorage.setItem('modak_recent_orders', JSON.stringify(updatedTx));

    if (visits < 5) {
      const nextVisits = visits + 1;
      setVisits(nextVisits);
      localStorage.setItem('modak_visits', nextVisits.toString());
    }

    alert(`✓ Added "${item.name}" to cart!`);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => {
      return prev.map(ci => {
        if (ci.item.id === id) {
          const newQty = ci.quantity + delta;
          return newQty > 0 ? { ...ci, quantity: newQty } : null;
        }
        return ci;
      }).filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems(prev => prev.filter(ci => ci.item.id !== id));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, ci) => {
      const priceNum = parseFloat(ci.item.price.replace('₹', '').replace(',', ''));
      return sum + (isNaN(priceNum) ? 0 : priceNum * ci.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const taxes = Math.round(subtotal * 0.05 * 10) / 10;
  const deliveryFee = checkoutData.orderType === 'Pickup' ? 0 : (subtotal > 0 ? 40 : 0);
  const grandTotal = Math.round((subtotal + taxes + deliveryFee) * 10) / 10;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      alert('Your cart is empty. Please add items before placing an order.');
      return;
    }
    if (!checkoutData.name.trim()) {
      alert('Please enter your name.');
      return;
    }
    if (!checkoutData.phone.trim() || checkoutData.phone.trim().length < 10) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (checkoutData.orderType === 'Delivery' && !checkoutData.address.trim()) {
      alert('Please provide a delivery address.');
      return;
    }

    const orderId = 'MODAK-ORD-' + Math.floor(1000 + Math.random() * 9000);
    const newSavedOrder: SavedOrder = {
      id: orderId,
      items: cartItems.map(ci => ({ name: ci.item.name, price: ci.item.price, quantity: ci.quantity })),
      subtotal,
      taxes,
      deliveryFee,
      total: grandTotal,
      customer: { ...checkoutData },
      status: 'Confirmed',
      date: 'Just now',
      prepTime: '25-30 mins'
    };

    const updatedOrders = [newSavedOrder, ...savedOrders];
    setSavedOrders(updatedOrders);
    localStorage.setItem('modak_saved_orders', JSON.stringify(updatedOrders));

    setCurrentOrder(newSavedOrder);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsOrderSuccessOpen(true);
  };

  const handleWhatsAppCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    const orderText = `Hello Modak-Cafe n Restaurant! I would like to place an order:%0A%0A` +
      cartItems.map(ci => `• ${ci.item.name} x ${ci.quantity} (${ci.item.price})`).join('%0A') +
      `%0A%0ASubtotal: ₹${subtotal}%0ATaxes (5%): ₹${taxes}%0ADelivery: ₹${deliveryFee}%0ATotal: ₹${grandTotal}%0A%0APlease confirm my order!`;
    window.open(`https://wa.me/919630284444?text=${orderText}`, '_blank');
  };

  useEffect(() => {
    localStorage.setItem('modak_visits', visits.toString());
    if (visits >= 5) {
      setRewardUnlocked(true);
    }
  }, [visits]);

  const handleSimulateVisit = () => {
    if (visits < 5) {
      const next = visits + 1;
      setVisits(next);
      if (next === 5) {
        setRewardUnlocked(true);
      }
    } else {
      alert('You already unlocked your free dessert reward! Redeem it at our Sanawad counter.');
    }
  };

  const handleRedeemReward = () => {
    alert('Reward code #MODAK-FREE-SWEET generated! Show this to your server to claim your free Kesar Modak.');
    setVisits(0);
    setRewardUnlocked(false);
  };

  const [shareCopied, setShareCopied] = useState<boolean>(false);

  const handleShareMenu = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  const handleVoiceSearch = () => {
    const SpeechRecognitionAPI = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionAPI) {
      alert('Speech recognition is not supported in this browser. You can type your search in the box.');
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const speechToText = event.results[0][0].transcript;
        setSearchQuery(speechToText);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
    }
  };
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState<boolean>(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState<boolean>(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubmitting(true);

    try {
      await fetch('https://formspree.io/f/mwlojkoy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Newsletter Subscription',
          email: newsletterEmail
        })
      });
      setNewsletterSuccess(true);
      setNewsletterEmail('');
      setTimeout(() => setNewsletterSuccess(false), 5000);
    } catch (err) {
      console.error('Newsletter Formspree error:', err);
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  const faqList = [
    {
      question: "What are the opening hours of Modak-Cafe n Restaurant?",
      answer: "We are open Monday to Thursday from 8:00 AM to 9:00 PM, Friday and Saturday from 8:00 AM to 11:00 PM, and Sunday from 9:00 AM to 9:00 PM. The kitchen closes 30 minutes before closing time."
    },
    {
      question: "Do I need to make a table reservation?",
      answer: "Walk-ins are always warmly welcomed! However, for weekend evenings, celebrations, or larger parties, we recommend using our online 'Book Table' reservation feature to secure your preferred spot."
    },
    {
      question: "Are your signature sweets and modaks 100% vegetarian?",
      answer: "Yes! All our signature Kesar Modaks and bakery specialties are 100% vegetarian, handcrafted fresh daily using pure ghee, premium saffron, and authentic ingredients."
    },
    {
      question: "Is high-speed Wi-Fi available for remote work?",
      answer: "Absolutely. We offer complimentary high-speed Wi-Fi across the cafe, making it a peaceful and productive space for remote work, study sessions, or casual meetings."
    },
    {
      question: "Can I book the cafe for private events or catering?",
      answer: "Yes, we offer private party bookings, birthday celebrations, anniversaries, and custom event catering services in Sanawad. Contact us via phone (+91 96302 84444) or WhatsApp for event packages."
    }
  ];

  const handleOpenMenu = (catName: string) => {
    setSelectedCategory(catName);
    setIsMenuModalOpen(true);
  };

  const handleReservationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const refId = 'MODAK-' + Math.floor(1000 + Math.random() * 9000);
    setBookingRef(refId);

    try {
      await fetch('https://formspree.io/f/mwlojkoy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Table Reservation',
          bookingReference: refId,
          name: reservationData.name,
          email: reservationData.email,
          phone: reservationData.phone,
          date: reservationData.date,
          time: reservationData.time,
          guests: reservationData.guests,
          seating: reservationData.seating,
          occasion: reservationData.occasion,
          notes: reservationData.notes
        })
      });
    } catch (err) {
      console.error('Formspree submission error:', err);
    } finally {
      setIsSubmitting(false);
      setReservationSuccess(true);
    }
  };

  const handleResetReservation = () => {
    setReservationSuccess(false);
    setIsReservationOpen(false);
    setReservationData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '19:30',
      guests: '2 Guests',
      seating: 'Indoor Cozy Corner',
      occasion: 'Casual Dining',
      notes: ''
    });
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;
    setReviewSubmitting(true);

    try {
      await fetch('https://formspree.io/f/mwlojkoy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          formType: 'Customer Review',
          name: newReview.name,
          rating: newReview.rating,
          tag: newReview.tag,
          comment: newReview.comment
        })
      });
    } catch (err) {
      console.error('Formspree review submission error:', err);
    } finally {
      setReviewSubmitting(false);
      const item: Review = {
        id: Date.now().toString(),
        name: newReview.name,
        rating: newReview.rating,
        date: 'Just now',
        comment: newReview.comment,
        tag: newReview.tag,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&q=80'
      };
      setReviewsList([item, ...reviewsList]);
      setNewReview({ name: '', rating: 5, comment: '', tag: 'Dining Experience' });
      setIsReviewOpen(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-neutral-100 flex items-center justify-center text-slate-900 p-2 md:p-6 font-['Inter',sans-serif]">
      {/* Main Container */}
      <div className="relative w-full max-w-[1600px] bg-white rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-black/5 flex flex-col">
        
        {/* HERO SECTION */}
        <div className="relative w-full h-[90vh] bg-neutral-950 overflow-hidden shrink-0">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2547&auto=format&fit=crop"
              alt="Cafe Interior"
              className="w-full h-full object-cover object-center opacity-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10"></div>
          </div>

          {/* Navbar */}
          <nav className="absolute top-0 left-0 right-0 z-40 py-8 flex justify-between items-center px-8 md:px-16">
            <a href="#" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-orange-400 group-hover:bg-white group-hover:text-orange-500 transition-all duration-300 shadow-lg">
                <ChefHat className="w-5 h-5" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="text-white font-['Plus_Jakarta_Sans'] font-bold text-lg leading-tight tracking-tight">
                  Modak-Cafe
                </span>
                <span className="text-white/70 font-['Plus_Jakarta_Sans'] text-[10px] font-medium tracking-widest uppercase">
                  n Restaurant
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3">
              <span className="hidden md:flex px-4 py-2 rounded-full border border-white/10 text-neutral-200 bg-black/20 backdrop-blur-md text-xs font-medium tracking-wide font-['Geist'] items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400" />
                Open until 10:00 PM
              </span>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative bg-white/15 backdrop-blur-md text-white hover:bg-white/25 px-4 py-2 rounded-full text-xs font-semibold font-['Geist'] transition flex items-center gap-2 border border-white/20 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-orange-400" />
                <span className="hidden sm:inline">Cart</span>
                {cartItems.reduce((sum, ci) => sum + ci.quantity, 0) > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-orange-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold shadow-md">
                    {cartItems.reduce((sum, ci) => sum + ci.quantity, 0)}
                  </span>
                )}
              </button>
              <button
                onClick={() => setIsOrderHistoryOpen(true)}
                className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-xs font-medium font-['Geist'] transition border border-white/15 cursor-pointer flex items-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5 text-orange-400" />
                <span className="hidden sm:inline">Orders</span> ({savedOrders.length})
              </button>
              <button
                onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition cursor-pointer"
                title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              >
                {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-orange-400" />}
              </button>
              <button
                onClick={() => setIsReservationOpen(true)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full text-xs font-semibold font-['Geist'] transition shadow-lg shadow-orange-500/30 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book Table
              </button>
            </div>
          </nav>

          {/* Hero Content */}
          <div className="relative w-full h-full flex flex-col justify-end pb-16 md:pb-24 px-8 md:px-16 pointer-events-none">
            <div className="pointer-events-auto">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-8">
                <div className="flex items-center gap-2 bg-white text-black px-4 py-1.5 rounded-full text-xs font-semibold font-['Geist'] shadow-xl border border-white">
                  <Star className="w-4 h-4 text-orange-500 fill-orange-500" />
                  4.9
                  <span className="text-neutral-500 font-medium">(840+ reviews)</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md text-white px-4 py-1.5 rounded-full text-xs font-medium font-['Geist'] border border-white/15">
                  <Wallet className="w-4 h-4 text-orange-400" />
                  Affordable Luxury in Sanawad
                </div>
              </div>

              <h1 className="text-white font-['Plus_Jakarta_Sans'] leading-[0.95] drop-shadow-2xl max-w-5xl text-5xl md:text-8xl mb-8 font-semibold tracking-tighter">
                Good Food...
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-white to-white">
                  Good Life.
                </span>
              </h1>

              <p className="text-neutral-300 text-lg md:text-xl font-light max-w-lg leading-relaxed font-['Geist'] mb-12">
                Experience the perfect blend of cafe culture and exquisite dining in Sanawad. Providing a "Good Food...Good Life" experience since May 2022.
              </p>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <button
                  onClick={() => handleOpenMenu('Breakfast')}
                  className="flex items-center gap-3 bg-white text-black pl-6 pr-2 py-2 rounded-full font-semibold text-sm hover:bg-neutral-100 transition-all font-['Geist'] group shadow-lg shadow-white/10 cursor-pointer"
                >
                  Explore Menu
                  <span className="bg-black text-white p-2 rounded-full transition-transform group-hover:rotate-45 duration-300 flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
                <button
                  onClick={() => setIsReservationOpen(true)}
                  className="flex items-center gap-3 bg-white/10 backdrop-blur-md text-white pl-6 pr-2 py-2 rounded-full font-medium text-sm hover:bg-white/20 transition-all font-['Geist'] group border border-white/15 cursor-pointer"
                >
                  Reserve a Table
                  <span className="bg-white/10 text-white p-2 rounded-full border border-white/10 flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 1: Narrative & Menu Grid */}
        <section className={`w-full px-8 md:px-20 py-24 md:py-32 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#121212] text-neutral-100' : 'bg-white text-neutral-900'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-20 lg:gap-24">
            {/* Narrative Column */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border ${theme === 'dark' ? 'border-neutral-700 bg-neutral-800 text-neutral-300' : 'border-neutral-200 bg-neutral-50 text-neutral-500'} text-[10px] font-semibold font-['Geist'] tracking-widest uppercase mb-8`}>
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                  Established May 3, 2022
                </span>
                <h2 className={`text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] ${theme === 'dark' ? 'text-white' : 'text-neutral-900'} font-['Plus_Jakarta_Sans'] mb-6`}>
                  Where every bite
                  <br />
                  tells a story.
                </h2>
                <p className={`${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-500'} font-['Geist'] leading-relaxed text-lg mb-8 font-light`}>
                  Modak-Cafe n Restaurant is Sanawad's sanctuary for flavor enthusiasts. We blend the warmth of traditional hospitality with the sleekness of modern cafe culture, guided by our motto: Good Food...Good Life.
                </p>

                <div className="space-y-4">
                  <div className={`flex items-start gap-4 p-4 rounded-2xl ${theme === 'dark' ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-50 border-neutral-100'} border transition-colors`}>
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold font-['Plus_Jakarta_Sans'] ${theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                        Handcrafted Sweets
                      </h4>
                      <p className={`text-xs ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-500'} font-['Geist'] mt-1 leading-relaxed`}>
                        Signature Modaks made fresh daily with premium saffron and cardamom.
                      </p>
                    </div>
                  </div>
                  <div className={`flex items-start gap-4 p-4 rounded-2xl ${theme === 'dark' ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-50 border-neutral-100'} border transition-colors`}>
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                      <Coffee className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-semibold font-['Plus_Jakarta_Sans'] ${theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>
                        Artisan Coffee
                      </h4>
                      <p className={`text-xs ${theme === 'dark' ? 'text-neutral-400' : 'text-neutral-500'} font-geist mt-1 leading-relaxed`}>
                        Single-origin beans roasted to perfection for the ultimate brew.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Menu Grid */}
            <div className="lg:col-span-7">
              <div className="bg-neutral-50/50 rounded-[2.5rem] border border-neutral-100 h-full relative overflow-hidden p-10 md:p-14">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

                <div className="relative z-10 flex justify-between items-end mb-10">
                  <div>
                    <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Interactive Menu</span>
                    <h3 className="text-2xl font-medium font-['Plus_Jakarta_Sans'] tracking-tight text-neutral-900 mt-1">
                      Curated Categories
                    </h3>
                  </div>
                  <button
                    onClick={() => handleOpenMenu('Breakfast')}
                    className="text-xs font-semibold border-b border-neutral-300 pb-0.5 hover:text-orange-600 hover:border-orange-600 transition-colors font-['Geist'] flex items-center gap-1 cursor-pointer"
                  >
                    View All Dishes
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {categories.map((cat, idx) => {
                    const IconComponent = cat.icon;
                    return (
                      <div
                        key={idx}
                        onClick={() => handleOpenMenu(cat.name)}
                        className="group bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col items-center text-center gap-4 hover:-translate-y-1 transition-all duration-300 cursor-pointer hover:shadow-md hover:border-orange-200"
                      >
                        <div className="w-12 h-12 rounded-full bg-neutral-50 group-hover:bg-orange-50 text-neutral-600 group-hover:text-orange-600 transition-colors flex items-center justify-center">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="font-medium font-['Geist'] text-sm text-neutral-900 block">
                            {cat.name}
                          </span>
                          <span className="text-[11px] text-neutral-400 font-['Geist'] mt-0.5 block">
                            {cat.count}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Bento Facilities (Dark Mode) */}
        <section className="bg-[#0A0A0A] w-full text-white px-8 md:px-20 py-24 md:py-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest font-['Geist']">Facilities & Comfort</span>
              <h2 className="text-4xl lg:text-5xl font-medium tracking-tight font-['Plus_Jakarta_Sans'] leading-[1.1] mt-2 mb-6">
                Designed for
                <span className="text-neutral-500"> Connection.</span>
              </h2>
              <p className="text-neutral-400 text-lg font-light max-w-lg font-['Geist']">
                Whether you need a quiet corner to work or a large table for celebration, our space adapts to your needs.
              </p>
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-[auto_auto] gap-8">
            {/* Card 1: Services (Tall) */}
            <div className="md:col-span-2 md:row-span-2 relative bg-neutral-900 rounded-[2rem] p-8 border border-white/5 transition-all hover:border-white/10 flex flex-col justify-between min-h-[360px] group">
              <div className="w-12 h-12 bg-neutral-800 rounded-full flex items-center justify-center text-orange-400 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-medium font-['Plus_Jakarta_Sans'] tracking-tight mb-6">
                  Premium Services
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3 text-neutral-400 font-['Geist'] text-sm hover:text-white transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-orange-400" />
                    Table Service
                  </li>
                  <li className="flex items-center gap-3 text-neutral-400 font-['Geist'] text-sm hover:text-white transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-orange-400" />
                    Curbside Pickup
                  </li>
                  <li className="flex items-center gap-3 text-neutral-400 font-['Geist'] text-sm hover:text-white transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-orange-400" />
                    Event Catering
                  </li>
                  <li className="flex items-center gap-3 text-neutral-400 font-['Geist'] text-sm hover:text-white transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-orange-400" />
                    Private Booking
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Visual (Wide) */}
            <div className="md:col-span-4 relative bg-neutral-900 rounded-[2rem] overflow-hidden p-10 group border border-white/5 min-h-[300px]">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=1600&q=80"
                alt="Cafe Vibes"
                className="absolute inset-0 w-full h-full object-cover opacity-65 group-hover:scale-105 transition duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-end">
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] tracking-wider uppercase font-semibold backdrop-blur-md border border-white/10">
                    Ambience
                  </span>
                </div>
                <div>
                  <h3 className="text-3xl font-medium font-['Plus_Jakarta_Sans'] tracking-tight mb-2">
                    Modern Comfort
                  </h3>
                  <p className="text-white/70 font-['Geist'] text-sm max-w-sm">
                    Aesthetic interiors meeting cozy functionality in Sanawad.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 3: Amenities (Small) */}
            <div className="md:col-span-2 bg-neutral-800/40 rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between hover:bg-neutral-800/60 transition-colors">
              <div className="flex justify-between items-start">
                <Wifi className="w-8 h-8 text-orange-400" />
                <span className="text-xs text-orange-400 font-['Geist'] font-semibold bg-orange-400/10 px-2.5 py-1 rounded-full">Free</span>
              </div>
              <div>
                <h4 className="text-lg font-medium font-['Plus_Jakarta_Sans'] mt-4">
                  High-Speed WiFi
                </h4>
                <p className="text-xs text-neutral-400 mt-1 font-['Geist']">
                  Perfect for remote work & study.
                </p>
              </div>
            </div>

            {/* Card 4: Accessibility (Small) */}
            <div className="md:col-span-2 bg-neutral-800/40 rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between hover:bg-neutral-800/60 transition-colors">
              <div className="flex justify-between items-start">
                <Accessibility className="w-8 h-8 text-orange-400" />
                <span className="text-xs text-orange-400 font-['Geist'] font-semibold bg-orange-400/10 px-2.5 py-1 rounded-full">100%</span>
              </div>
              <div>
                <h4 className="text-lg font-medium font-['Plus_Jakarta_Sans'] mt-4">Accessible</h4>
                <p className="text-xs text-neutral-400 mt-1 font-['Geist']">
                  Ramps and wheelchair friendly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* MASONRY PHOTO GALLERY SECTION */}
        <section className={`w-full px-8 md:px-20 py-24 md:py-32 ${theme === 'dark' ? 'bg-[#141414] text-white' : 'bg-white text-neutral-900'} transition-colors`}>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Visual Atmosphere</span>
            <h2 className="text-4xl lg:text-5xl font-medium tracking-tight font-['Plus_Jakarta_Sans'] mt-2">
              Moments at Modak-Cafe
            </h2>
            <p className="text-neutral-500 font-['Geist'] text-base mt-3">
              A glimpse into our cozy interiors, handcrafted sweets, and joyful customer gatherings in Sanawad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 auto-rows-[220px]">
            {/* Gallery item 1 (Tall) */}
            <div className="sm:row-span-2 relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Cafe Interior"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Warm Indoor Ambience</span>
              </div>
            </div>

            {/* Gallery item 2 */}
            <div className="relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&q=80"
                alt="Signature Modaks"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Royal Kesar Modak Platter</span>
              </div>
            </div>

            {/* Gallery item 3 */}
            <div className="relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&q=80"
                alt="Artisan Coffee"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Cold Brew & Latte Art</span>
              </div>
            </div>

            {/* Gallery item 4 (Wide) */}
            <div className="sm:col-span-2 relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1200&q=80"
                alt="Happy Customers"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Happy Customers & Celebrations</span>
              </div>
            </div>

            {/* Gallery item 5 */}
            <div className="relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80"
                alt="Avocado Toast"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Gourmet Breakfast Toast</span>
              </div>
            </div>

            {/* Gallery item 6 */}
            <div className="relative rounded-3xl overflow-hidden group shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80"
                alt="Bistro Burger"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-sm font-semibold font-['Plus_Jakarta_Sans']">Truffle Paneer Bistro Burger</span>
              </div>
            </div>
          </div>
        </section>

        {/* NEW ADDED SECTION: Customer Testimonials & Guest Stories */}
        <section className="bg-neutral-900 text-white w-full px-8 md:px-20 py-24 md:py-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6 relative z-10">
            <div>
              <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest font-['Geist']">Community & Feedback</span>
              <h2 className="text-4xl lg:text-5xl font-medium tracking-tight font-['Plus_Jakarta_Sans'] mt-2">
                Good Food, Real Moments.
              </h2>
            </div>
            <button
              onClick={() => setIsReviewOpen(true)}
              className="bg-white text-black hover:bg-neutral-200 px-6 py-3 rounded-full text-sm font-semibold font-['Geist'] transition flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Share Your Experience
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {reviewsList.map((rev) => (
              <div
                key={rev.id}
                className="bg-neutral-800/60 border border-white/5 rounded-3xl p-8 flex flex-col justify-between gap-6 hover:border-white/10 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-orange-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-400" />
                      ))}
                    </div>
                    <span className="text-xs text-neutral-400 font-['Geist'] px-3 py-1 bg-white/5 rounded-full">
                      {rev.tag}
                    </span>
                  </div>
                  <p className="text-neutral-300 font-['Geist'] text-sm leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-10 h-10 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h5 className="font-semibold text-sm font-['Plus_Jakarta_Sans'] text-white">
                      {rev.name}
                    </h5>
                    <span className="text-xs text-neutral-400 font-['Geist']">
                      {rev.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: Location & Time */}
        <section className="bg-neutral-50 w-full relative overflow-hidden px-8 md:px-20 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
            {/* Location Card */}
            <div className={`rounded-[2.5rem] p-8 md:p-10 border ${theme === 'dark' ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-neutral-200/60 text-neutral-900'} shadow-sm flex flex-col justify-between h-full min-h-[400px] relative overflow-hidden group`}>
              {/* Map Preview Background / Image */}
              <div className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity pointer-events-none">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
                  alt="Sanawad Map Preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shadow-md">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-semibold bg-orange-500 text-white px-3 py-1 rounded-full font-['Geist'] uppercase tracking-wider">
                    Sanawad, MP
                  </span>
                </div>
                <h3 className="text-2xl font-medium font-['Plus_Jakarta_Sans'] mb-2 tracking-tight">
                  Visit Us
                </h3>
                <p className="text-neutral-500 dark:text-neutral-400 font-['Geist'] text-base leading-relaxed mb-6">
                  Modak-Cafe n Restaurant,
                  <br />
                  Sanawad, Madhya Pradesh 451111
                </p>
              </div>

              <div className="relative z-10 space-y-4 pt-6 border-t border-neutral-100/10">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-['Geist'] uppercase tracking-wide">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  Valet Parking Available
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Modak+Cafe+n+Restaurant+Sanawad+Madhya+Pradesh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-2xl font-semibold text-xs font-['Geist'] transition flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30 cursor-pointer"
                >
                  <MapPin className="w-4 h-4" />
                  Get Directions (Google Maps)
                </a>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-neutral-900 text-white rounded-[2rem] p-10 border border-neutral-800 shadow-2xl flex flex-col justify-between h-full min-h-[320px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-bl-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-8 backdrop-blur-md border border-white/10">
                  <Clock className="w-6 h-6 text-orange-400" />
                </div>
                <h3 className="text-2xl font-medium font-['Plus_Jakarta_Sans'] mb-2 tracking-tight">
                  Opening Hours
                </h3>
                <p className="text-white/50 font-['Geist'] text-xs mb-8">
                  *Kitchen closes 30m before closing
                </p>

                <div className="space-y-4 font-['Geist'] text-sm">
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-white/75">Mon - Thu</span>
                    <span className="text-white font-medium">8:00 AM - 9:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-white/75">Fri - Sat</span>
                    <span className="text-white font-medium">8:00 AM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-3">
                    <span className="text-white/75">Sunday</span>
                    <span className="text-white font-medium">9:00 AM - 9:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LOYALTY REWARDS SECTION */}
        <section className={`w-full px-8 md:px-20 py-20 ${theme === 'dark' ? 'bg-[#161616] text-white' : 'bg-neutral-50 text-neutral-900'} border-t ${theme === 'dark' ? 'border-neutral-800' : 'border-neutral-200/60'} transition-colors`}>
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-neutral-900 via-neutral-900 to-orange-950 rounded-[2.5rem] p-8 md:p-14 text-white shadow-2xl relative overflow-hidden border border-orange-500/20">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-10">
              <div>
                <span className="text-xs font-semibold text-orange-400 uppercase tracking-widest font-['Geist']">Club Modak</span>
                <h3 className="text-3xl md:text-4xl font-bold font-['Plus_Jakarta_Sans'] mt-1">
                  Loyalty Rewards Tracker
                </h3>
                <p className="text-neutral-400 font-['Geist'] text-sm mt-2 max-w-md">
                  Visit us 5 times to unlock a free signature dessert or Kesar Modak platter on your next order!
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-6 py-4 text-center shrink-0">
                <span className="text-xs text-neutral-300 font-['Geist'] block uppercase tracking-wider">Current Progress</span>
                <span className="text-3xl font-bold font-['Plus_Jakarta_Sans'] text-orange-400">
                  {visits} / 5 <span className="text-sm font-normal text-white/70">Visits</span>
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative z-10 space-y-3 mb-8">
              <div className="flex justify-between text-xs font-semibold font-['Geist'] text-neutral-300">
                <span>0 Visits</span>
                <span>{5 - visits > 0 ? `${5 - visits} more visits until free dessert!` : 'Reward Unlocked! 🎉'}</span>
                <span>5 Visits (Goal)</span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-4 overflow-hidden p-0.5 border border-white/10">
                <div
                  className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${(visits / 5) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Actions & Checkpoints */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-['Geist']">
                <span>Check-ins persist locally in your browser storage.</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={handleSimulateVisit}
                  className="flex-1 sm:flex-none bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl text-xs font-semibold font-['Geist'] transition border border-white/15 cursor-pointer shadow-sm"
                >
                  + Simulate Cafe Visit
                </button>
                {visits >= 5 ? (
                  <button
                    onClick={handleRedeemReward}
                    className="flex-1 sm:flex-none bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-2xl text-xs font-bold font-['Geist'] transition shadow-lg shadow-orange-500/30 cursor-pointer animate-pulse"
                  >
                    🎉 Redeem Free Dessert
                  </button>
                ) : (
                  <button
                    onClick={() => alert(`You need ${5 - visits} more visits to claim your free dessert. Keep visiting Modak-Cafe!`)}
                    className="flex-1 sm:flex-none bg-neutral-800 text-neutral-400 px-6 py-3 rounded-2xl text-xs font-semibold font-['Geist'] cursor-not-allowed border border-white/5"
                  >
                    Redeem Reward (Locked)
                  </button>
                )}
              </div>
            </div>

            {/* Recent Orders Section */}
            <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-orange-400" />
                  <h4 className="text-sm font-semibold font-['Plus_Jakarta_Sans'] text-white uppercase tracking-wider">
                    Recent Orders (Last 3 Transactions)
                  </h4>
                </div>
                <span className="text-[11px] text-neutral-400 font-['Geist']">Synced from Local Storage</span>
              </div>

              {recentOrders.length === 0 ? (
                <div className="bg-neutral-800/40 rounded-2xl p-4 text-center text-xs text-neutral-400 font-['Geist']">
                  No recent orders yet. Order items from our menu to track your transactions here!
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {recentOrders.slice(0, 3).map((ord) => (
                    <div key={ord.id} className="bg-neutral-800/60 border border-white/5 rounded-2xl p-4 flex flex-col justify-between gap-2">
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-semibold font-['Plus_Jakarta_Sans'] text-white truncate max-w-[120px]">
                          {ord.itemName}
                        </span>
                        <span className="text-xs font-bold text-orange-400">{ord.price}</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] text-neutral-400 font-['Geist'] pt-2 border-t border-white/5">
                        <span className="bg-white/5 px-2 py-0.5 rounded text-neutral-300">{ord.category}</span>
                        <span>{ord.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="bg-white w-full px-8 md:px-20 py-24 md:py-32 border-t border-neutral-100">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Got Questions?</span>
              <h2 className="text-4xl lg:text-5xl font-medium tracking-tight font-['Plus_Jakarta_Sans'] text-neutral-900 mt-2">
                Frequently Asked Questions
              </h2>
              <p className="text-neutral-500 text-base font-['Geist'] mt-3 max-w-lg mx-auto">
                Everything you need to know about our services, timings, events, and handcrafted menu.
              </p>
            </div>

            <div className="space-y-4">
              {faqList.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="bg-neutral-50 border border-neutral-200/70 rounded-2xl overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-5 text-left flex justify-between items-center gap-4 focus:outline-none cursor-pointer"
                    >
                      <span className="font-semibold text-neutral-900 font-['Plus_Jakarta_Sans'] text-base md:text-lg">
                        {faq.question}
                      </span>
                      <div className={`w-8 h-8 rounded-full bg-neutral-200/70 flex items-center justify-center text-neutral-700 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-orange-100 text-orange-700' : ''}`}>
                        <ChevronRight className="w-4 h-4 rotate-90" />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-neutral-600 font-['Geist'] text-sm md:text-base leading-relaxed border-t border-neutral-200/40">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* NEWSLETTER SECTION */}
        <section className={`w-full px-8 md:px-20 py-16 ${theme === 'dark' ? 'bg-[#121212]' : 'bg-white'} border-t ${theme === 'dark' ? 'border-neutral-800' : 'border-neutral-100'} transition-colors`}>
          <div className="max-w-5xl mx-auto bg-gradient-to-r from-orange-500 to-amber-600 rounded-[2.5rem] p-8 md:p-14 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="space-y-2 max-w-lg relative z-10 text-center md:text-left">
              <span className="text-xs font-semibold uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full font-['Geist']">Stay Connected</span>
              <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] tracking-tight">Join Our Sweet Circle</h3>
              <p className="text-white/90 font-['Geist'] text-sm">
                Subscribe for exclusive seasonal menus, special events in Sanawad, and VIP dessert tasting invitations.
              </p>
              {newsletterSuccess && (
                <p className="text-xs text-yellow-200 font-semibold font-['Geist'] pt-2">
                  ✓ Successfully subscribed! Welcome to Modak-Cafe updates.
                </p>
              )}
            </div>
            <form onSubmit={handleNewsletterSubmit} className="w-full md:w-auto flex flex-col sm:flex-row gap-3 relative z-10 shrink-0">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="bg-white text-neutral-900 placeholder:text-neutral-400 px-5 py-3.5 rounded-2xl text-sm font-['Geist'] focus:outline-none shadow-lg w-full sm:w-72"
              />
              <button
                type="submit"
                disabled={newsletterSubmitting}
                className="bg-neutral-900 hover:bg-black text-white px-6 py-3.5 rounded-2xl text-sm font-semibold font-['Geist'] transition shadow-lg cursor-pointer shrink-0 disabled:opacity-50"
              >
                {newsletterSubmitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </section>

        {/* FOOTER & CTA */}
        <section className="bg-white w-full border-t border-neutral-100 px-8 md:px-20 py-24 md:py-32">
          <div className="bg-gradient-to-br from-neutral-900 to-neutral-800 rounded-[2.5rem] p-10 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-medium font-['Plus_Jakarta_Sans'] text-white mb-6 tracking-tight">
                Craving something sweet?
              </h2>
              <p className="text-neutral-400 text-lg font-['Geist'] mb-12 font-light">
                Book a table for the weekend or order our signature Modak boxes for your next event.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-4">
                <a
                  href="tel:+919630284444"
                  className="w-full md:w-auto bg-white text-black px-8 py-4 rounded-full font-semibold font-['Geist'] hover:bg-neutral-200 transition flex items-center justify-center gap-3 shadow-lg"
                >
                  <Phone className="w-5 h-5 text-orange-500" />
                  +91 96302 84444
                </a>
                <a
                  href="https://wa.me/919630284444"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto bg-green-600 text-white px-8 py-4 rounded-full font-semibold font-['Geist'] hover:bg-green-700 transition flex items-center justify-center gap-3 border border-green-500/50 shadow-lg shadow-green-900/30"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-center gap-6 text-neutral-500 text-xs font-['Geist'] uppercase tracking-widest">
              <span className="text-neutral-400">Secure Payment Options</span>
              <div className="flex gap-6 text-neutral-300">
                <span>UPI / Google Pay / PhonePe</span>
                <span>•</span>
                <span>Credit / Debit Card</span>
                <span>•</span>
                <span>Cash & Wallets</span>
              </div>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400 font-['Geist']">
            <p>© 2026 Modak-Cafe n Restaurant, Sanawad. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-neutral-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-neutral-900 transition-colors">Terms</a>
              <a href="#" className="hover:text-neutral-900 transition-colors">Instagram</a>
            </div>
          </div>
        </section>

      </div>

      {/* ================= MODALS ================= */}

      {/* 1. Menu Items Modal */}
      {isMenuModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-10 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsMenuModalOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Special Offers Banner Component */}
            <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 rounded-2xl p-5 md:p-6 text-white shadow-lg mb-8 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
              <div className="flex items-center gap-4 relative z-10 text-center sm:text-left">
                <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-[10px] font-semibold bg-black/30 px-2.5 py-0.5 rounded-full font-['Geist'] uppercase tracking-widest">
                    Limited Time Offer
                  </span>
                  <h4 className="text-base md:text-lg font-bold font-['Plus_Jakarta_Sans'] mt-1">
                    Festive Kesar Modak + Cold Brew Combo
                  </h4>
                  <p className="text-xs text-white/90 font-['Geist'] mt-0.5">
                    Get 20% OFF on our royal sweet platter and single-origin coffee pairing. Use code <span className="font-mono bg-black/20 px-1.5 py-0.5 rounded">MODAK20</span> at checkout!
                  </p>
                </div>
              </div>
              <button
                onClick={() => alert('Offer applied! Code MODAK20 has been added to your table order.')}
                className="bg-white text-orange-600 hover:bg-neutral-100 px-5 py-2.5 rounded-xl text-xs font-bold font-['Geist'] transition shadow-md whitespace-nowrap cursor-pointer shrink-0 relative z-10"
              >
                Claim Combo Deal
              </button>
            </div>

            <div className="mb-8">
              <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Menu Selection</span>
              <h3 className="text-3xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900 mt-1">
                {selectedCategory} Specialties
              </h3>
              <p className="text-neutral-500 text-sm font-['Geist'] mt-1">
                Prepared fresh daily at Modak-Cafe n Restaurant, Sanawad.
              </p>

              {/* Category Pills */}
              <div className="flex flex-wrap gap-2 mt-6">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      selectedCategory === cat.name
                        ? 'bg-neutral-900 text-white shadow-md'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              {/* Dietary Filter System */}
              <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-neutral-100">
                <span className="text-xs font-semibold text-neutral-500 font-['Geist'] mr-2">Dietary Filter:</span>
                {['All', 'Vegan', 'Vegetarian', 'Gluten-Free'].map((diet) => (
                  <button
                    key={diet}
                    onClick={() => setDietaryFilter(diet)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      dietaryFilter === diet
                        ? 'bg-orange-600 text-white shadow-md'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>

              {/* Voice & Text Search Bar */}
              <div className="mt-4 pt-4 border-t border-neutral-100 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search dishes by name or description..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 text-xs font-semibold cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <button
                  onClick={handleVoiceSearch}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shadow-sm shrink-0 ${
                    isListening
                      ? 'bg-red-600 text-white animate-pulse'
                      : 'bg-neutral-900 text-white hover:bg-orange-600'
                  }`}
                  title="Voice Search (Speak dish name)"
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-orange-400" />}
                  <span>{isListening ? 'Listening...' : 'Voice Search'}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {menuItemsData.filter(item => {
                const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
                const matchesDietary = dietaryFilter === 'All' || item.dietary === dietaryFilter;
                const matchesSearch = searchQuery === '' || 
                  item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                  item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.category.toLowerCase().includes(searchQuery.toLowerCase());
                return matchesCategory && matchesDietary && matchesSearch;
              }).length === 0 ? (
                <div className="col-span-2 py-12 text-center text-neutral-400 font-['Geist'] text-sm">
                  No dishes found matching your search and filters. Try speaking or typing another dish name!
                </div>
              ) : (
                menuItemsData.filter(item => {
                  const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
                  const matchesDietary = dietaryFilter === 'All' || item.dietary === dietaryFilter;
                  const matchesSearch = searchQuery === '' || 
                    item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.category.toLowerCase().includes(searchQuery.toLowerCase());
                  return matchesCategory && matchesDietary && matchesSearch;
                }).map((item) => (
                  <div
                    key={item.id}
                    className="bg-neutral-50 border border-neutral-200/70 rounded-2xl p-4 flex gap-4 items-center hover:shadow-md transition-shadow"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-semibold font-['Plus_Jakarta_Sans'] text-neutral-900 text-base truncate">
                          {item.name}
                        </h4>
                        <span className="font-bold text-orange-600 text-sm">
                          {item.price}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 font-['Geist'] mt-1 line-clamp-2">
                        {item.description}
                      </p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-[10px] font-semibold bg-orange-100 text-orange-700 px-2.5 py-0.5 rounded-full font-['Geist']">
                          {item.dietary}
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="bg-neutral-900 text-white hover:bg-orange-600 px-3 py-1.5 rounded-lg text-xs font-semibold font-['Geist'] transition flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" /> Order
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-100 flex justify-between items-center">
              <span className="text-xs text-neutral-500 font-['Geist']">
                * Taxes applicable. Custom dietary requests available upon order.
              </span>
              <button
                onClick={() => setIsMenuModalOpen(false)}
                className="bg-neutral-900 text-white px-6 py-2.5 rounded-full text-xs font-semibold font-['Geist'] hover:bg-neutral-800 transition cursor-pointer"
              >
                Close Menu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Table Reservation Modal */}
      {isReservationOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full shadow-2xl p-8 relative animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsReservationOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {reservationSuccess ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900">
                  Table Reserved Successfully!
                </h3>
                <div className="bg-orange-50 border border-orange-200/60 rounded-2xl p-4 text-left space-y-2 font-['Geist'] text-xs text-neutral-700 my-4">
                  <div className="flex justify-between font-semibold text-orange-900">
                    <span>Booking Reference:</span>
                    <span className="font-mono bg-orange-200 px-2 py-0.5 rounded text-orange-900">{bookingRef}</span>
                  </div>
                  <div className="flex justify-between"><span>Name:</span><span className="font-medium text-neutral-900">{reservationData.name}</span></div>
                  <div className="flex justify-between"><span>Email:</span><span className="font-medium text-neutral-900">{reservationData.email}</span></div>
                  <div className="flex justify-between"><span>Date & Time:</span><span className="font-medium text-neutral-900">{reservationData.date} at {reservationData.time}</span></div>
                  <div className="flex justify-between"><span>Party Size:</span><span className="font-medium text-neutral-900">{reservationData.guests}</span></div>
                  <div className="flex justify-between"><span>Seating:</span><span className="font-medium text-neutral-900">{reservationData.seating}</span></div>
                </div>
                <p className="text-neutral-500 text-xs font-['Geist']">
                  We have sent your confirmation email to <span className="font-semibold text-neutral-800">{reservationData.email}</span>. We look forward to welcoming you at Modak-Cafe n Restaurant, Sanawad!
                </p>
                <button
                  onClick={handleResetReservation}
                  className="w-full bg-neutral-900 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-sm transition font-['Geist'] shadow-lg cursor-pointer mt-4"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Reservation</span>
                <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900 mt-1">
                  Book a Table
                </h3>
                <p className="text-neutral-500 text-xs font-['Geist'] mt-1 mb-6">
                  Fill in your details to secure your dining experience at Modak-Cafe n Restaurant.
                </p>

                <form onSubmit={handleReservationSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={reservationData.name}
                        onChange={(e) => setReservationData({ ...reservationData, name: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@example.com"
                        value={reservationData.email}
                        onChange={(e) => setReservationData({ ...reservationData, email: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={reservationData.phone}
                        onChange={(e) => setReservationData({ ...reservationData, phone: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Table For (Guests) *</label>
                      <select
                        value={reservationData.guests}
                        onChange={(e) => setReservationData({ ...reservationData, guests: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      >
                        <option>1 Guest (Solo)</option>
                        <option>2 Guests (Couple)</option>
                        <option>4 Guests (Family)</option>
                        <option>6 Guests (Group)</option>
                        <option>8+ Party / Event</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Reservation Date *</label>
                      <input
                        type="date"
                        required
                        value={reservationData.date}
                        onChange={(e) => setReservationData({ ...reservationData, date: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Timings (Time Slot) *</label>
                      <select
                        value={reservationData.time}
                        onChange={(e) => setReservationData({ ...reservationData, time: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      >
                        <option value="09:00 AM">09:00 AM (Morning Breakfast)</option>
                        <option value="11:00 AM">11:00 AM (Brunch Coffee)</option>
                        <option value="01:00 PM">01:00 PM (Lunch Feast)</option>
                        <option value="04:30 PM">04:30 PM (Evening High Tea)</option>
                        <option value="07:30 PM">07:30 PM (Dinner Experience)</option>
                        <option value="09:00 PM">09:00 PM (Late Evening)</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Seating Preference</label>
                      <select
                        value={reservationData.seating}
                        onChange={(e) => setReservationData({ ...reservationData, seating: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      >
                        <option>Indoor Cozy Corner</option>
                        <option>Outdoor Garden Patio</option>
                        <option>Window Scenic View</option>
                        <option>Private Booth</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Occasion</label>
                      <select
                        value={reservationData.occasion}
                        onChange={(e) => setReservationData({ ...reservationData, occasion: e.target.value })}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                      >
                        <option>Casual Dining</option>
                        <option>Birthday Celebration</option>
                        <option>Anniversary</option>
                        <option>Business Meeting</option>
                        <option>Family Gathering</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Dietary Notes / Special Requests (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="Allergies, high chair needed, surprise cake request..."
                      value={reservationData.notes}
                      onChange={(e) => setReservationData({ ...reservationData, notes: e.target.value })}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-neutral-900 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-sm transition font-['Geist'] shadow-lg cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'Submitting to Modak-Cafe...' : 'Confirm Table Reservation'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Write Review Modal */}
      {isReviewOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl p-8 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsReviewOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Testimonial</span>
            <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900 mt-1">
              Share Your Experience
            </h3>
            <p className="text-neutral-500 text-xs font-['Geist'] mt-1 mb-6">
              Tell us about your visit to Modak-Cafe n Restaurant.
            </p>

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Gupta"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="p-1 focus:outline-none cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newReview.rating ? 'text-orange-500 fill-orange-500' : 'text-neutral-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Category</label>
                <select
                  value={newReview.tag}
                  onChange={(e) => setNewReview({ ...newReview, tag: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                >
                  <option value="Handcrafted Sweets">Handcrafted Sweets</option>
                  <option value="Artisan Coffee">Artisan Coffee</option>
                  <option value="Dining Experience">Dining Experience</option>
                  <option value="Family Celebration">Family Celebration</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Your Review</label>
                <textarea
                  rows={3}
                  required
                  placeholder="What did you love most about Modak-Cafe?"
                  value={newReview.comment}
                  onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={reviewSubmitting}
                className="w-full bg-neutral-900 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-sm transition font-['Geist'] shadow-lg cursor-pointer disabled:opacity-50"
              >
                {reviewSubmitting ? 'Posting Review...' : 'Post Review'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 4. Shopping Cart Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsCartOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Your Cart</span>
                <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900">
                  Table Order ({cartItems.reduce((s, ci) => s + ci.quantity, 0)} Items)
                </h3>
              </div>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-16 text-center space-y-4">
                <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto" />
                <p className="text-neutral-500 font-['Geist'] text-sm">Your cart is empty. Explore our menu and add delicious dishes!</p>
                <button
                  onClick={() => { setIsCartOpen(false); setIsMenuModalOpen(true); }}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full text-xs font-semibold font-['Geist'] transition shadow-lg cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="divide-y divide-neutral-100 max-h-[300px] overflow-y-auto pr-2">
                  {cartItems.map((ci) => (
                    <div key={ci.item.id} className="py-4 flex items-center gap-4">
                      <img src={ci.item.image} alt={ci.item.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm font-['Plus_Jakarta_Sans'] text-neutral-900 truncate">{ci.item.name}</h4>
                        <span className="text-xs font-bold text-orange-600">{ci.item.price}</span>
                      </div>
                      <div className="flex items-center gap-2 bg-neutral-100 rounded-xl p-1">
                        <button
                          onClick={() => handleUpdateQuantity(ci.item.id, -1)}
                          className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-neutral-700 hover:bg-neutral-200 transition text-xs font-bold cursor-pointer"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-xs font-semibold font-['Geist']">{ci.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(ci.item.id, 1)}
                          className="w-7 h-7 bg-white rounded-lg flex items-center justify-center text-neutral-700 hover:bg-neutral-200 transition text-xs font-bold cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => handleRemoveCartItem(ci.item.id)}
                        className="text-neutral-400 hover:text-red-500 p-2 transition cursor-pointer"
                        title="Remove item"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="bg-neutral-50 rounded-2xl p-5 space-y-2.5 font-['Geist'] text-xs text-neutral-700 border border-neutral-200/60">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes & GST (5%)</span>
                    <span className="font-semibold text-neutral-900">₹{taxes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-neutral-900">{deliveryFee === 0 ? 'FREE (Pickup)' : `₹${deliveryFee}`}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-neutral-200 text-sm font-bold text-neutral-900">
                    <span>Final Payable Amount</span>
                    <span className="text-orange-600 text-base">₹{grandTotal}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}
                    className="flex-1 bg-neutral-900 hover:bg-orange-600 text-white py-3.5 rounded-2xl text-xs font-bold font-['Geist'] transition shadow-lg cursor-pointer"
                  >
                    Proceed to Checkout (₹{grandTotal})
                  </button>
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-2xl text-xs font-bold font-['Geist'] transition shadow-lg shadow-green-900/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Checkout Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-8 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">Checkout</span>
            <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900 mt-1">
              Complete Your Order
            </h3>
            <p className="text-neutral-500 text-xs font-['Geist'] mt-1 mb-6">
              Total Payable: <span className="font-bold text-orange-600">₹{grandTotal}</span>
            </p>

            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Order Type</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setCheckoutData({ ...checkoutData, orderType: 'Delivery' })}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                      checkoutData.orderType === 'Delivery'
                        ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                    }`}
                  >
                    Home Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setCheckoutData({ ...checkoutData, orderType: 'Pickup' })}
                    className={`py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer border ${
                      checkoutData.orderType === 'Pickup'
                        ? 'bg-orange-500 text-white border-orange-500 shadow-md'
                        : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:bg-neutral-100'
                    }`}
                  >
                    Cafe Pickup
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={checkoutData.name}
                  onChange={(e) => setCheckoutData({ ...checkoutData, name: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Mobile Number (10 Digits) *</label>
                <input
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={checkoutData.phone}
                  onChange={(e) => setCheckoutData({ ...checkoutData, phone: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                />
              </div>

              {checkoutData.orderType === 'Delivery' && (
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Delivery Address in Sanawad *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="House/Flat no., Street, Landmark..."
                    value={checkoutData.address}
                    onChange={(e) => setCheckoutData({ ...checkoutData, address: e.target.value })}
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                  ></textarea>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1 font-['Geist']">Order Instructions / Notes (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Extra spicy, ring doorbell"
                  value={checkoutData.notes}
                  onChange={(e) => setCheckoutData({ ...checkoutData, notes: e.target.value })}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-orange-500 font-['Geist']"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-xl font-bold text-sm transition font-['Geist'] shadow-lg shadow-orange-500/30 cursor-pointer mt-4"
              >
                Place Order (₹{grandTotal})
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 6. Order Success Confirmation Modal */}
      {isOrderSuccessOpen && currentOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl p-8 relative animate-in fade-in zoom-in duration-200 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8" />
            </div>

            <span className="text-xs font-semibold bg-green-100 text-green-800 px-3 py-1 rounded-full font-['Geist'] uppercase tracking-wider">
              Order Confirmed 🎉
            </span>

            <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900">
              Thank You, {currentOrder.customer.name}!
            </h3>

            <div className="bg-orange-50 border border-orange-200/60 rounded-2xl p-5 text-left space-y-3 font-['Geist'] text-xs text-neutral-700 my-4">
              <div className="flex justify-between font-bold text-orange-900 pb-2 border-b border-orange-200">
                <span>Order ID:</span>
                <span className="font-mono bg-orange-200 px-2 py-0.5 rounded text-orange-900">{currentOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Prep Time:</span>
                <span className="font-semibold text-neutral-900">{currentOrder.prepTime}</span>
              </div>
              <div className="flex justify-between">
                <span>Fulfillment Type:</span>
                <span className="font-semibold text-neutral-900">{currentOrder.customer.orderType}</span>
              </div>
              <div className="flex justify-between">
                <span>Total Amount:</span>
                <span className="font-bold text-orange-600">₹{currentOrder.total}</span>
              </div>
              <div className="pt-2 border-t border-orange-200">
                <span className="font-semibold text-neutral-900 block mb-1">Ordered Items:</span>
                <ul className="space-y-1 text-neutral-600">
                  {currentOrder.items.map((it, idx) => (
                    <li key={idx} className="flex justify-between">
                      <span>{it.name} x {it.quantity}</span>
                      <span>{it.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="text-neutral-500 text-xs font-['Geist']">
              Your order is now being prepared at Modak-Cafe n Restaurant, Sanawad. You can check status in the Orders history.
            </p>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { setIsOrderSuccessOpen(false); setIsOrderHistoryOpen(true); }}
                className="flex-1 bg-neutral-900 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-xs transition font-['Geist'] cursor-pointer"
              >
                View Order History
              </button>
              <button
                onClick={() => setIsOrderSuccessOpen(false)}
                className="flex-1 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 py-3 rounded-xl font-semibold text-xs transition font-['Geist'] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 7. Order History Modal */}
      {isOrderHistoryOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 md:p-8 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsOrderHistoryOpen(false)}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-semibold text-orange-600 uppercase tracking-widest font-['Geist']">History</span>
                <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans'] text-neutral-900">
                  Your Past Orders ({savedOrders.length})
                </h3>
              </div>
            </div>

            {savedOrders.length === 0 ? (
              <div className="py-16 text-center text-neutral-500 font-['Geist'] text-sm">
                No order history found. Place an order to see it here!
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {savedOrders.map((ord) => (
                  <div key={ord.id} className="bg-neutral-50 border border-neutral-200/70 rounded-2xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-mono text-xs font-bold text-orange-600 bg-orange-100 px-2.5 py-1 rounded-full">{ord.id}</span>
                        <span className="text-xs text-neutral-400 ml-3">{ord.date}</span>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        ord.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        ord.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {ord.status}
                      </span>
                    </div>

                    <div className="text-xs font-['Geist'] text-neutral-700 space-y-1 pt-2 border-t border-neutral-200/60">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex justify-between">
                          <span>{it.name} x {it.quantity}</span>
                          <span className="font-semibold">{it.price}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-neutral-200/60 text-xs font-semibold">
                      <span className="text-neutral-500">{ord.customer.orderType} • {ord.customer.name}</span>
                      <span className="text-orange-600 text-sm font-bold">Total: ₹{ord.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
