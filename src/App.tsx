/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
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
  MicOff
} from 'lucide-react';

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
  dietary: 'Vegan' | 'Vegetarian' | 'Gluten-Free';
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
    {
      id: '1',
      name: 'Royal Kesar Modak Platter',
      category: 'Sweets',
      price: '₹290',
      description: 'Handcrafted signature modaks infused with Kashmiri saffron, dry fruits, and pure ghee.',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80',
      tag: 'Bestseller',
      dietary: 'Vegetarian'
    },
    {
      id: '2',
      name: 'Artisan Cold Brew Coffee',
      category: 'Beverages',
      price: '₹180',
      description: 'Slow-steeped single-origin Arabica beans served over crystal-clear ice spheres.',
      image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&q=80',
      tag: 'Signature',
      dietary: 'Vegan'
    },
    {
      id: '3',
      name: 'Avocado Sourdough Toast',
      category: 'Breakfast',
      price: '₹340',
      description: 'Fresh smashed avocado, chili flakes, poached farm egg, and microgreens on toasted artisanal sourdough.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80',
      tag: 'Chef Choice',
      dietary: 'Vegetarian'
    },
    {
      id: '4',
      name: 'Truffle Paneer Bistro Burger',
      category: 'Bistro',
      price: '₹380',
      description: 'Crispy cottage cheese patty, truffle aioli, pickled onions, and crisp lettuce in a brioche bun.',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
      tag: 'Popular',
      dietary: 'Vegetarian'
    },
    {
      id: '5',
      name: 'Exotic Berry Smoothie Bowl',
      category: 'Vegan',
      price: '₹260',
      description: 'Blended wild berries, coconut yogurt, chia seeds, granola, and edible flower toppings.',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80',
      tag: 'Healthy',
      dietary: 'Vegan'
    },
    {
      id: '6',
      name: 'Saffron Pistachio Latte',
      category: 'Beverages',
      price: '₹220',
      description: 'Velvety steamed milk infused with real pistachio paste and fragrant saffron strands.',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80',
      tag: 'Special',
      dietary: 'Vegetarian'
    }
  ];

  const categories = [
    { name: 'Breakfast', icon: Coffee, count: '12 items' },
    { name: 'Sweets', icon: Sparkles, count: '16 items' },
    { name: 'Bistro', icon: UtensilsCrossed, count: '18 items' },
    { name: 'Beverages', icon: Coffee, count: '14 items' },
    { name: 'Specials', icon: Sparkles, count: '8 items' },
    { name: 'Vegan', icon: UtensilsCrossed, count: '10 items' }
  ];

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [reviewSubmitting, setReviewSubmitting] = useState<boolean>(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);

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

            <div className="flex items-center gap-4">
              <span className="hidden md:flex px-4 py-2 rounded-full border border-white/10 text-neutral-200 bg-black/20 backdrop-blur-md text-xs font-medium tracking-wide font-['Geist'] items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400" />
                Open until 10:00 PM
              </span>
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
                          onClick={() => alert(`Added ${item.name} to your table order list!`)}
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

    </div>
  );
}
