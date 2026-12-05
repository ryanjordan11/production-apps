import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, Download, Wand2, RefreshCw, Layers, X, AlertCircle, 
  Camera, MapPin, Smile, Eye, Trash2, Activity, Sliders, 
  Grid, Image as ImageIcon, Sparkles, Check, ArrowRight, 
  Menu, Disc, Box, Film, Calendar, Globe, User, Terminal, Palette, RotateCcw,
  Sun, Moon, ChevronRight, Users, Briefcase, Plane, Monitor, Clock
} from 'lucide-react';

// --- API CONFIGURATION ---
const apiKey = ""; // Injected by runtime environment

// --- 1. LOOK PACKS DATA (With Examples) ---
const LOOK_PACKS = [
  { 
    id: 'pack_holiday', 
    title: 'Holidays', 
    description: 'Festive atmospheres, snowy cabins, and warm lighting.',
    icon: <Calendar size={20} />,
    gradient: 'from-red-900/80 to-green-900/80',
    examples: [
      'https://images.unsplash.com/photo-1512389142860-9c449e58a543?w=400&q=80',
      'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=400&q=80',
      'https://images.unsplash.com/photo-1576919228236-a097c32a5cd4?w=400&q=80'
    ],
    presets: ['holiday_xmas_morning', 'holiday_santa', 'holiday_nye', 'holiday_halloween', 'holiday_thanksgiving'] 
  },
  { 
    id: 'pack_highend', 
    title: 'High End', 
    description: 'Quiet luxury, private jets, old money aesthetic.',
    icon: <Disc size={20} />,
    gradient: 'from-yellow-900/80 to-amber-900/80',
    examples: [
      'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=400&q=80',
      'https://images.unsplash.com/photo-1566438480900-0609be27a4be?w=400&q=80',
      'https://images.unsplash.com/photo-1622692229986-7497d394b995?w=400&q=80'
    ],
    presets: ['celeb_private_jet', 'celeb_yacht', 'celeb_f1_monaco', 'celeb_vanity_fair', 'celeb_time100'] 
  },
  { 
    id: 'pack_candid', 
    title: 'Candid', 
    description: 'Unposed, authentic, caught-in-the-moment shots.',
    icon: <Camera size={20} />,
    gradient: 'from-blue-900/80 to-slate-900/80',
    examples: [
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&q=80',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
      'https://images.unsplash.com/photo-1554151228-14d9def656ec?w=400&q=80'
    ],
    presets: ['life_coffee', 'life_street', 'life_subway', 'life_bar', 'life_rooftop'] 
  },
  { 
    id: 'pack_selfie', 
    title: 'Selfie', 
    description: 'Viral angles, influencer lighting, mirror shots.',
    icon: <User size={20} />,
    gradient: 'from-pink-900/80 to-purple-900/80',
    examples: [
      'https://images.unsplash.com/photo-1516961642265-531546e84af2?w=400&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=400&q=80'
    ],
    presets: ['group_oscars', 'group_met_bathroom', 'celeb_paparazzi_street', 'life_car', 'travel_tokyo'] 
  },
  { 
    id: 'pack_future', 
    title: 'Future', 
    description: 'Cyberpunk, space travel, and neon noir.',
    icon: <Globe size={20} />,
    gradient: 'from-cyan-900/80 to-blue-900/80',
    examples: [
      'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400&q=80',
      'https://images.unsplash.com/photo-1614728853913-3e7202901590?w=400&q=80',
      'https://images.unsplash.com/photo-1580661902409-cf22047814c4?w=400&q=80'
    ],
    presets: ['movie_matrix', 'movie_bladerunner', 'fantasy_cyber_angel', 'fantasy_cyborg', 'prof_coding'] 
  },
  { 
    id: 'pack_movie', 
    title: 'Cinema', 
    description: 'Cinematic color grading and dramatic composition.',
    icon: <Film size={20} />,
    gradient: 'from-indigo-900/80 to-violet-900/80',
    examples: [
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80',
      'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&q=80',
      'https://images.unsplash.com/photo-1478720568477-152d9b164e63?w=400&q=80'
    ],
    presets: ['movie_wes', 'movie_dune', 'movie_barbie', 'movie_oppenheimer', 'movie_joker'] 
  },
];

// --- 2. MODIFIERS DATA ---
const EMOTIONS = [
  { id: 'original', label: 'Original' },
  { id: 'happy', label: 'Radiant Smile' },
  { id: 'laughing', label: 'Laughing' },
  { id: 'moody', label: 'Moody / Serious' },
  { id: 'crying', label: 'Crying' },
  { id: 'surprised', label: 'Shocked' },
  { id: 'fierce', label: 'Fierce / Model' },
  { id: 'flirty', label: 'Flirty / Wink' },
  { id: 'bored', label: 'Bored / Stoic' },
  { id: 'zen', label: 'Peaceful / Zen' },
  { id: 'confident', label: 'Confident' },
  { id: 'scared', label: 'Scared' },
  { id: 'tired', label: 'Exhausted' },
  { id: 'silly', label: 'Silly Face' },
  { id: 'focused', label: 'Intensely Focused' },
  { id: 'drunk', label: 'Tipsy / Party' },
  { id: 'love', label: 'In Love / Adoring' },
];

const SCENES = [
  { id: 'original', label: 'Original Scene' },
  { id: 'paris', label: 'Paris (Eiffel)' },
  { id: 'beach', label: 'Tropical Beach' },
  { id: 'nyc', label: 'NYC Times Square' },
  { id: 'cyber_city', label: 'Cyberpunk City' },
  { id: 'mars', label: 'Surface of Mars' },
  { id: 'red_carpet', label: 'Red Carpet' },
  { id: 'gym', label: 'Luxury Gym' },
  { id: 'jungle', label: 'Deep Jungle' },
  { id: 'snow', label: 'Snowy Peak' },
  { id: 'castle', label: 'Medieval Castle' },
  { id: 'underwater', label: 'Underwater' },
  { id: 'space_station', label: 'Space Station' },
  { id: 'desert', label: 'Sahara Desert' },
  { id: 'tokyo', label: 'Tokyo Night' },
  { id: 'bedroom', label: 'Messy Bedroom' },
  { id: 'office', label: 'Glass Office' },
  { id: 'yacht', label: 'Superyacht Deck' },
  { id: 'private_jet', label: 'Private Jet Interior' },
  { id: 'stadium', label: 'Packed Stadium' },
];

const ACTIONS = [
  { id: 'original', label: 'Original Action' },
  { id: 'running', label: 'Running' },
  { id: 'dancing', label: 'Dancing' },
  { id: 'eating', label: 'Eating' },
  { id: 'drinking', label: 'Drinking' },
  { id: 'reading', label: 'Reading' },
  { id: 'phone', label: 'On Phone' },
  { id: 'pointing', label: 'Pointing' },
  { id: 'jumping', label: 'Jumping' },
  { id: 'sleeping', label: 'Sleeping' },
  { id: 'singing', label: 'Singing' },
  { id: 'driving', label: 'Driving' },
  { id: 'laughing_group', label: 'Laughing with group' },
  { id: 'hug', label: 'Hugging' },
  { id: 'cheering', label: 'Cheering' },
];

const SHOT_TYPES = [
  { id: 'original', label: 'Standard Angle' },
  { id: 'selfie', label: 'Handheld Selfie' },
  { id: 'wide_selfie', label: '0.5x Wide Selfie' },
  { id: 'mirror', label: 'Mirror Reflection' },
  { id: 'candid', label: 'Candid / Off Guard' },
  { id: 'paparazzi', label: 'Telephoto Paparazzi' },
  { id: 'gopro', label: 'Fisheye / GoPro' },
  { id: 'low_angle', label: 'Low Angle (Hero)' },
  { id: 'high_angle', label: 'High Angle (Top Down)' },
  { id: 'dutch', label: 'Dutch Angle (Tilt)' },
  { id: 'macro', label: 'Extreme Close-up' },
  { id: 'drone', label: 'Drone View' },
  { id: 'security', label: 'CCTV Grainy' },
  { id: 'film', label: '35mm Film Grain' },
];

// --- 3. ALL 12 CATEGORIES & 200+ PRESETS ---
const PRESETS = [
  // --- 1. CELEB: EVENTS ---
  { id: 'celeb_oscars', category: 'Celeb: Events', type: 'solo', label: 'The Oscars Red Carpet', prompt: 'Walking the red carpet at the Academy Awards next to a famous hollywood actor, wearing a tuxedo or gown, flashes, golden statues in background.' },
  { id: 'celeb_met_gala', category: 'Celeb: Events', type: 'solo', label: 'Met Gala Stairs', prompt: 'Posing on the Met Gala stairs with a fashion icon, wearing an avant-garde outfit, photographers everywhere, floral decor.' },
  { id: 'celeb_cannes', category: 'Celeb: Events', type: 'solo', label: 'Cannes Riviera', prompt: 'Standing on the sunny croisette in Cannes with a movie director, palm trees, paparazzi, french riviera vibe.' },
  { id: 'celeb_grammys', category: 'Celeb: Events', type: 'solo', label: 'Grammy Awards Stage', prompt: 'Holding a golden gramophone award next to a famous pop star, stage lighting, confetti falling.' },
  { id: 'celeb_fashion_week', category: 'Celeb: Events', type: 'solo', label: 'Paris Fashion Week', prompt: 'Sitting front row at Paris Fashion Week next to a supermodel and a designer, runway models walking by.' },
  { id: 'celeb_ted_talk', category: 'Celeb: Events', type: 'solo', label: 'Tech Keynote', prompt: 'Backstage at a tech product launch with a famous billionaire tech mogul, wearing casual black t-shirt and jeans.' },
  { id: 'celeb_white_house', category: 'Celeb: Events', type: 'duo', label: 'State Dinner', prompt: 'Shaking hands with the President at a White House state dinner, formal attire, flags in background.' },
  { id: 'celeb_vanity_fair', category: 'Celeb: Events', type: 'group', label: 'After Party', prompt: 'Holding a burger and champagne at the Vanity Fair Oscar Party, standing with a group of A-list celebrities.' },
  { id: 'celeb_walk_fame', category: 'Celeb: Events', type: 'duo', label: 'Walk of Fame Star', prompt: 'Kneeling next to a freshly unveiled star on the Hollywood Walk of Fame with a legendary actor.' },
  { id: 'celeb_time100', category: 'Celeb: Events', type: 'group', label: 'Time 100 Gala', prompt: 'Clinking glasses at the Time 100 Gala with world leaders and influencers, formal black tie, elegant ballroom.' },
  { id: 'celeb_davos', category: 'Celeb: Events', type: 'duo', label: 'Davos Summit', prompt: 'Walking in the snow at the World Economic Forum in Davos with a tech billionaire, wearing puffy jackets and badges.' },
  { id: 'celeb_superbowl_suite', category: 'Celeb: Events', type: 'group', label: 'Super Bowl Suite', prompt: 'Cheering in a luxury Super Bowl suite with famous rappers and athletes, stadium view in background.' },
  { id: 'celeb_wimbledon', category: 'Celeb: Events', type: 'duo', label: 'Royal Box', prompt: 'Sitting in the Royal Box at Wimbledon next to royalty and actors, wearing sunglasses and smart summer attire.' },
  { id: 'celeb_f1_monaco', category: 'Celeb: Events', type: 'group', label: 'Monaco GP VIP', prompt: 'On a yacht trackside at the Monaco Grand Prix with drivers and models, holding champagne.' },
  { id: 'celeb_comic_con', category: 'Celeb: Events', type: 'group', label: 'Comic-Con Panel', prompt: 'Sitting on a panel at San Diego Comic-Con with the cast of a Marvel movie, microphones, cheering crowd.' },
  { id: 'celeb_kentucky_derby', category: 'Celeb: Events', type: 'duo', label: 'Kentucky Derby', prompt: 'Wearing a giant hat or seersucker suit at the Kentucky Derby with celebrities, mint julep in hand.' },
  { id: 'celeb_unicef', category: 'Celeb: Events', type: 'duo', label: 'UNICEF Ball', prompt: 'Posing at a charity gala step-and-repeat with a famous humanitarian actress, blue lighting.' },
  { id: 'celeb_gg_table', category: 'Celeb: Events', type: 'group', label: 'Golden Globes', prompt: 'Sitting at a round banquet table at the Golden Globes, laughing with a famous comedian host, drinking moet.' },
  { id: 'celeb_kennedy', category: 'Celeb: Events', type: 'group', label: 'Kennedy Center', prompt: 'Wearing a rainbow ribbon medallion at the Kennedy Center Honors, standing for applause with legends.' },

  // --- 2. CELEB: ON SET ---
  { id: 'celeb_talk_show', category: 'Celeb: On Set', type: 'duo', label: 'Late Night Guest', prompt: 'Sitting on the guest couch of a Late Night Talk Show, laughing with the famous host, city skyline backdrop, mug on desk.' },
  { id: 'celeb_action_movie', category: 'Celeb: On Set', type: 'duo', label: 'Action Movie Hero', prompt: 'Running away from an explosion with a famous action movie star, dirty faces, tactical gear, movie set.' },
  { id: 'celeb_sitcom', category: 'Celeb: On Set', type: 'group', label: '90s Sitcom Set', prompt: 'Sitting on a couch in a coffee shop set with the cast of a famous 90s sitcom, laughing, bright studio lighting.' },
  { id: 'celeb_news', category: 'Celeb: On Set', type: 'duo', label: 'News Anchor Desk', prompt: 'Sitting at the news desk co-anchoring with a famous journalist, breaking news graphic on screen, wearing a blazer.' },
  { id: 'celeb_reality', category: 'Celeb: On Set', type: 'solo', label: 'Reality Confessional', prompt: 'Sitting in a reality TV confessional chair, green screen background, looking dramatic, talking to camera.' },
  { id: 'celeb_period_drama', category: 'Celeb: On Set', type: 'duo', label: 'Regency Drama', prompt: 'Wearing a regency era ballgown or suit, standing in a ballroom with a Duke, Bridgerton style.' },
  { id: 'celeb_scifi', category: 'Celeb: On Set', type: 'duo', label: 'Space Opera Set', prompt: 'Wearing a jedi robe or space suit, holding a laser sword, standing next to a famous sci-fi creature or robot.' },
  { id: 'celeb_cooking', category: 'Celeb: On Set', type: 'duo', label: 'Cooking Show Host', prompt: 'Cooking in a studio kitchen with a famous angry chef, holding a pan, fresh ingredients, bright lights.' },
  { id: 'celeb_snl', category: 'Celeb: On Set', label: 'SNL Monologue', type: 'group', prompt: 'Standing on the SNL stage during the monologue with the guest host and cast members, applauding.' },
  { id: 'celeb_game_show', category: 'Celeb: On Set', type: 'duo', label: 'Game Show Podium', prompt: 'Standing behind a podium on a quiz show, high-fiving the host, confetti falling, winning money.' },
  { id: 'celeb_hot_ones', category: 'Celeb: On Set', type: 'duo', label: 'Hot Wings Interview', prompt: 'Sitting at a black table with a bald interviewer, eating incredibly spicy wings, milk glass, black backdrop.' },
  { id: 'celeb_carpool', category: 'Celeb: On Set', type: 'duo', label: 'Carpool Karaoke', prompt: 'Singing in the passenger seat of an SUV with a british host, GoPro cameras on windshield, laughing.' },
  { id: 'celeb_vogue_home', category: 'Celeb: On Set', type: 'solo', label: '73 Questions Tour', prompt: 'Walking through a luxury minimalist mansion answering questions for Vogue, holding a matcha latte.' },
  { id: 'celeb_ad_tour', category: 'Celeb: On Set', type: 'solo', label: 'Arch Digest Tour', prompt: 'Standing in a multi-million dollar living room showing off the architecture to a camera crew.' },
  { id: 'celeb_graham', category: 'Celeb: On Set', type: 'group', label: 'Red Couch Chat', prompt: 'Sitting on a red sofa with three other A-list celebrities, drinking wine, laughing at a story.' },
  { id: 'celeb_between_ferns', category: 'Celeb: On Set', type: 'duo', label: 'Awkward Interview', prompt: 'Sitting between two potted ferns being interviewed by a bearded comedian, awkward expression.' },
  { id: 'celeb_masterclass', category: 'Celeb: On Set', type: 'solo', label: 'MasterClass Lecture', prompt: 'Sitting in a dark cinematic room speaking wisdom to the camera, "MasterClass" lighting aesthetic.' },
  { id: 'celeb_shark_tank', category: 'Celeb: On Set', type: 'group', label: 'The Tank Pitch', prompt: 'Standing in front of a row of five millionaire investors pitching a product, tv studio lighting.' },
  { id: 'celeb_podcast_joe', category: 'Celeb: On Set', type: 'duo', label: 'Joe\'s Podcast', prompt: 'Wearing headphones in a red studio with a famous podcaster, large microphone, neon sign.' },
  { id: 'celeb_wired', category: 'Celeb: On Set', type: 'duo', label: 'Autocomplete Test', prompt: 'Holding a white board with google search stickers, peeling them off with a co-star.' },

  // --- 3. CELEB: MUSIC ---
  { id: 'celeb_studio', category: 'Celeb: Music', type: 'duo', label: 'Recording Studio', prompt: 'Sitting at a mixing desk with a famous rap producer, soundproofing foam, gold records on wall.' },
  { id: 'celeb_music_video', category: 'Celeb: Music', type: 'duo', label: 'Music Video Set', prompt: 'Dancing in a hype Williams style music video with a hip hop star, fisheye lens, bright colors, shiny suits.' },
  { id: 'celeb_tour_bus', category: 'Celeb: Music', type: 'group', label: 'Tour Bus Lounge', prompt: 'Hanging out on a luxury tour bus with a rock band, playing guitar, pizza boxes, messy rockstar vibe.' },
  { id: 'celeb_dj_booth', category: 'Celeb: Music', type: 'duo', label: 'Ibiza DJ Booth', prompt: 'Standing in the DJ booth at a mega club with a famous DJ, hands in the air, crowd below, lasers.' },
  { id: 'celeb_karaoke', category: 'Celeb: Music', type: 'duo', label: 'Karaoke Duet', prompt: 'Singing into a microphone in a private karaoke room with a pop diva, neon lights, drinks on table.' },
  { id: 'celeb_kpop', category: 'Celeb: Music', type: 'group', label: 'K-Pop Group', prompt: 'Posing in a coordinated outfit with a famous K-Pop boy band or girl group, colorful background, peace signs.' },
  { id: 'celeb_country', category: 'Celeb: Music', type: 'duo', label: 'Nashville Stage', prompt: 'Playing an acoustic guitar on a stool next to a country music legend, cowboy boots, spotlight.' },
  { id: 'celeb_jazz', category: 'Celeb: Music', type: 'duo', label: 'Smoky Jazz Club', prompt: 'Playing piano or saxophone in a smoky jazz club with a legend, dimly lit, classy atmosphere.' },
  { id: 'celeb_opera', category: 'Celeb: Music', type: 'duo', label: 'Opera Box View', prompt: 'Watching an opera from a private box with a famous tenor, holding binoculars, velvet curtains.' },
  { id: 'celeb_coachella', category: 'Celeb: Music', type: 'group', label: 'Coachella VIP', prompt: 'In the VIP section at Coachella with influencers, ferris wheel in background, flower crown, sunset.' },
  { id: 'celeb_eras', category: 'Celeb: Music', type: 'duo', label: 'The Eras Stage', prompt: 'On a massive stadium stage wearing a sparkly bodysuit next to a blonde pop superstar, backup dancers, huge crowd.' },
  { id: 'celeb_tiny_desk', category: 'Celeb: Music', type: 'group', label: 'Tiny Desk Set', prompt: 'Crammed behind a cluttered office desk performing an acoustic set with a band, NPR vibe.' },
  { id: 'celeb_halftime', category: 'Celeb: Music', type: 'group', label: 'Halftime Show', prompt: 'Performing on the Super Bowl halftime show stage, fireworks, marching band, stadium lights.' },
  { id: 'celeb_wrapped', category: 'Celeb: Music', type: 'group', label: 'Wrapped Party', prompt: 'At an exclusive Spotify party with top streaming artists, colorful data graphics projected on walls.' },
  { id: 'celeb_rolling_stone', category: 'Celeb: Music', type: 'duo', label: 'Cover Shoot', prompt: 'Posing for the cover of Rolling Stone magazine with a rock legend, edgy lighting, leather jackets.' },
  { id: 'celeb_glastonbury', category: 'Celeb: Music', type: 'group', label: 'Pyramid Stage', prompt: 'Waving a flag on the Glastonbury Pyramid stage with a legacy band, sunset, flags in crowd.' },
  { id: 'celeb_rap_battle', category: 'Celeb: Music', type: 'group', label: 'Rap Battle Ring', prompt: 'In a circle of people rap battling a famous lyricist, intense expression, crowd hype.' },
  { id: 'celeb_tomorrowland', category: 'Celeb: Music', type: 'group', label: 'Tomorrowland Main', prompt: 'On the main stage of Tomorrowland with a famous EDM DJ, fantasy decor, fireworks, massive crowd.' },
  { id: 'celeb_broadway', category: 'Celeb: Music', type: 'group', label: 'Broadway Bows', prompt: 'Taking a bow on a Broadway stage with a famous musical theatre star, holding flowers, spotlight.' },
  { id: 'celeb_abbey_road', category: 'Celeb: Music', type: 'group', label: 'Abbey Road Crossing', prompt: 'Walking across the Abbey Road zebra crossing with a famous British rock band, sunny London day.' },

  // --- 4. CELEB: CASUAL ---
  { id: 'celeb_courtside', category: 'Celeb: Casual', type: 'duo', label: 'Courtside NBA', prompt: 'Sitting courtside at an NBA game next to a famous rapper, holding popcorn, players in background.' },
  { id: 'celeb_paparazzi_street', category: 'Celeb: Casual', type: 'duo', label: 'Paparazzi Walk', prompt: 'Walking out of a restaurant with a supermodel, hiding face from flashing cameras, street style.' },
  { id: 'celeb_coffee', category: 'Celeb: Casual', type: 'duo', label: 'Coffee Run', prompt: 'Walking down the street holding iced coffees with a famous comedian, laughing, casual clothes.' },
  { id: 'celeb_gym', category: 'Celeb: Casual', type: 'duo', label: 'Gym Buddy', prompt: 'Lifting weights at Gold\'s Gym with a famous bodybuilder actor, sweaty, spotting each other.' },
  { id: 'celeb_yacht', category: 'Celeb: Casual', type: 'group', label: 'Superyacht Deck', prompt: 'Sunbathing on a superyacht in St Tropez with a Leonardo-esque actor, champagne, blue ocean.' },
  { id: 'celeb_private_jet', category: 'Celeb: Casual', type: 'duo', label: 'Private Jet Seat', prompt: 'Sitting in cream leather seats on a private jet playing cards with a famous rapper, clouds out window.' },
  { id: 'celeb_f1', category: 'Celeb: Casual', type: 'duo', label: 'F1 Paddock Walk', prompt: 'Walking in the Formula 1 paddock with a champion driver, wearing team headset and pass, race cars behind.' },
  { id: 'celeb_golf', category: 'Celeb: Casual', type: 'duo', label: 'Pro-Am Golf Green', prompt: 'High-fiving a famous golfer on the green, wearing golf attire, sunny day, caddies in background.' },
  { id: 'celeb_shopping', category: 'Celeb: Casual', type: 'duo', label: 'Rodeo Drive', prompt: 'Carrying shopping bags on Rodeo Drive with a reality TV star, expensive cars, palm trees.' },
  { id: 'celeb_disguise', category: 'Celeb: Casual', type: 'duo', label: 'In Disguise', prompt: 'Wearing baseball caps and sunglasses, eating street food with a mega-star, trying not to be noticed.' },
  { id: 'celeb_tech_campus', category: 'Celeb: Casual', type: 'duo', label: 'Tech Campus Walk', prompt: 'Walking through a Silicon Valley tech campus with a hoodie-wearing billionaire CEO, discussing the future.' },
  { id: 'celeb_erewhon', category: 'Celeb: Casual', type: 'duo', label: 'Erewhon Run', prompt: 'Walking out of Erewhon market in LA with a famous influencer, holding $20 smoothies, yoga clothes.' },
  { id: 'celeb_nobu', category: 'Celeb: Casual', type: 'duo', label: 'Nobu Dinner', prompt: 'Eating sushi at Nobu Malibu with a famous actor, ocean view, candlelit table.' },
  { id: 'celeb_hiking', category: 'Celeb: Casual', type: 'duo', label: 'Runyon Hike', prompt: 'Hiking Runyon Canyon with a fitness celebrity, overlooking Los Angeles, athletic gear.' },
  { id: 'celeb_island', category: 'Celeb: Casual', type: 'duo', label: 'Private Island Beach', prompt: 'Walking on a pristine white sand beach on a private island with a billionaire, turquoise water.' },
  { id: 'celeb_met_steps', category: 'Celeb: Casual', type: 'duo', label: 'Met Museum Steps', prompt: 'Eating lunch on the steps of the Met museum with a fashion it-girl, Gossip Girl vibes.' },
  { id: 'celeb_aspen', category: 'Celeb: Casual', type: 'group', label: 'Aspen Ski Lodge', prompt: 'Apres-ski drinks in Aspen with Mariah-style divas, snowy mountains, fur coats, hot chocolate.' },
  { id: 'celeb_bodega', category: 'Celeb: Casual', type: 'duo', label: 'NYC Bodega Run', prompt: 'Buying snacks at a NYC bodega late at night with a famous comedian, neon signs, casual vibe.' },
  { id: 'celeb_dog_walk', category: 'Celeb: Casual', type: 'duo', label: 'Tribeca Dog Walk', prompt: 'Walking french bulldogs in Tribeca with a famous actor, cobblestone streets, casual autumn outfits.' },
  { id: 'celeb_airport', category: 'Celeb: Casual', type: 'duo', label: 'LAX Airport Arrival', prompt: 'Walking through LAX with a pop star, surrounded by bodyguards, flashing cameras, wearing sunglasses.' },

  // --- 5. GROUP: CELEB ---
  { id: 'group_oscars', category: 'Group: Celeb', type: 'group', label: 'Oscars Selfie', prompt: 'In a group selfie at the Oscars with A-list actors like Brad and Meryl, tuxedos, golden statues.' },
  { id: 'group_yacht', category: 'Group: Celeb', type: 'group', label: 'Leo\'s Yacht Party', prompt: 'Partying on a yacht with Leo and supermodels, holding champagne, ocean background.' },
  { id: 'group_friends', category: 'Group: Celeb', type: 'group', label: 'Friends Reunion', prompt: 'Sitting on the orange couch at Central Perk with the cast of Friends, drinking coffee.' },
  { id: 'group_avengers', category: 'Group: Celeb', type: 'group', label: 'Avengers Assemble', prompt: 'Standing in a hero pose with the Avengers cast, costumes, battle damage.' },
  { id: 'group_kardashians', category: 'Group: Celeb', type: 'group', label: 'Kardashian Dinner', prompt: 'Sitting at a minimalist table with the Kardashian sisters, large salads, reality TV lighting.' },
  { id: 'group_nba', category: 'Group: Celeb', type: 'group', label: 'NBA Locker Room', prompt: 'Celebrating in the locker room with NBA champions, champagne spraying, goggles.' },
  { id: 'group_bts', category: 'Group: Celeb', type: 'group', label: 'BTS Backstage', prompt: 'Doing finger hearts with BTS backstage, colorful outfits, K-pop aesthetic.' },
  { id: 'group_snl_goodbyes', category: 'Group: Celeb', type: 'group', label: 'SNL Goodnights', prompt: 'Hugging on the SNL stage during credits with the cast and guest host.' },
  { id: 'group_royal', category: 'Group: Celeb', type: 'group', label: 'Royal Balcony', prompt: 'Waving from the Buckingham Palace balcony with the Royal Family, formal hats.' },
  { id: 'group_met_bathroom', category: 'Group: Celeb', type: 'group', label: 'Met Bathroom Selfie', prompt: 'Crowded mirror selfie in the Met Gala bathroom with supermodels and designers.' },
  { id: 'group_rock_band', category: 'Group: Celeb', type: 'group', label: 'Band Practice', prompt: 'Jamming in a garage with a legendary rock band like the Rolling Stones.' },
  { id: 'group_influencer_house', category: 'Group: Celeb', type: 'group', label: 'Hype House', prompt: 'Dancing in a TikTok video with famous Gen Z influencers, ring light reflection.' },
  { id: 'group_late_night', category: 'Group: Celeb', type: 'group', label: 'Talk Show Couch', prompt: 'Squeezed on a talk show couch with two other famous guests, laughing.' },
  { id: 'group_ocean_eleven', category: 'Group: Celeb', type: 'group', label: 'Casino Heist Crew', prompt: 'Walking in slow motion out of a casino with a heist crew, suits, sunglasses.' },
  { id: 'group_breaking_bad', category: 'Group: Celeb', type: 'duo', label: 'Cooking in RV', prompt: 'In a hazmat suit inside an RV with Walter and Jesse, blue smoke.' },
  { id: 'group_harry_potter', category: 'Group: Celeb', type: 'group', label: 'Gryffindor Common Room', prompt: 'Sitting by the fire in robes with Harry, Ron, and Hermione.' },
  { id: 'group_office', category: 'Group: Celeb', type: 'group', label: 'The Office Conf. Room', prompt: 'Sitting in a boring meeting with Michael Scott and Dwight, looking at camera.' },
  { id: 'group_star_wars', category: 'Group: Celeb', type: 'group', label: 'Millennium Falcon', prompt: 'In the cockpit of the Falcon with Han and Chewie, hyperspace stars.' },
  { id: 'group_soccer', category: 'Group: Celeb', type: 'group', label: 'World Cup Team', prompt: 'In the team huddle before a penalty kick with Messi or Ronaldo.' },
  { id: 'group_rap_video', category: 'Group: Celeb', type: 'group', label: 'Rap Video Posse', prompt: 'Standing in front of a lowrider with a famous rapper and crew, stacks of money.' },

  // --- 6. MOVIE: SCENE ---
  { id: 'movie_wes', category: 'Movie: Scene', type: 'solo', label: 'Wes Anderson', prompt: 'Symmetrical composition, pastel colors, quirky outfit, deadpan expression, Grand Budapest Hotel vibe.' },
  { id: 'movie_matrix', category: 'Movie: Scene', type: 'solo', label: 'Matrix Dodge', prompt: 'Leaning back dodging bullets, green code rain, leather trenchcoat, sunglasses.' },
  { id: 'movie_dune', category: 'Movie: Scene', type: 'solo', label: 'Arrakis Desert', prompt: 'Walking on sand dunes in a stillsuit, spice in the air, giant worm in distance.' },
  { id: 'movie_barbie', category: 'Movie: Scene', type: 'solo', label: 'Barbie Land', prompt: 'Everything is pink plastic, driving a pink convertible, perfect hair.' },
  { id: 'movie_oppenheimer', category: 'Movie: Scene', type: 'solo', label: 'Trinity Test', prompt: 'Wearing a fedora and goggles, watching a nuclear explosion in black and white IMAX quality.' },
  { id: 'movie_titanic', category: 'Movie: Scene', type: 'duo', label: 'Titanic Bow', prompt: 'Arms spread wide on the bow of the Titanic at sunset, "King of the World" moment.' },
  { id: 'movie_joker', category: 'Movie: Scene', type: 'solo', label: 'Joker Stairs', prompt: 'Dancing on concrete stairs in a red suit, clown makeup, gritty city lighting.' },
  { id: 'movie_topgun', category: 'Movie: Scene', type: 'solo', label: 'Top Gun Cockpit', prompt: 'Inside a fighter jet cockpit, G-force face, aviator sunglasses, blue sky.' },
  { id: 'movie_lalaland', category: 'Movie: Scene', type: 'duo', label: 'La La Land Dance', prompt: 'Dancing under a streetlamp at twilight overlooking LA, yellow dress/suit.' },
  { id: 'movie_pulp', category: 'Movie: Scene', type: 'duo', label: 'Pulp Fiction Diner', prompt: 'Sitting in a diner booth holding a gun, black suit, drinking coffee.' },
  { id: 'movie_fightclub', category: 'Movie: Scene', type: 'duo', label: 'Fight Club Soap', prompt: 'Standing in a dilapidated house, holding pink soap, bruised face.' },
  { id: 'movie_harry_sally', category: 'Movie: Scene', type: 'duo', label: 'Diner Booth', prompt: 'Sitting in Katz deli eating a sandwich, retro autumn vibes.' },
  { id: 'movie_bladerunner', category: 'Movie: Scene', type: 'solo', label: 'Blade Runner Rain', prompt: 'Neon city, heavy rain, transparent umbrella, holographic ads reflected in eyes.' },
  { id: 'movie_midsommar', category: 'Movie: Scene', type: 'group', label: 'May Queen', prompt: 'Wearing a massive dress made of colorful flowers, bright sunny meadow, crying.' },
  { id: 'movie_batman', category: 'Movie: Scene', type: 'solo', label: 'Gotham Rooftop', prompt: 'Standing on a gargoyle in the rain, cape billowing, bat signal in clouds.' },
  { id: 'movie_lord_rings', category: 'Movie: Scene', type: 'group', label: 'Fellowship', prompt: 'Walking through New Zealand mountains with a wizard, elf, and dwarf.' },
  { id: 'movie_wolf_wallstreet', category: 'Movie: Scene', type: 'group', label: 'Trading Floor', prompt: 'Yelling into a microphone on a chaotic trading floor, throwing money.' },
  { id: 'movie_avatar', category: 'Movie: Scene', type: 'solo', label: 'Pandora Na\'vi', prompt: 'Blue skin (optional), bioluminescent forest, floating seeds, riding a banshee.' },
  { id: 'movie_godfather', category: 'Movie: Scene', type: 'solo', label: 'The Don', prompt: 'Sitting in a dark leather chair, petting a cat, tuxedo, rose in lapel.' },
  { id: 'movie_shine', category: 'Movie: Scene', type: 'solo', label: 'Overlook Hotel', prompt: 'Standing in the hallway with the patterned carpet, tricycle, ghostly twins.' },

  // --- 7. BEHIND SCENES ---
  { id: 'bts_makeup', category: 'Behind Scenes', type: 'solo', label: 'Makeup Chair', prompt: 'Sitting in a director chair getting makeup done by two artists, ring light.' },
  { id: 'bts_green_screen', category: 'Behind Scenes', type: 'solo', label: 'Green Screen', prompt: 'Acting dramatically in front of a green screen, tracking dots on face.' },
  { id: 'bts_director', category: 'Behind Scenes', type: 'solo', label: 'Director Monitor', prompt: 'Looking intensely at a video village monitor, wearing headphones, pointing.' },
  { id: 'bts_trailer', category: 'Behind Scenes', type: 'solo', label: 'Star Trailer', prompt: 'Stepping out of a silver movie trailer, holding a script, sunglasses.' },
  { id: 'bts_table_read', category: 'Behind Scenes', type: 'group', label: 'Table Read', prompt: 'Sitting at a long table with famous actors reading scripts, water bottles.' },
  { id: 'bts_paparazzi_hiding', category: 'Behind Scenes', type: 'duo', label: 'Hiding in Car', prompt: 'Ducking in the back seat of a tinted SUV, covering face with bag.' },
  { id: 'bts_sound_booth', category: 'Behind Scenes', type: 'solo', label: 'ADR Recording', prompt: 'Recording dialogue in a sound booth, watching movie scene on screen.' },
  { id: 'bts_stunt', category: 'Behind Scenes', type: 'duo', label: 'Stunt Double', prompt: 'Standing next to a stunt double who looks exactly like you, wires attached.' },
  { id: 'bts_craft_services', category: 'Behind Scenes', type: 'solo', label: 'Craft Services', prompt: 'Eating a donut at the craft services table on a film set.' },
  { id: 'bts_costume_fitting', category: 'Behind Scenes', type: 'solo', label: 'Costume Fitting', prompt: 'Standing on a podium being measured by tailors, half-finished gown.' },
  { id: 'bts_audition', category: 'Behind Scenes', type: 'solo', label: 'Casting Tape', prompt: 'Standing against a plain blue wall, holding a slate with name.' },
  { id: 'bts_wrap_party', category: 'Behind Scenes', type: 'group', label: 'Wrap Party', prompt: 'Drinking champagne at a wrap party, DJ, crew members dancing.' },
  { id: 'bts_vfx_suit', category: 'Behind Scenes', type: 'solo', label: 'MoCap Suit', prompt: 'Wearing a grey motion capture suit with balls, ping pong ball helmet.' },
  { id: 'bts_premiere_prep', category: 'Behind Scenes', type: 'duo', label: 'Glam Squad', prompt: 'Getting hair sprayed and dress zipped simultaneously, hotel room chaos.' },
  { id: 'bts_script', category: 'Behind Scenes', type: 'solo', label: 'Learning Lines', prompt: 'Sitting in a folding chair on a sidewalk highlighted script, stressed.' },
  { id: 'bts_interview_junket', category: 'Behind Scenes', type: 'duo', label: 'Press Junket', prompt: 'Sitting in front of a movie poster answering questions from a reporter.' },
  { id: 'bts_fan_signing', category: 'Behind Scenes', type: 'group', label: 'Autograph Signing', prompt: 'Signing a poster for a screaming fan at a barricade.' },
  { id: 'bts_limo', category: 'Behind Scenes', type: 'group', label: 'Limo Ride', prompt: 'Drinking champagne in a limo with entourage on the way to an event.' },
  { id: 'bts_award_win', category: 'Behind Scenes', type: 'solo', label: 'Engraving Oscar', prompt: 'Watching an award statue get engraved with name, holding champagne.' },
  { id: 'bts_morning_show', category: 'Behind Scenes', type: 'group', label: 'Morning TV', prompt: 'Cooking segment on a morning show, fake kitchen, smiling hosts.' },

  // --- 8. HOLIDAY ---
  { id: 'holiday_xmas_morning', category: 'Holiday', type: 'group', label: 'Xmas Morning', prompt: 'Opening presents in pajamas under a tree, wrapping paper everywhere.' },
  { id: 'holiday_santa', category: 'Holiday', type: 'duo', label: 'Mall Santa', prompt: 'Sitting on Santa\'s lap (ironically), awkward smile, mall setting.' },
  { id: 'holiday_nye', category: 'Holiday', type: 'group', label: 'NYE Countdown', prompt: 'Wearing 2025 glasses, confetti falling, shouting happy new year.' },
  { id: 'holiday_halloween', category: 'Holiday', type: 'solo', label: 'Halloween Party', prompt: 'Wearing a spooky costume, holding a red cup, pumpkin decor.' },
  { id: 'holiday_thanksgiving', category: 'Holiday', type: 'group', label: 'Turkey Carving', prompt: 'Holding a carving knife over a huge turkey, family at table.' },
  { id: 'holiday_valentine', category: 'Holiday', type: 'duo', label: 'Valentine Dinner', prompt: 'Romantic dinner, heart balloons, box of chocolates, roses.' },
  { id: 'holiday_fireworks', category: 'Holiday', type: 'solo', label: '4th of July', prompt: 'Watching fireworks on a beach, holding a sparkler, USA colors.' },
  { id: 'holiday_birthday', category: 'Holiday', type: 'solo', label: 'Birthday Cake', prompt: 'Blowing out candles on a cake, party hat, balloons in background.' },
  { id: 'holiday_easter', category: 'Holiday', type: 'solo', label: 'Easter Egg Hunt', prompt: 'Holding a basket of eggs in a garden, pastel colors, bunny ears.' },
  { id: 'holiday_hanukkah', category: 'Holiday', type: 'group', label: 'Lighting Menorah', prompt: 'Lighting the menorah candles, latkes on table, family gathering.' },
  { id: 'holiday_st_pat', category: 'Holiday', type: 'group', label: 'St Patricks Pub', prompt: 'Wearing green, holding a Guinness, crowded pub atmosphere.' },
  { id: 'holiday_mardi_gras', category: 'Holiday', type: 'group', label: 'Mardi Gras Float', prompt: 'Throwing beads from a balcony, wearing a mask, purple and green.' },
  { id: 'holiday_oktoberfest', category: 'Holiday', type: 'group', label: 'Oktoberfest Tent', prompt: 'Holding a giant stein of beer, wearing lederhosen/dirndl, tent.' },
  { id: 'holiday_wedding', category: 'Holiday', type: 'duo', label: 'Wedding Guest', prompt: 'Dressed formally, holding champagne, floral arch background.' },
  { id: 'holiday_coachella', category: 'Holiday', type: 'group', label: 'Festival Squad', prompt: 'Glitter makeup, sunset, ferris wheel, sitting on grass.' },
  { id: 'holiday_ski_lodge', category: 'Holiday', type: 'group', label: 'Ski Lodge Fire', prompt: 'Drinking cocoa by a fire in a lodge, snow outside window.' },
  { id: 'holiday_beach_party', category: 'Holiday', type: 'group', label: 'Spring Break', prompt: 'Red cups, beach ball, ocean, sunglasses, chaotic fun.' },
  { id: 'holiday_pumpkin', category: 'Holiday', type: 'duo', label: 'Pumpkin Patch', prompt: 'Holding a pumpkin in a field, flannel shirt, hay bales.' },
  { id: 'holiday_cherry', category: 'Holiday', type: 'solo', label: 'Cherry Blossoms', prompt: 'Standing under pink cherry blossom trees in Japan, spring vibe.' },
  { id: 'holiday_diwali', category: 'Holiday', type: 'group', label: 'Diwali Lights', prompt: 'Holding sparklers/diyas, traditional dress, rangoli on floor.' },

  // --- 9. VINTAGE ---
  { id: 'vintage_20s', category: 'Vintage', type: 'group', label: 'Roaring 20s', prompt: 'Flapper dress/tuxedo, holding a martini, art deco party, black and white.' },
  { id: 'vintage_50s_diner', category: 'Vintage', type: 'duo', label: '50s Diner Milkshake', prompt: 'Drinking a milkshake with two straws, jukebox, poodle skirt/leather jacket.' },
  { id: 'vintage_60s_hippie', category: 'Vintage', type: 'group', label: 'Woodstock 69', prompt: 'Flower crown, tie-dye, sitting on a VW bus, playing acoustic guitar.' },
  { id: 'vintage_70s_disco', category: 'Vintage', type: 'solo', label: '70s Disco Fever', prompt: 'Under a disco ball, bell bottoms, pointing finger, dance floor.' },
  { id: 'vintage_80s_mall', category: 'Vintage', type: 'group', label: '80s Mall Hangout', prompt: 'Big hair, neon clothes, holding shopping bags, food court.' },
  { id: 'vintage_90s_grunge', category: 'Vintage', type: 'solo', label: '90s Grunge Park', prompt: 'Flannel shirt, ripped jeans, skate park, fisheye lens.' },
  { id: 'vintage_y2k', category: 'Vintage', type: 'solo', label: 'Y2K Pop Room', prompt: 'Metallic outfit, flip phone, futuristic white room, blue tint.' },
  { id: 'vintage_victorian', category: 'Vintage', type: 'solo', label: 'Victorian Portrait', prompt: 'Sepia tone, stern face, high collar, oval frame vignette.' },
  { id: 'vintage_western', category: 'Vintage', type: 'duo', label: 'Wild West Saloon', prompt: 'Cowboy hat, saloon doors, sepia, wanted poster vibe.' },
  { id: 'vintage_polaroid', category: 'Vintage', type: 'group', label: 'Faded Polaroid Flash', prompt: 'Overexposed flash, house party, handwritten date on bottom.' },
  { id: 'vintage_renaissance', category: 'Vintage', type: 'solo', label: 'Renaissance Portrait', prompt: 'Dressed as royalty, velvet robes, holding a goblet, painted style.' },
  { id: 'vintage_film_noir', category: 'Vintage', type: 'solo', label: 'Film Noir Detective', prompt: 'Shadow of blinds on face, smoking, fedora, rainy window.' },
  { id: 'vintage_newsreel', category: 'Vintage', type: 'group', label: '1940s Newsreel', prompt: 'Grainy b&w, waving to troops/crowd, vintage microphone.' },
  { id: 'vintage_vhs', category: 'Vintage', type: 'solo', label: 'VHS Glitch Tape', prompt: 'Home video aesthetic, tracking lines, time stamp in corner.' },
  { id: 'vintage_pinup', category: 'Vintage', type: 'solo', label: '50s Pinup Style', prompt: 'Polka dot swimsuit, posing on a beach ball, retro illustration style.' },
  { id: 'vintage_arcade', category: 'Vintage', type: 'solo', label: '80s Neon Arcade', prompt: 'Face lit by arcade cabinet glow, neon carpet, focused gaming.' },
  { id: 'vintage_drive_in', category: 'Vintage', type: 'duo', label: 'Drive-In Movie', prompt: 'Sitting in a convertible watching a movie screen, popcorn.' },
  { id: 'vintage_vinyl', category: 'Vintage', type: 'solo', label: 'Record Store Browse', prompt: 'Browsing vinyl records, headphones around neck, 70s vibe.' },
  { id: 'vintage_polaroid_car', category: 'Vintage', type: 'group', label: 'Road Trip 1999', prompt: 'Crammed in a car, disposable camera flash, map.' },
  { id: 'vintage_miami_vice', category: 'Vintage', type: 'duo', label: 'Miami Vice 80s', prompt: 'White suit, pastel t-shirt, sunset, palm trees, speedboat.' },

  // --- 10. PROFESSIONAL ---
  { id: 'prof_linkedin', category: 'Professional', type: 'solo', label: 'LinkedIn Headshot', prompt: 'Studio grey background, arms crossed, blazer, confident smile.' },
  { id: 'prof_ted_talk', category: 'Professional', type: 'solo', label: 'Keynote Speaker', prompt: 'On stage, clicker in hand, big screen behind with charts.' },
  { id: 'prof_boardroom', category: 'Professional', type: 'group', label: 'Board Meeting', prompt: 'Sitting at the head of a long table, glass office, suits.' },
  { id: 'prof_coding', category: 'Professional', type: 'solo', label: 'Late Night Coding', prompt: 'Multiple monitors, dark room, matrix code reflection, hoodie.' },
  { id: 'prof_construction', category: 'Professional', type: 'solo', label: 'Architect Site', prompt: 'Holding blueprints, hard hat, pointing at a skyscraper.' },
  { id: 'prof_doctor', category: 'Professional', type: 'solo', label: 'Hospital Round', prompt: 'Wearing white coat, stethoscope, clean hospital hallway.' },
  { id: 'prof_lawyer', category: 'Professional', type: 'solo', label: 'Courtroom Podium', prompt: 'Standing at a podium in court, suit, judge in background.' },
  { id: 'prof_news_anchor', category: 'Professional', type: 'solo', label: 'News Anchor Desk', prompt: 'Reading papers at a news desk, "Live" graphic.' },
  { id: 'prof_podcast', category: 'Professional', type: 'duo', label: 'Podcast Studio', prompt: 'Professional mic, headphones, soundproofing foam.' },
  { id: 'prof_chef', category: 'Professional', type: 'solo', label: 'Executive Chef', prompt: 'Chef whites, plating a dish with tweezers, stainless steel kitchen.' },
  { id: 'prof_pilot', category: 'Professional', type: 'solo', label: 'Airline Cockpit', prompt: 'In cockpit, uniform, headset, clouds out window.' },
  { id: 'prof_firefighter', category: 'Professional', type: 'group', label: 'Fire Station Crew', prompt: 'Standing in front of a fire truck in gear, holding helmet.' },
  { id: 'prof_artist', category: 'Professional', type: 'solo', label: 'Art Studio Painter', prompt: 'Covered in paint, standing in front of canvas, holding brush.' },
  { id: 'prof_musician', category: 'Professional', type: 'group', label: 'Symphony Orchestra', prompt: 'Playing instrument in formal wear, concert hall.' },
  { id: 'prof_realtor', category: 'Professional', type: 'solo', label: 'Luxury Realtor', prompt: 'Standing in a modern mansion doorway, arms open.' },
  { id: 'prof_scientist', category: 'Professional', type: 'solo', label: 'Lab Research', prompt: 'Holding a beaker, safety goggles, white coat, microscope.' },
  { id: 'prof_astronaut', category: 'Professional', type: 'solo', label: 'NASA Suit Portrait', prompt: 'Orange flight suit, holding helmet, american flag background.' },
  { id: 'prof_farmer', category: 'Professional', type: 'solo', label: 'Vineyard Owner', prompt: 'Holding a glass of wine in a vineyard at sunset, linen shirt.' },
  { id: 'prof_teacher', category: 'Professional', type: 'group', label: 'Classroom Lecture', prompt: 'Writing on a chalkboard, students raising hands.' },
  { id: 'prof_stock_floor', category: 'Professional', type: 'group', label: 'Stock Exchange', prompt: 'Yelling on the floor, holding papers, ticker tape.' },

  // --- 11. FANTASY ---
  { id: 'fantasy_elf', category: 'Fantasy', type: 'solo', label: 'Elven Archer', prompt: 'Pointed ears, forest armor, holding a bow, glowing woods.' },
  { id: 'fantasy_cyber_angel', category: 'Fantasy', type: 'solo', label: 'Cyber Angel', prompt: 'Neon mechanical wings, halo, floating in cyberspace.' },
  { id: 'fantasy_mermaid', category: 'Fantasy', type: 'solo', label: 'Deep Mermaid', prompt: 'Underwater, tail, bubbles, sunlight filtering down.' },
  { id: 'fantasy_vampire', category: 'Fantasy', type: 'duo', label: 'Gothic Vampire', prompt: 'Pale skin, red eyes, victorian castle, holding a candle.' },
  { id: 'fantasy_wizard', category: 'Fantasy', type: 'solo', label: 'Wizard Tower', prompt: 'Reading a glowing tome, floating objects, beard/robes.' },
  { id: 'fantasy_fairy', category: 'Fantasy', type: 'solo', label: 'Garden Fairy', prompt: 'Tiny, sitting on a mushroom, translucent wings.' },
  { id: 'fantasy_cyborg', category: 'Fantasy', type: 'solo', label: 'Battle Cyborg', prompt: 'Half metal face, red glowing eye, ruined city.' },
  { id: 'fantasy_greek_god', category: 'Fantasy', type: 'solo', label: 'Olympian God', prompt: 'White toga, golden laurel, clouds, marble columns.' },
  { id: 'fantasy_pirate', category: 'Fantasy', type: 'group', label: 'Pirate Captain', prompt: 'On a ship deck, hat, sword, storm brewing.' },
  { id: 'fantasy_zombie', category: 'Fantasy', type: 'group', label: 'Zombie Survivor', prompt: 'Dirty, holding a bat, horde of zombies behind.' },
  { id: 'fantasy_steampunk', category: 'Fantasy', type: 'solo', label: 'Steampunk Pilot', prompt: 'Brass goggles, leather vest, airship background.' },
  { id: 'fantasy_witch', category: 'Fantasy', type: 'group', label: 'Forest Coven', prompt: 'Dancing around a fire in the woods at night, robes.' },
  { id: 'fantasy_astronaut_flower', category: 'Fantasy', type: 'solo', label: 'Floral Space', prompt: 'Astronaut suit but helmet is filled with flowers.' },
  { id: 'fantasy_ghost', category: 'Fantasy', type: 'solo', label: 'Victorian Ghost', prompt: 'Translucent, standing in a hallway, blue tint.' },
  { id: 'fantasy_demon', category: 'Fantasy', type: 'solo', label: 'Neon Demon', prompt: 'Horns, red lighting, club setting, glowing skin.' },
  { id: 'fantasy_samurai', category: 'Fantasy', type: 'solo', label: 'Ronin Samurai', prompt: 'Kimono, katana, cherry blossoms falling, rain.' },
  { id: 'fantasy_viking', category: 'Fantasy', type: 'group', label: 'Viking Raid Boat', prompt: 'Fur cloak, shield, longboat, icy fjord.' },
  { id: 'fantasy_superhero', category: 'Fantasy', type: 'solo', label: 'City Superhero', prompt: 'Tight spandex suit, cape, floating above city.' },
  { id: 'fantasy_villain', category: 'Fantasy', type: 'solo', label: 'Supervillain Lair', prompt: 'Sitting on a throne, petting a cat, dark lair.' },
  { id: 'fantasy_glitch_god', category: 'Fantasy', type: 'solo', label: 'Glitch Entity', prompt: 'Body dissolving into pixels, digital void.' },

  // --- 12. TRAVEL ---
  { id: 'travel_paris', category: 'Travel', type: 'solo', label: 'Eiffel Picnic', prompt: 'Sitting on a blanket with baguette/wine, Eiffel tower behind.' },
  { id: 'travel_santorini', category: 'Travel', type: 'solo', label: 'Santorini Roof', prompt: 'Blue domes, white walls, bright sun, ocean view.' },
  { id: 'travel_bali', category: 'Travel', type: 'solo', label: 'Bali Jungle Swing', prompt: 'Swinging over a jungle rice terrace, long dress.' },
  { id: 'travel_tokyo', category: 'Travel', type: 'solo', label: 'Shibuya Crossing', prompt: 'Standing in the middle of the crossing, neon signs, umbrella.' },
  { id: 'travel_ny_taxi', category: 'Travel', type: 'solo', label: 'NYC Taxi Hail', prompt: 'Hailing a yellow cab, Times Square, fashion coat.' },
  { id: 'travel_safari', category: 'Travel', type: 'group', label: 'Safari Jeep', prompt: 'In a jeep, binoculars, elephant/giraffe in background.' },
  { id: 'travel_venice', category: 'Travel', type: 'duo', label: 'Gondola Ride', prompt: 'Sitting in a gondola, canals, striped shirt.' },
  { id: 'travel_iceland', category: 'Travel', type: 'solo', label: 'Northern Lights', prompt: 'Wrapped in blanket, looking up at green aurora.' },
  { id: 'travel_egypt', category: 'Travel', type: 'solo', label: 'Pyramids Camel', prompt: 'Camel ride, pyramids in background, desert sun.' },
  { id: 'travel_london', category: 'Travel', type: 'solo', label: 'Red Phone Booth', prompt: 'Leaning out of a red telephone box, Big Ben behind.' },
  { id: 'travel_korea', category: 'Travel', type: 'duo', label: 'Seoul Street Food', prompt: 'Eating street food at night market, steam, neon.' },
  { id: 'travel_swiss', category: 'Travel', type: 'solo', label: 'Swiss Alps Hike', prompt: 'Hiking, green meadow, snow capped peaks, cow.' },
  { id: 'travel_machu', category: 'Travel', type: 'solo', label: 'Machu Picchu View', prompt: 'Sitting on a wall overlooking ruins, llamas.' },
  { id: 'travel_disney', category: 'Travel', type: 'group', label: 'Disney Castle Ears', prompt: 'Wearing mouse ears, castle background, balloons.' },
  { id: 'travel_amsterdam', category: 'Travel', type: 'solo', label: 'Canal Bike Bridge', prompt: 'Riding a bike over a bridge, flowers in basket.' },
  { id: 'travel_hawaii', category: 'Travel', type: 'solo', label: 'Tropical Waterfall', prompt: 'Swimming under a tropical waterfall, lush green.' },
  { id: 'travel_train', category: 'Travel', type: 'solo', label: 'Orient Express', prompt: 'Looking out window of luxury train, tea cup.' },
  { id: 'travel_vanlife', category: 'Travel', type: 'duo', label: 'Van Life Sunset', prompt: 'Sitting in back of open van, ocean view, cozy bedding.' },
  { id: 'travel_cappadocia', category: 'Travel', type: 'solo', label: 'Hot Air Balloons', prompt: 'Breakfast on a terrace, hundreds of balloons in sky.' },
  { id: 'travel_pool', category: 'Travel', type: 'solo', label: 'Jungle Infinity Pool', prompt: 'Edge of infinity pool, jungle view, cocktail.' },
];

const categories = [...new Set(PRESETS.map(p => p.category))];

const App = () => {
  // Navigation & State
  const [currentView, setCurrentView] = useState('studio');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeOverlay, setActiveOverlay] = useState(null); // 'upload_pack' | 'confirm_pack'
  
  // Studio State
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedPack, setSelectedPack] = useState(null);
  const [selectedPresetId, setSelectedPresetId] = useState('celeb_oscars');
  const [generationCount, setGenerationCount] = useState(1);
  const [generatedResults, setGeneratedResults] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  
  // Tuning
  const [selectedEmotions, setSelectedEmotions] = useState([]); 
  const [selectedScenes, setSelectedScenes] = useState([]); 
  const [selectedActions, setSelectedActions] = useState([]); 
  const [selectedShotType, setSelectedShotType] = useState('original');

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fileInputRef = useRef(null);
  const packInputRef = useRef(null);

  // --- HANDLERS ---

  const handleFileChange = (e, isPack = false) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setSelectedImage(reader.result);
        if (isPack) {
          handleGenerate(true);
          setActiveOverlay(null);
        }
      };
    }
  };

  const toggleSelection = (currentList, id, setter) => {
    if (currentList.includes(id)) setter(currentList.filter(item => item !== id));
    else setter([...currentList, id]);
  };

  const handleGenerate = async (forcePack = false) => {
    if (!selectedImage) return;
    
    const activePack = forcePack ? selectedPack : (currentView === 'studio' ? selectedPack : null);
    
    let promptsToRun = [];
    let mods = "";
    if (selectedEmotions.length) mods += `Emotion: ${selectedEmotions.map(e => EMOTIONS.find(x => x.id === e).label).join(', ')}. `;
    if (selectedScenes.length) mods += `Scene: ${selectedScenes.map(s => SCENES.find(x => x.id === s).label).join(', ')}. `;
    if (selectedActions.length) mods += `Action: ${selectedActions.map(a => ACTIONS.find(x => x.id === a).label).join(', ')}. `;
    if (selectedShotType !== 'original') mods += `Camera Shot: ${SHOT_TYPES.find(s => s.id === selectedShotType).label}. `;

    if (activePack) {
      for (let i = 0; i < generationCount; i++) {
        const presetKey = activePack.presets[i % activePack.presets.length];
        promptsToRun.push(`Photo of person. Style: ${activePack.title}. Context: ${presetKey.replace(/_/g, ' ')}. ${mods} Photorealistic.`);
      }
    } else if (selectedPresetId) {
      const preset = PRESETS.find(p => p.id === selectedPresetId);
      for (let i = 0; i < generationCount; i++) {
        promptsToRun.push(`Photo of person. Context: ${preset ? preset.prompt : ''}. ${mods} Variation ${i+1}. Photorealistic.`);
      }
    } else {
      promptsToRun.push(`Photo of person. ${mods} Photorealistic.`);
    }

    setIsLoading(true);
    setError(null);
    
    const base64Data = selectedImage.split(',')[1];
    const mimeType = selectedImage.substring(selectedImage.indexOf(':') + 1, selectedImage.indexOf(';'));

    try {
      for (let i = 0; i < promptsToRun.length; i++) {
        try {
          const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptsToRun[i] }, { inlineData: { mimeType: mimeType, data: base64Data } }] }],
              generationConfig: { responseModalities: ["IMAGE"], temperature: 0.4 + (i * 0.02) }
            })
          });
          const data = await response.json();
          if (data.candidates?.[0]?.content?.parts?.[0]?.inlineData) {
            const b64 = data.candidates[0].content.parts[0].inlineData.data;
            setGeneratedResults(prev => [{
              id: Date.now() + i,
              url: `data:image/png;base64,${b64}`,
              prompt: promptsToRun[i],
              timestamp: new Date().toLocaleTimeString()
            }, ...prev]);
          }
        } catch (e) { console.error(e); }
      }
    } catch (err) { setError("Generation interrupted."); } 
    finally { setIsLoading(false); }
  };

  const downloadImage = (url, id) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = `CommandOS_${id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- THEME ---
  const theme = {
    bg: isDarkMode ? 'bg-[#050505]' : 'bg-gray-50',
    text: isDarkMode ? 'text-gray-200' : 'text-gray-900',
    textMuted: isDarkMode ? 'text-gray-500' : 'text-gray-400',
    border: isDarkMode ? 'border-white/10' : 'border-black/10',
    card: isDarkMode ? 'bg-[#0A0A0A]' : 'bg-white',
    hover: isDarkMode ? 'hover:bg-white/5' : 'hover:bg-black/5',
    accent: 'text-[#CCFF00]',
    activeBorder: 'border-[#CCFF00]',
    activeBg: 'bg-[#CCFF00]',
    activeText: 'text-black',
    activeItem: isDarkMode ? 'bg-[#CCFF00] text-black border-[#CCFF00]' : 'bg-black text-white border-black',
  };

  // --- RENDER: LOOK PACKS ---
  const renderLookPacks = () => (
    <div className="h-full overflow-y-auto pb-20 scrollbar-hide">
      <div className="text-center py-10">
        <h2 className={`text-4xl font-black ${theme.text} mb-2 tracking-tight`}>Curated Aesthetics</h2>
        <p className={`text-sm ${theme.textMuted}`}>Select a pack to instantly generate a collection.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto pb-10">
        {LOOK_PACKS.map(pack => (
          <div key={pack.id} className={`group relative rounded-3xl overflow-hidden border ${theme.border} ${theme.card} transition-all duration-300 hover:shadow-2xl hover:shadow-[#CCFF00]/10 hover:border-[#CCFF00]/50`}>
            {/* Header / Gradient */}
            <div className={`h-32 bg-gradient-to-br ${pack.gradient} p-6 relative`}>
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
              <div className="relative z-10 flex justify-between items-start">
                <div className={`p-3 rounded-2xl bg-black/40 text-white backdrop-blur-md border border-white/10`}>{pack.icon}</div>
                <button 
                  onClick={() => { 
                    setSelectedPack(pack); 
                    if(selectedImage) {
                       setActiveOverlay('confirm_pack'); 
                    } else {
                       setActiveOverlay('upload_pack');
                    }
                  }}
                  className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold hover:bg-[#CCFF00] transition-colors flex items-center gap-2"
                >
                  <Sparkles size={12} /> Create
                </button>
              </div>
            </div>
            
            {/* Examples Carousel */}
            <div className="flex gap-2 p-4 -mt-10 relative z-10 overflow-x-auto scrollbar-hide px-6">
               {pack.examples.map((url, i) => (
                 <div key={i} className="w-20 h-28 shrink-0 rounded-xl overflow-hidden border-2 border-white/20 shadow-lg bg-black/20">
                    <img src={url} className="w-full h-full object-cover" alt="Example" />
                 </div>
               ))}
            </div>

            {/* Info */}
            <div className="p-6 pt-2">
              <h3 className={`text-xl font-bold ${theme.text}`}>{pack.title}</h3>
              <p className={`text-sm ${theme.textMuted} mt-1 leading-relaxed`}>{pack.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                 {pack.presets.slice(0,3).map(p => (
                   <span key={p} className={`text-[10px] px-2 py-1 rounded-md border ${theme.border} ${theme.textMuted} bg-black/20`}>
                     {p.replace(/_/g, ' ')}
                   </span>
                 ))}
                 <span className={`text-[10px] px-2 py-1 rounded-md border ${theme.border} ${theme.textMuted}`}>+20 more</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pack Upload Overlay */}
      {activeOverlay === 'upload_pack' && selectedPack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
           <div className={`max-w-md w-full ${theme.card} border ${theme.border} rounded-3xl p-8 relative animate-in zoom-in-95 duration-200`}>
              <button onClick={() => setActiveOverlay(null)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X /></button>
              <div className="text-center mb-8">
                 <h2 className={`text-2xl font-bold ${theme.text}`}>Generate {selectedPack.title}</h2>
                 <p className={`text-sm ${theme.textMuted}`}>Upload a photo to create this collection.</p>
              </div>
              <div 
                onClick={() => packInputRef.current?.click()}
                className={`aspect-video rounded-2xl border-2 border-dashed ${theme.border} bg-black/20 hover:border-[#CCFF00] hover:bg-[#CCFF00]/5 transition-all cursor-pointer flex flex-col items-center justify-center group`}
              >
                 <Upload className={`mb-3 ${theme.textMuted} group-hover:text-[#CCFF00]`} />
                 <span className={`text-sm font-bold ${theme.text}`}>Click to Upload</span>
              </div>
              <input type="file" ref={packInputRef} onChange={(e) => handleFileChange(e, true)} className="hidden" />
           </div>
        </div>
      )}

      {/* Pack Confirmation Overlay */}
      {activeOverlay === 'confirm_pack' && selectedPack && selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
           <div className={`max-w-md w-full ${theme.card} border ${theme.border} rounded-3xl p-8 relative animate-in zoom-in-95 duration-200`}>
              <button onClick={() => setActiveOverlay(null)} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X /></button>
              <div className="text-center mb-6">
                 <h2 className={`text-2xl font-bold ${theme.text} mb-2`}>Ready to Create?</h2>
                 <p className={`text-sm ${theme.textMuted}`}>Generating <b>{selectedPack.title}</b> pack using your studio image.</p>
              </div>
              
              <div className="mb-6">
                 <div className={`flex justify-between text-xs font-bold ${theme.textMuted} mb-2`}>
                    <span>BATCH SIZE</span>
                    <span className={theme.accent}>{generationCount}</span>
                 </div>
                 <input 
                    type="range" min="1" max="20" 
                    value={generationCount}
                    onChange={(e) => setGenerationCount(parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#CCFF00]"
                 />
              </div>

              <button 
                 onClick={() => { handleGenerate(true); setActiveOverlay(null); }}
                 className={`w-full py-3 rounded-xl font-bold text-black bg-[#CCFF00] hover:bg-[#b3e600] transition-all`}
              >
                 Generate Pack
              </button>
           </div>
        </div>
      )}
    </div>
  );

  // --- RENDER: STUDIO ---
  const renderStudio = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full pb-20 overflow-y-auto lg:overflow-hidden">
      
      {/* 1. UPLOAD */}
      <div className={`lg:col-span-3 flex flex-col gap-4 lg:h-full lg:overflow-y-auto scrollbar-hide`}>
         <div className={`p-4 rounded-2xl border ${theme.border} ${theme.card} flex flex-col shrink-0`}>
            <div className="flex items-center gap-2 mb-4">
               <div className={`w-6 h-6 rounded-full ${theme.activeBg} text-black flex items-center justify-center text-xs font-bold`}>1</div>
               <span className={`text-sm font-bold ${theme.text} uppercase tracking-wide`}>Upload</span>
            </div>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`h-48 rounded-xl border-2 border-dashed ${theme.border} bg-black/20 hover:border-[#CCFF00] hover:bg-[#CCFF00]/5 transition-all cursor-pointer relative overflow-hidden group w-full`}
            >
               {selectedImage ? (
                 <img src={selectedImage} className="w-full h-full object-cover" />
               ) : (
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 group-hover:text-[#CCFF00]">
                    <Upload size={24} className="mb-2" />
                    <span className="text-xs font-bold uppercase">Choose Image</span>
                 </div>
               )}
               <input type="file" ref={fileInputRef} onChange={(e) => handleFileChange(e)} className="hidden" accept="image/*" />
            </div>

            {/* Batch Slider */}
            <div className="mt-4 pt-4 border-t border-white/10">
               <div className="flex justify-between text-xs font-bold text-gray-500 mb-2">
                  <span>VARIATIONS</span>
                  <span className={theme.accent}>{generationCount}</span>
               </div>
               <input 
                  type="range" min="1" max="20" 
                  value={generationCount}
                  onChange={(e) => setGenerationCount(parseInt(e.target.value))}
                  className="w-full h-1 bg-gray-800 rounded-full appearance-none cursor-pointer accent-[#CCFF00]"
               />
            </div>
         </div>
      </div>

      {/* 2. STYLE & TUNE */}
      <div className={`lg:col-span-6 flex flex-col gap-4 lg:h-full`}>
         <div className={`flex-1 rounded-2xl border ${theme.border} ${theme.card} flex flex-col overflow-hidden min-h-[500px]`}>
            {/* Header */}
            <div className={`p-4 border-b ${theme.border} flex justify-between items-center bg-black/20 shrink-0`}>
               <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full ${theme.activeBg} text-black flex items-center justify-center text-xs font-bold`}>2</div>
                  <span className={`text-sm font-bold ${theme.text} uppercase tracking-wide`}>Select Style</span>
               </div>
               {/* Categories Tabs */}
               <div className="flex-1 min-w-0 ml-4">
                 <div className="flex gap-2 overflow-x-auto scrollbar-hide w-full justify-end">
                    <button onClick={() => setActiveCategory('All')} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all ${activeCategory === 'All' ? theme.activeItem : `border-transparent text-gray-500 hover:text-white`}`}>ALL</button>
                    {categories.map(cat => (
                       <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all whitespace-nowrap ${activeCategory === cat ? theme.activeItem : `border-transparent text-gray-500 hover:text-white`}`}>{cat.split(':')[1] || cat}</button>
                    ))}
                 </div>
               </div>
            </div>

            {/* Presets Grid */}
            <div className="flex-1 overflow-y-auto p-4 scrollbar-thin scrollbar-thumb-gray-800">
               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {PRESETS.filter(p => activeCategory === 'All' || p.category === activeCategory).map(preset => (
                     <button
                        key={preset.id}
                        onClick={() => { setSelectedPresetId(preset.id); setSelectedPack(null); }}
                        className={`text-left p-2 rounded-lg border transition-all h-16 flex flex-col justify-between group ${selectedPresetId === preset.id ? `bg-[#CCFF00]/10 border-[#CCFF00]` : `bg-black/20 ${theme.border} hover:bg-white/5`}`}
                     >
                        <div className="flex justify-between w-full items-center">
                           <span className={`text-[8px] uppercase font-bold px-1 py-0.2 rounded ${selectedPresetId === preset.id ? 'bg-[#CCFF00] text-black' : 'bg-white/10 text-gray-400'}`}>
                              {preset.type || 'Solo'}
                           </span>
                           {selectedPresetId === preset.id && <Check size={10} className="text-[#CCFF00]" />}
                        </div>
                        <span className={`text-[11px] font-bold leading-tight truncate w-full ${selectedPresetId === preset.id ? 'text-[#CCFF00]' : 'text-gray-300 group-hover:text-white'}`}>
                           {preset.label}
                        </span>
                     </button>
                  ))}
               </div>
            </div>

            {/* Tuning (Optional) */}
            <div className={`p-4 border-t ${theme.border} bg-black/20 shrink-0`}>
               <div className="flex items-center gap-2 mb-3">
                  <div className={`w-6 h-6 rounded-full bg-gray-800 text-gray-400 flex items-center justify-center text-xs font-bold`}>3</div>
                  <span className={`text-xs font-bold text-gray-500 uppercase tracking-wide`}>Fine Tune (Optional)</span>
               </div>
               <div className="flex flex-wrap gap-2">
                  <select 
                     value={selectedShotType} onChange={(e) => setSelectedShotType(e.target.value)}
                     className={`bg-black border ${theme.border} text-xs rounded-lg px-3 py-1.5 text-gray-300 outline-none focus:border-[#CCFF00]`}
                  >
                     {SHOT_TYPES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                  {EMOTIONS.slice(1,6).map(e => (
                     <button key={e.id} onClick={() => toggleSelection(selectedEmotions, e.id, setSelectedEmotions)} className={`px-3 py-1.5 rounded-lg text-xs border transition-all ${selectedEmotions.includes(e.id) ? theme.activeItem : `border-transparent bg-white/5 text-gray-500 hover:text-white`}`}>{e.label}</button>
                  ))}
               </div>
            </div>
         </div>
      </div>

      {/* 3. GENERATE ACTION */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-md px-6">
         {currentView === 'studio' && (
            <button
               onClick={() => handleGenerate(false)}
               disabled={!selectedImage || isLoading}
               className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl transition-all ${
                  !selectedImage || isLoading
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  : 'bg-[#CCFF00] text-black hover:scale-105 hover:shadow-[#CCFF00]/40'
               }`}
            >
               {isLoading ? 'Processing...' : 'Generate Fusion'}
            </button>
         )}
      </div>

      {/* 3. PREVIEW / OUTPUT */}
      <div className={`lg:col-span-3 ${theme.card} rounded-2xl border ${theme.border} flex flex-col relative overflow-hidden lg:h-full min-h-[300px]`}>
         <div className={`p-4 border-b ${theme.border} flex justify-between items-center`}>
            <span className={`text-xs font-bold ${theme.textMuted} uppercase`}>Latest Output</span>
            <button onClick={() => setCurrentView('vault')} className={`text-xs ${theme.accent} hover:underline`}>Open Vault</button>
         </div>
         <div className="flex-1 p-4 flex items-center justify-center">
            {generatedResults.length > 0 ? (
               <img src={generatedResults[0].url} className="w-full h-auto rounded-lg shadow-lg border border-white/10" />
            ) : (
               <div className="text-center text-gray-600">
                  <Box size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-xs font-mono">WAITING FOR SIGNAL</p>
               </div>
            )}
         </div>
      </div>

    </div>
  );

  const renderVault = () => (
    <div className="h-full flex flex-col pb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className={`text-2xl font-black ${theme.text}`}>Content Vault</h2>
        <button onClick={() => setGeneratedResults([])} className="text-xs text-red-400 hover:text-red-300 flex gap-2 items-center"><Trash2 size={14}/> Clear</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
         {generatedResults.map((res) => (
            <div key={res.id} className={`group relative aspect-[3/4] ${theme.card} rounded-xl border ${theme.border} overflow-hidden hover:border-[#CCFF00] transition-all`}>
               <img src={res.url} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                  <button onClick={() => downloadImage(res.url, res.id)} className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold hover:bg-[#CCFF00]">Download</button>
               </div>
            </div>
         ))}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans selection:bg-[#CCFF00] selection:text-black`}>
      {/* Nav */}
      <nav className={`h-16 border-b ${theme.border} flex items-center justify-between px-6 sticky top-0 z-40 backdrop-blur-xl bg-black/50`}>
         <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center shadow-lg">
               <span className="text-[10px] font-black text-black">C+</span>
            </div>
            <span className="font-bold tracking-tight">Command + OS</span>
         </div>
         <div className={`flex bg-white/5 p-1 rounded-full border ${theme.border}`}>
            {['studio', 'packs', 'vault'].map(view => (
               <button 
                  key={view} 
                  onClick={() => setCurrentView(view)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition-all ${currentView === view ? theme.activeItem : 'text-gray-500 hover:text-white'}`}
               >
                  {view}
               </button>
            ))}
         </div>
         <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-white/10 text-gray-500 hover:text-white">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
         </button>
      </nav>

      <main className="max-w-[1800px] mx-auto p-6 h-[calc(100vh-64px)] overflow-hidden">
         {currentView === 'studio' && renderStudio()}
         {currentView === 'packs' && renderLookPacks()}
         {currentView === 'vault' && renderVault()}
      </main>
    </div>
  );
};

export default App;