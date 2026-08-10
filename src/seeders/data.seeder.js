import db from "../models/index.js";

const { Category, Product, Banner, Partner, Content } = db;

// ─── Source data (from db.json) ──────────────────────────────────────────────

const CATEGORIES_DATA = [
  { slug: "sparklers", name: "Sparklers", nameTa: "கம்பி மத்தாப்பு", image: "/uploads/categories/sparklers.svg", displayOrder: 0 },
  { slug: "chakkars", name: "Chakkars", nameTa: "சக்கரம்", image: "/uploads/categories/chakkars.svg", displayOrder: 1 },
  { slug: "flower-pots", name: "Flower Pots", nameTa: "பூச்சட்டி", image: "/uploads/categories/flower-pots.svg", displayOrder: 2 },
  { slug: "twinkling-stars", name: "Twinkling Stars", nameTa: "சாட்டை", image: "/uploads/categories/twinkling-stars.svg", displayOrder: 3 },
  { slug: "atom-bomb", name: "Atom Bomb", nameTa: "அணுகுண்டு", image: "/uploads/categories/atom-bomb.svg", displayOrder: 4 },
  { slug: "rocket", name: "Rocket", nameTa: "ராக்கெட்", image: "/uploads/categories/rocket.svg", displayOrder: 5 },
  { slug: "single-sound", name: "Single Sound", nameTa: "ஒற்றை வெடிகள்", image: "/uploads/categories/single-sound.svg", displayOrder: 6 },
  { slug: "bijili-crackers", name: "Bijili Crackers", nameTa: "பிஜிலி", image: "/uploads/categories/bijili-crackers.svg", displayOrder: 7 },
  { slug: "musical-novelties", name: "Musical Novelties", nameTa: "ம்யூசிக்கல் நாவல்டீஸ்", image: "/uploads/categories/musical-novelties.svg", displayOrder: 8 },
  { slug: "fancy-candle", name: "Fancy Candle", nameTa: "பென்சில் கேன்டில்", image: "/uploads/categories/fancy-candle.svg", displayOrder: 9 },
  { slug: "repeating-sky-shots", name: "Repeating Sky Shots", nameTa: "ரிப்பீட்டிங் ஸ்கை சாட்", image: "/uploads/categories/repeating-sky-shots.svg", displayOrder: 10 },
  { slug: "chotta-sky-jumpers", name: "Chotta Sky Jumpers", nameTa: "சொட்டா ஸ்கை ஜம்பர்ஸ்", image: "/uploads/categories/chotta-sky-jumpers.svg", displayOrder: 11 },
  { slug: "2-1-2-sky-shot", name: "2 1/2\" Sky Shot", nameTa: "2 1/2\" ஸ்கை சாட்", image: "/uploads/categories/2-1-2-sky-shot.svg", displayOrder: 12 },
  { slug: "3-sky-shot", name: "3\" Sky Shot", nameTa: "3\" ஸ்கை சாட்", image: "/uploads/categories/3-sky-shot.svg", displayOrder: 13 },
  { slug: "4-sky-shot", name: "4\" Sky Shot", nameTa: "4\" ஸ்கை சாட்", image: "/uploads/categories/4-sky-shot.svg", displayOrder: 14 },
  { slug: "5-sky-shot", name: "5\" Sky Shot", nameTa: "5\" ஸ்கை சாட்", image: "/uploads/categories/5-sky-shot.svg", displayOrder: 15 },
  { slug: "5-sky-shot-2-pcs", name: "5\" Sky Shot (2 Pcs)", nameTa: "5\" ஸ்கை சாட் (2 பீஸ்)", image: "/uploads/categories/5-sky-shot-2-pcs.svg", displayOrder: 16 },
  { slug: "new-display-sky-shot", name: "New Display Sky Shot", nameTa: "நியூ டிஸ்ப்ளே ஸ்கை சாட்", image: "/uploads/categories/new-display-sky-shot.svg", displayOrder: 17 },
  { slug: "latest-fancy-fountains", name: "Latest Fancy Fountains", nameTa: "லேட்டஸ்ட் பென்சிஸ் பவுன்டெயின்ஸ்", image: "/uploads/categories/latest-fancy-fountains.svg", displayOrder: 18 },
  { slug: "colour-paper-out", name: "Colour Paper Out", nameTa: "கலர் பேப்பர் அவுட்", image: "/uploads/categories/colour-paper-out.svg", displayOrder: 19 },
  { slug: "fancy-wheels", name: "Fancy Wheels", nameTa: "பென்சி சக்கரங்கள்", image: "/uploads/categories/fancy-wheels.svg", displayOrder: 20 },
  { slug: "peacock-fountains", name: "Peacock Fountains", nameTa: "பீக்காக் பவுன்டெயின்ஸ்", image: "/uploads/categories/peacock-fountains.svg", displayOrder: 21 },
  { slug: "novelties", name: "Novelties", nameTa: "நாவல்டீஸ்", image: "/uploads/categories/novelties.svg", displayOrder: 22 },
];

const PRODUCTS_DATA = [
  { sno: 1, categorySlug: "sparklers", name: "7cm Electric Sparklers", nameTa: "7cm செ.மீ சாதா கம்பி", price: 40, per: "1 BOX", discountPrice: 8, image: "/uploads/categories/sparklers.svg" },
  { sno: 2, categorySlug: "sparklers", name: "7cm Colour Sparklers", nameTa: "7cm செ.மீ கலர் கம்பி", price: 50, per: "1 BOX", discountPrice: 10, image: "/uploads/categories/sparklers.svg" },
  { sno: 3, categorySlug: "sparklers", name: "7cm Green Sparklers", nameTa: "7cm செ.மீ பச்சை கம்பி", price: 55, per: "1 BOX", discountPrice: 11, image: "/uploads/categories/sparklers.svg" },
  { sno: 4, categorySlug: "sparklers", name: "7cm Red Sparklers", nameTa: "7cm செ.மீ சிவப்பு கம்பி", price: 60, per: "1 BOX", discountPrice: 12, image: "/uploads/categories/sparklers.svg" },
  { sno: 5, categorySlug: "sparklers", name: "10cm Electric Sparklers", nameTa: "10cm செ.மீ சாதா கம்பி", price: 75, per: "1 BOX", discountPrice: 15, image: "/uploads/categories/sparklers.svg" },
  { sno: 6, categorySlug: "sparklers", name: "10cm Colour Sparklers", nameTa: "10cm செ.மீ கலர் கம்பி", price: 80, per: "1 BOX", discountPrice: 16, image: "/uploads/categories/sparklers.svg" },
  { sno: 7, categorySlug: "sparklers", name: "12cm Electric Sparklers", nameTa: "12cm செ.மீ சாதா கம்பி", price: 110, per: "1 BOX", discountPrice: 22, image: "/uploads/categories/sparklers.svg" },
  { sno: 8, categorySlug: "sparklers", name: "12cm Colour Sparklers", nameTa: "12cm செ.மீ கலர் கம்பி", price: 120, per: "1 BOX", discountPrice: 24, image: "/uploads/categories/sparklers.svg" },
  { sno: 9, categorySlug: "sparklers", name: "12cm Green Sparklers", nameTa: "12cm செ.மீ பச்சை கம்பி", price: 130, per: "1 BOX", discountPrice: 26, image: "/uploads/categories/sparklers.svg" },
  { sno: 10, categorySlug: "sparklers", name: "12cm Red Sparklers", nameTa: "12cm செ.மீ சிவப்பு கம்பி", price: 140, per: "1 BOX", discountPrice: 28, image: "/uploads/categories/sparklers.svg" },
  { sno: 11, categorySlug: "sparklers", name: "15cm Electric Sparklers", nameTa: "15cm செ.மீ சாதா கம்பி", price: 190, per: "1 BOX", discountPrice: 38, image: "/uploads/categories/sparklers.svg" },
  { sno: 12, categorySlug: "sparklers", name: "15cm Colour Sparklers", nameTa: "15cm செ.மீ கலர் கம்பி", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/sparklers.svg" },
  { sno: 13, categorySlug: "sparklers", name: "15cm Green Sparklers", nameTa: "15cm செ.மீ பச்சை கம்பி", price: 215, per: "1 BOX", discountPrice: 43, image: "/uploads/categories/sparklers.svg" },
  { sno: 14, categorySlug: "sparklers", name: "15cm Red Sparklers", nameTa: "15cm செ.மீ சிவப்பு கம்பி", price: 225, per: "1 BOX", discountPrice: 45, image: "/uploads/categories/sparklers.svg" },
  { sno: 15, categorySlug: "sparklers", name: "30cm Electric Sparklers", nameTa: "30cm செ.மீ சாதா கம்பி", price: 190, per: "1 BOX", discountPrice: 38, image: "/uploads/categories/sparklers.svg" },
  { sno: 16, categorySlug: "sparklers", name: "30cm Colour Sparklers", nameTa: "30cm செ.மீ கலர் கம்பி", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/sparklers.svg" },
  { sno: 17, categorySlug: "sparklers", name: "50cm Electric Sparklers", nameTa: "50cm செ.மீ சாதா கம்பி", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/sparklers.svg" },
  { sno: 18, categorySlug: "sparklers", name: "50cm Colour Sparklers", nameTa: "50cm செ.மீ கலர் கம்பி", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/sparklers.svg" },
  { sno: 19, categorySlug: "chakkars", name: "Chakkar Big (25 Pcs)", nameTa: "சக்கரம் பெரியது (25 பீஸ்)", price: 425, per: "1 BOX", discountPrice: 85, image: "/uploads/categories/chakkars.svg" },
  { sno: 20, categorySlug: "chakkars", name: "Chakkar Big (10 pcs)", nameTa: "சக்கரம் பெரியது (10 பீஸ்)", price: 160, per: "1 BOX", discountPrice: 32, image: "/uploads/categories/chakkars.svg" },
  { sno: 21, categorySlug: "chakkars", name: "Chakkar Ashoka", nameTa: "சக்கரம் அசோகா", price: 250, per: "1 BOX", discountPrice: 50, image: "/uploads/categories/chakkars.svg" },
  { sno: 22, categorySlug: "chakkars", name: "Chakkar Special", nameTa: "சக்கரம் ஸ்பெஷல்", price: 325, per: "1 BOX", discountPrice: 65, image: "/uploads/categories/chakkars.svg" },
  { sno: 23, categorySlug: "chakkars", name: "Chakkar Deluxe", nameTa: "சக்கரம் டீலக்ஸ்", price: 500, per: "1 BOX", discountPrice: 100, image: "/uploads/categories/chakkars.svg" },
  { sno: 24, categorySlug: "chakkars", name: "Spinner Special", nameTa: "ஸ்பின்னர் ஸ்பெஷல்", price: 450, per: "1 BOX", discountPrice: 90, image: "/uploads/categories/chakkars.svg" },
  { sno: 25, categorySlug: "chakkars", name: "Spinner Deluxe", nameTa: "ஸ்பின்னர் டீலக்ஸ்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/chakkars.svg" },
  { sno: 26, categorySlug: "flower-pots", name: "Flower Pots Small", nameTa: "பூச்சட்டி சிறியது", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/flower-pots.svg" },
  { sno: 27, categorySlug: "flower-pots", name: "Flower Pots Big", nameTa: "பூச்சட்டி பெரியது", price: 300, per: "1 BOX", discountPrice: 60, image: "/uploads/categories/flower-pots.svg" },
  { sno: 28, categorySlug: "flower-pots", name: "Flower Pots Special", nameTa: "பூச்சட்டி ஸ்பெஷல்", price: 325, per: "1 BOX", discountPrice: 65, image: "/uploads/categories/flower-pots.svg" },
  { sno: 29, categorySlug: "flower-pots", name: "Flower Pots Ashoka", nameTa: "பூச்சட்டி அசோகா", price: 475, per: "1 BOX", discountPrice: 95, image: "/uploads/categories/flower-pots.svg" },
  { sno: 30, categorySlug: "flower-pots", name: "Flower Pots Deluxe (5 Pcs)", nameTa: "பூச்சட்டி டீலக்ஸ் (5 பீஸ்)", price: 650, per: "1 BOX", discountPrice: 130, image: "/uploads/categories/flower-pots.svg" },
  { sno: 31, categorySlug: "flower-pots", name: "Flower Pots Deluxe (10 Pcs)", nameTa: "பூச்சட்டி டீலக்ஸ் (10 பீஸ்)", price: 1200, per: "1 BOX", discountPrice: 240, image: "/uploads/categories/flower-pots.svg" },
  { sno: 32, categorySlug: "flower-pots", name: "Colour Koti", nameTa: "கலர் கோட்டி", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/flower-pots.svg" },
  { sno: 33, categorySlug: "flower-pots", name: "Big Boss (5 Pcs)", nameTa: "பிக் பாஸ்", price: 800, per: "1 BOX", discountPrice: 160, image: "/uploads/categories/flower-pots.svg" },
  { sno: 34, categorySlug: "twinkling-stars", name: "1 1/2\" Twinkling Stars", nameTa: "1 1/2\" சாட்டை", price: 100, per: "1 BOX", discountPrice: 20, image: "/uploads/categories/twinkling-stars.svg" },
  { sno: 35, categorySlug: "twinkling-stars", name: "4\" Twinkling Stars", nameTa: "4\" சாட்டை", price: 275, per: "1 BOX", discountPrice: 55, image: "/uploads/categories/twinkling-stars.svg" },
  { sno: 36, categorySlug: "atom-bomb", name: "Bullet Bomb (10 Pcs)", nameTa: "புல்லட் பாம்", price: 150, per: "1 BOX", discountPrice: 30, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 37, categorySlug: "atom-bomb", name: "Hydro Bomb (10 Pcs)", nameTa: "ஹைட்ரோ பாம்", price: 275, per: "1 BOX", discountPrice: 55, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 38, categorySlug: "atom-bomb", name: "King of King (10 Pcs)", nameTa: "கிங் ஆப் கிங்", price: 350, per: "1 BOX", discountPrice: 70, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 39, categorySlug: "atom-bomb", name: "Classic Bomb (10 Pcs)", nameTa: "கிளாசிக் பாம்", price: 425, per: "1 BOX", discountPrice: 85, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 40, categorySlug: "atom-bomb", name: "Agni Bomb (10 Pcs)", nameTa: "அக்னி பாம்", price: 825, per: "1 BOX", discountPrice: 165, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 41, categorySlug: "atom-bomb", name: "Digital Bomb (10 Pcs)", nameTa: "டிஜிட்டல் பாம்", price: 950, per: "1 BOX", discountPrice: 190, image: "/uploads/categories/atom-bomb.svg" },
  { sno: 42, categorySlug: "rocket", name: "Baby Rocket (10 Pcs)", nameTa: "பேபி ராக்கெட்", price: 150, per: "1 BOX", discountPrice: 30, image: "/uploads/categories/rocket.svg" },
  { sno: 43, categorySlug: "rocket", name: "Rocket Bomb (10 Pcs)", nameTa: "ராக்கெட் பாம்", price: 250, per: "1 BOX", discountPrice: 50, image: "/uploads/categories/rocket.svg" },
  { sno: 44, categorySlug: "rocket", name: "Lunic Rocket (10 Pcs)", nameTa: "லூனிக் ராக்கெட்", price: 450, per: "1 BOX", discountPrice: 90, image: "/uploads/categories/rocket.svg" },
  { sno: 45, categorySlug: "rocket", name: "Double Sound Rocket (10 Pcs)", nameTa: "டபுள் சவுண்ட் ராக்கெட்", price: 500, per: "1 BOX", discountPrice: 100, image: "/uploads/categories/rocket.svg" },
  { sno: 46, categorySlug: "single-sound", name: "2 3/4\" Kuruvi", nameTa: "2 3/4\" லட்சுமி", price: 40, per: "1 Pkt", discountPrice: 8, image: "/uploads/categories/single-sound.svg" },
  { sno: 47, categorySlug: "single-sound", name: "3 1/2\" Lakshmi", nameTa: "3 1/2\" லட்சுமி", price: 70, per: "1 Pkt", discountPrice: 14, image: "/uploads/categories/single-sound.svg" },
  { sno: 48, categorySlug: "single-sound", name: "4\" Lakshmi", nameTa: "4\" லட்சுமி", price: 90, per: "1 Pkt", discountPrice: 18, image: "/uploads/categories/single-sound.svg" },
  { sno: 49, categorySlug: "single-sound", name: "4\" Deluxe Lakshmi", nameTa: "4\" டீலக்ஸ் லட்சுமி", price: 120, per: "1 Pkt", discountPrice: 24, image: "/uploads/categories/single-sound.svg" },
  { sno: 50, categorySlug: "single-sound", name: "4\" Super Deluxe Lakshmi", nameTa: "4\" சூப்பர் டீலக்ஸ் லட்சுமி", price: 140, per: "1 Pkt", discountPrice: 28, image: "/uploads/categories/single-sound.svg" },
  { sno: 51, categorySlug: "single-sound", name: "5\" Lakshmi", nameTa: "5\" லட்சுமி", price: 175, per: "1 Pkt", discountPrice: 35, image: "/uploads/categories/single-sound.svg" },
  { sno: 52, categorySlug: "single-sound", name: "Two Sound", nameTa: "டபுள் சவுண்ட்", price: 150, per: "1 Pkt", discountPrice: 30, image: "/uploads/categories/single-sound.svg" },
  { sno: 53, categorySlug: "bijili-crackers", name: "Red Bijili (100 Pcs)", nameTa: "சிவப்பு பிஜிலி", price: 190, per: "1 Pkt", discountPrice: 38, image: "/uploads/categories/bijili-crackers.svg" },
  { sno: 54, categorySlug: "bijili-crackers", name: "Stripped Bijili (100 Pcs)", nameTa: "வரி பிஜிலி", price: 200, per: "1 Pkt", discountPrice: 40, image: "/uploads/categories/bijili-crackers.svg" },
  { sno: 55, categorySlug: "bijili-crackers", name: "Basket Bomb (100 Pcs)", nameTa: "ஓலை வெடி", price: 400, per: "1 Pkt", discountPrice: 80, image: "/uploads/categories/bijili-crackers.svg" },
  { sno: 56, categorySlug: "musical-novelties", name: "Mini Siren (5 Pcs)", nameTa: "மினி சைரன்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 57, categorySlug: "musical-novelties", name: "Siren (3 Pcs)", nameTa: "சைரன்", price: 800, per: "1 BOX", discountPrice: 160, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 58, categorySlug: "musical-novelties", name: "Tin Tin / Salza Dancer (10 Pcs)", nameTa: "டின் டின்", price: 1250, per: "1 BOX", discountPrice: 250, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 59, categorySlug: "musical-novelties", name: "Wizz Wheel (5 Pcs)", nameTa: "விஷ் வீல்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 60, categorySlug: "musical-novelties", name: "Musical Rocket (10 Pcs)", nameTa: "ம்யூசிக்கல் ராக்கெட்", price: 825, per: "1 BOX", discountPrice: 165, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 61, categorySlug: "musical-novelties", name: "Whistling Rocket (10 Pcs)", nameTa: "விசில் ராக்கெட்", price: 875, per: "1 BOX", discountPrice: 175, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 62, categorySlug: "musical-novelties", name: "Arabian Night (Musical 12 Shot)", nameTa: "அரேபியன் லைட்", price: 2150, per: "1 BOX", discountPrice: 430, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 63, categorySlug: "musical-novelties", name: "Rock n Roll (Musical 25 Shot)", nameTa: "ராக் என் ரோல்", price: 3750, per: "1 BOX", discountPrice: 750, image: "/uploads/categories/musical-novelties.svg" },
  { sno: 64, categorySlug: "fancy-candle", name: "10cm Pencil (10 Pcs)", nameTa: "10 செ.மீ பென்சில்", price: 250, per: "1 BOX", discountPrice: 50, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 65, categorySlug: "fancy-candle", name: "12cm Pencil (10 Pcs)", nameTa: "12 செ.மீ பென்சில்", price: 300, per: "1 BOX", discountPrice: 60, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 66, categorySlug: "fancy-candle", name: "Ultra Pencil (3 Pcs)", nameTa: "அல்ட்ரா பென்சில்", price: 400, per: "1 BOX", discountPrice: 80, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 67, categorySlug: "fancy-candle", name: "Selfi Stick (5 Pcs)", nameTa: "செல்ஃபி ஸ்டிக்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 68, categorySlug: "fancy-candle", name: "Pop Corn (2 Pcs)", nameTa: "பாப் கார்ன்", price: 800, per: "1 BOX", discountPrice: 160, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 69, categorySlug: "fancy-candle", name: "Baby Corn (2 Pcs)", nameTa: "பேபி கார்ன்", price: 800, per: "1 BOX", discountPrice: 160, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 70, categorySlug: "fancy-candle", name: "Music Candle (2 Pcs)", nameTa: "ம்யூசிக் கேன்டில்", price: 800, per: "1 BOX", discountPrice: 160, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 71, categorySlug: "fancy-candle", name: "Colour Smoke", nameTa: "கலர் ஸ்மோக்", price: 725, per: "1 BOX", discountPrice: 145, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 72, categorySlug: "fancy-candle", name: "Top Gun (5 Pcs)", nameTa: "டாப் கன்", price: 900, per: "1 BOX", discountPrice: 180, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 73, categorySlug: "fancy-candle", name: "Pistol 5G (2 Pcs)", nameTa: "பிஸ்டல் 5G", price: 850, per: "1 BOX", discountPrice: 170, image: "/uploads/categories/fancy-candle.svg" },
  { sno: 74, categorySlug: "repeating-sky-shots", name: "7 Shot Colour (5 Pcs)", nameTa: "7 சாட் கலர்", price: 450, per: "1 BOX", discountPrice: 90, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 75, categorySlug: "repeating-sky-shots", name: "Penta Magic (5 Pcs, 5 colour)", nameTa: "பென்டா மேஜிக்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 76, categorySlug: "repeating-sky-shots", name: "12 Shot Colour", nameTa: "12 சாட் கலர்", price: 690, per: "1 BOX", discountPrice: 138, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 77, categorySlug: "repeating-sky-shots", name: "12 Shot Crackling", nameTa: "12 சாட் கிராக்கிலிங்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 78, categorySlug: "repeating-sky-shots", name: "30 Shot Colour", nameTa: "30 சாட் கலர்", price: 1700, per: "1 BOX", discountPrice: 340, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 79, categorySlug: "repeating-sky-shots", name: "30 Shot Multi Colour", nameTa: "30 சாட் மல்டி கலர்", price: 1975, per: "1 BOX", discountPrice: 395, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 80, categorySlug: "repeating-sky-shots", name: "60 Shot Colour", nameTa: "60 சாட் கலர்", price: 3400, per: "1 BOX", discountPrice: 680, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 81, categorySlug: "repeating-sky-shots", name: "60 Shot Multi Colour", nameTa: "60 சாட் மல்டி கலர்", price: 3750, per: "1 BOX", discountPrice: 750, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 82, categorySlug: "repeating-sky-shots", name: "120 Shot Colour", nameTa: "120 சாட் கலர்", price: 8000, per: "1 BOX", discountPrice: 1600, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 83, categorySlug: "repeating-sky-shots", name: "120 Shot Multi Colour", nameTa: "120 சாட் மல்டி கலர்", price: 9000, per: "1 BOX", discountPrice: 1800, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 84, categorySlug: "repeating-sky-shots", name: "240 Shot Multi Colour", nameTa: "240 சாட் மல்டி கலர்", price: 14000, per: "1 BOX", discountPrice: 2800, image: "/uploads/categories/repeating-sky-shots.svg" },
  { sno: 85, categorySlug: "chotta-sky-jumpers", name: "Crazy Girls", nameTa: "கிரேசி கேர்ல்ஸ்", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/chotta-sky-jumpers.svg" },
  { sno: 86, categorySlug: "chotta-sky-jumpers", name: "Evas Era", nameTa: "ஈவ்ஸ் எரா", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/chotta-sky-jumpers.svg" },
  { sno: 87, categorySlug: "chotta-sky-jumpers", name: "Sky Miracle", nameTa: "ஸ்கை மிராக்கில்", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/chotta-sky-jumpers.svg" },
  { sno: 88, categorySlug: "chotta-sky-jumpers", name: "Green Valley", nameTa: "கிரீன் வேலி", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/chotta-sky-jumpers.svg" },
  { sno: 89, categorySlug: "chotta-sky-jumpers", name: "Snow Devil", nameTa: "ஸ்னோ டெவில்", price: 200, per: "1 BOX", discountPrice: 40, image: "/uploads/categories/chotta-sky-jumpers.svg" },
  { sno: 90, categorySlug: "2-1-2-sky-shot", name: "2 1/2\" Fancy (3 Pcs)", nameTa: "2 1/2\" பேன்ஸி", price: 1250, per: "1 BOX", discountPrice: 250, image: "/uploads/categories/2-1-2-sky-shot.svg" },
  { sno: 91, categorySlug: "2-1-2-sky-shot", name: "Chakra Gold", nameTa: "சக்ரா கோல்டு", price: 550, per: "1 BOX", discountPrice: 110, image: "/uploads/categories/2-1-2-sky-shot.svg" },
  { sno: 92, categorySlug: "2-1-2-sky-shot", name: "Mix India", nameTa: "மிக்ஸ் இந்தியா", price: 550, per: "1 BOX", discountPrice: 110, image: "/uploads/categories/2-1-2-sky-shot.svg" },
  { sno: 93, categorySlug: "2-1-2-sky-shot", name: "Fire Fox", nameTa: "பயர் ஃபாக்ஸ்", price: 550, per: "1 BOX", discountPrice: 110, image: "/uploads/categories/2-1-2-sky-shot.svg" },
  { sno: 94, categorySlug: "2-1-2-sky-shot", name: "Silver Galaxy", nameTa: "சில்வர் கேலக்ஸி", price: 550, per: "1 BOX", discountPrice: 110, image: "/uploads/categories/2-1-2-sky-shot.svg" },
  { sno: 95, categorySlug: "3-sky-shot", name: "Twitter", nameTa: "ட்விட்டர்", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/3-sky-shot.svg" },
  { sno: 96, categorySlug: "3-sky-shot", name: "Bollywood", nameTa: "பாலிவுட்", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/3-sky-shot.svg" },
  { sno: 97, categorySlug: "3-sky-shot", name: "Pyro Magic", nameTa: "பைரோ மேஜிக்", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/3-sky-shot.svg" },
  { sno: 98, categorySlug: "3-sky-shot", name: "Red Tails", nameTa: "ரெட் டெயில்ஸ்", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/3-sky-shot.svg" },
  { sno: 99, categorySlug: "3-sky-shot", name: "Maxta", nameTa: "மாஸ்தா", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/3-sky-shot.svg" },
  { sno: 100, categorySlug: "4-sky-shot", name: "Nokia Blue", nameTa: "நோக்கியா ப்ளூ", price: 1300, per: "1 BOX", discountPrice: 260, image: "/uploads/categories/4-sky-shot.svg" },
  { sno: 101, categorySlug: "4-sky-shot", name: "Warriors", nameTa: "வாரியர்", price: 1300, per: "1 BOX", discountPrice: 260, image: "/uploads/categories/4-sky-shot.svg" },
  { sno: 102, categorySlug: "4-sky-shot", name: "Pink Pearls", nameTa: "பிங்க் பியர்ல்ஸ்", price: 1300, per: "1 BOX", discountPrice: 260, image: "/uploads/categories/4-sky-shot.svg" },
  { sno: 103, categorySlug: "4-sky-shot", name: "Mercury", nameTa: "மெர்குரி", price: 1300, per: "1 BOX", discountPrice: 260, image: "/uploads/categories/4-sky-shot.svg" },
  { sno: 104, categorySlug: "4-sky-shot", name: "Green Shower", nameTa: "கிரீன் சவர்", price: 1300, per: "1 BOX", discountPrice: 260, image: "/uploads/categories/4-sky-shot.svg" },
  { sno: 105, categorySlug: "5-sky-shot", name: "Milky Way", nameTa: "மில்கி வே", price: 1750, per: "1 BOX", discountPrice: 350, image: "/uploads/categories/5-sky-shot.svg" },
  { sno: 106, categorySlug: "5-sky-shot", name: "Moon Light Magic", nameTa: "மூன் லைட் மேஜிக்", price: 1750, per: "1 BOX", discountPrice: 350, image: "/uploads/categories/5-sky-shot.svg" },
  { sno: 107, categorySlug: "5-sky-shot", name: "Palm Tree", nameTa: "பாம் ட்ரீ", price: 1750, per: "1 BOX", discountPrice: 350, image: "/uploads/categories/5-sky-shot.svg" },
  { sno: 108, categorySlug: "5-sky-shot", name: "Golden Rain Ball", nameTa: "கோல்டன் ரெயின் பால்", price: 1750, per: "1 BOX", discountPrice: 350, image: "/uploads/categories/5-sky-shot.svg" },
  { sno: 109, categorySlug: "5-sky-shot", name: "Shine in Style", nameTa: "சைன் இன் ஸ்டைல்", price: 1750, per: "1 BOX", discountPrice: 350, image: "/uploads/categories/5-sky-shot.svg" },
  { sno: 110, categorySlug: "5-sky-shot-2-pcs", name: "Drums (2 Pcs)", nameTa: "பிக் மீ அப்", price: 3250, per: "1 BOX", discountPrice: 650, image: "/uploads/categories/5-sky-shot-2-pcs.svg" },
  { sno: 111, categorySlug: "5-sky-shot-2-pcs", name: "Tabla (2 Pcs)", nameTa: "சூ ஓம்", price: 3250, per: "1 BOX", discountPrice: 650, image: "/uploads/categories/5-sky-shot-2-pcs.svg" },
  { sno: 112, categorySlug: "5-sky-shot-2-pcs", name: "Piano (2 Pcs)", nameTa: "ஐஸ் கூல்", price: 3250, per: "1 BOX", discountPrice: 650, image: "/uploads/categories/5-sky-shot-2-pcs.svg" },
  { sno: 113, categorySlug: "new-display-sky-shot", name: "7 Step Sky Shot", nameTa: "7 ஸ்டெப் ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 114, categorySlug: "new-display-sky-shot", name: "12 Step Sky Shot", nameTa: "12 ஸ்டெப் ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 115, categorySlug: "new-display-sky-shot", name: "Double Ball Sky Shot", nameTa: "டபுள் பால் ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 116, categorySlug: "new-display-sky-shot", name: "Nayagra Sky Shot", nameTa: "நயக்ரா ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 117, categorySlug: "new-display-sky-shot", name: "Wow Pink Sky Shot", nameTa: "வாவ் பிங்க் ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 118, categorySlug: "new-display-sky-shot", name: "Wow Purple Sky Shot", nameTa: "வாவ் பர்பில் ஸ்கை சாட்", price: 1995, per: "1 BOX", discountPrice: 399, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 119, categorySlug: "new-display-sky-shot", name: "(10 X 10)", nameTa: "(10 X 10)", price: 17000, per: "1 BOX", discountPrice: 3400, image: "/uploads/categories/new-display-sky-shot.svg" },
  { sno: 120, categorySlug: "latest-fancy-fountains", name: "Showers (5 Pcs)", nameTa: "ஷவர்ஸ்", price: 450, per: "1 BOX", discountPrice: 90, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 121, categorySlug: "latest-fancy-fountains", name: "Asarafi Big (5 Pcs)", nameTa: "அசராபி பிக்", price: 250, per: "1 BOX", discountPrice: 50, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 122, categorySlug: "latest-fancy-fountains", name: "Golden Rain (5 Pcs)", nameTa: "கோல்டன் ரெயின்", price: 400, per: "1 BOX", discountPrice: 80, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 123, categorySlug: "latest-fancy-fountains", name: "Mini Tri Colour (3 Pcs)", nameTa: "மினி ட்ரை கலர்", price: 650, per: "1 BOX", discountPrice: 130, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 124, categorySlug: "latest-fancy-fountains", name: "Tri Colour (5 Pcs)", nameTa: "ட்ரை கலர்", price: 1200, per: "1 BOX", discountPrice: 240, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 125, categorySlug: "latest-fancy-fountains", name: "Water Queen (1 Pcs)", nameTa: "வாட்டர் குயின்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 126, categorySlug: "latest-fancy-fountains", name: "Cocktail Tin (3 Pcs)", nameTa: "காக்டெய்ல் டின்", price: 1400, per: "1 BOX", discountPrice: 280, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 127, categorySlug: "latest-fancy-fountains", name: "Jolly Rancher (5 Pcs)", nameTa: "ஜாலி ரேஞ்சர்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 128, categorySlug: "latest-fancy-fountains", name: "6000, Tweet (1 Pcs)", nameTa: "6000, ட்விட்", price: 600, per: "1 BOX", discountPrice: 120, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 129, categorySlug: "latest-fancy-fountains", name: "LAVA (3 Pcs)", nameTa: "லாவா", price: 900, per: "1 BOX", discountPrice: 180, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 130, categorySlug: "latest-fancy-fountains", name: "King Star (3 Pcs)", nameTa: "கிங் ஸ்டார்", price: 1250, per: "1 BOX", discountPrice: 250, image: "/uploads/categories/latest-fancy-fountains.svg" },
  { sno: 131, categorySlug: "colour-paper-out", name: "Black Money (5 Pcs)", nameTa: "ப்ளாக் மணி", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/colour-paper-out.svg" },
  { sno: 132, categorySlug: "colour-paper-out", name: "Money in the Bank (3 Pcs)", nameTa: "மணி இன் தி பேங்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/colour-paper-out.svg" },
  { sno: 133, categorySlug: "colour-paper-out", name: "Magic Show (2 Pcs)", nameTa: "பணத்தாள்", price: 1150, per: "1 BOX", discountPrice: 230, image: "/uploads/categories/colour-paper-out.svg" },
  { sno: 134, categorySlug: "fancy-wheels", name: "Dancing Wheel (5 Pcs)", nameTa: "டான்சிங் வீல்", price: 250, per: "1 BOX", discountPrice: 50, image: "/uploads/categories/fancy-wheels.svg" },
  { sno: 135, categorySlug: "fancy-wheels", name: "Flora Wheel (5 Pcs)", nameTa: "ப்ளோரா வீல்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/fancy-wheels.svg" },
  { sno: 136, categorySlug: "fancy-wheels", name: "4 X 4 (5 Pcs)", nameTa: "4 X 4", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/fancy-wheels.svg" },
  { sno: 137, categorySlug: "fancy-wheels", name: "Bambara (10 Pcs)", nameTa: "பம்பரா", price: 550, per: "1 BOX", discountPrice: 110, image: "/uploads/categories/fancy-wheels.svg" },
  { sno: 138, categorySlug: "fancy-wheels", name: "Motu Patlu (2 Pcs)", nameTa: "மோட்டு பட்லு", price: 900, per: "1 BOX", discountPrice: 180, image: "/uploads/categories/fancy-wheels.svg" },
  { sno: 139, categorySlug: "peacock-fountains", name: "Peacock Feather (5 Pcs)", nameTa: "பீக்காக் பெதர்", price: 400, per: "1 BOX", discountPrice: 80, image: "/uploads/categories/peacock-fountains.svg" },
  { sno: 140, categorySlug: "peacock-fountains", name: "Peacock 3 Feather (1 Pcs)", nameTa: "பீக்காக் 3 பெதர்", price: 700, per: "1 BOX", discountPrice: 140, image: "/uploads/categories/peacock-fountains.svg" },
  { sno: 141, categorySlug: "peacock-fountains", name: "Peacock 5 Feather (1 Pcs)", nameTa: "பீக்காக் 5 பெதர்", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/peacock-fountains.svg" },
  { sno: 142, categorySlug: "peacock-fountains", name: "Bada Peacock (1 Pcs)", nameTa: "படா பீக்காக்", price: 1900, per: "1 BOX", discountPrice: 380, image: "/uploads/categories/peacock-fountains.svg" },
  { sno: 143, categorySlug: "peacock-fountains", name: "Emu Egg (2 Pcs)", nameTa: "ஈமு முட்டை", price: 750, per: "1 BOX", discountPrice: 150, image: "/uploads/categories/peacock-fountains.svg" },
  { sno: 144, categorySlug: "novelties", name: "Electric Stone", nameTa: "எலக்ட்ரிக் ஸ்டோன்", price: 75, per: "1 BOX", discountPrice: 15, image: "/uploads/categories/novelties.svg" },
  { sno: 145, categorySlug: "novelties", name: "Kit Kat (10 Pcs)", nameTa: "கிட் கேட்", price: 150, per: "1 BOX", discountPrice: 30, image: "/uploads/categories/novelties.svg" },
  { sno: 146, categorySlug: "novelties", name: "Snake Egg Big", nameTa: "பாம்பு பெரியது", price: 150, per: "1 BOX", discountPrice: 30, image: "/uploads/categories/novelties.svg" },
  { sno: 147, categorySlug: "novelties", name: "Photo Flash (5 Pcs)", nameTa: "போட்டோ ப்ளாஷ்", price: 400, per: "1 BOX", discountPrice: 80, image: "/uploads/categories/novelties.svg" },
  { sno: 148, categorySlug: "novelties", name: "Butterfly (10 Pcs)", nameTa: "பட்டர்ஃப்ளை", price: 425, per: "1 BOX", discountPrice: 85, image: "/uploads/categories/novelties.svg" },
  { sno: 149, categorySlug: "novelties", name: "Drone (5 Pcs)", nameTa: "ட்ரோன்", price: 450, per: "1 BOX", discountPrice: 90, image: "/uploads/categories/novelties.svg" },
  { sno: 150, categorySlug: "novelties", name: "Helicopter (10 Pcs)", nameTa: "ஹெலிகாப்டர்", price: 400, per: "1 BOX", discountPrice: 100, image: "/uploads/categories/novelties.svg" },
  { sno: 151, categorySlug: "novelties", name: "90' Watts (3 Pcs)", nameTa: "90' வாட்ஸ்", price: 600, per: "1 BOX", discountPrice: 120, image: "/uploads/categories/novelties.svg" },
  { sno: 152, categorySlug: "novelties", name: "Lolipop (5 Pcs)", nameTa: "லாலிபாப்", price: 1000, per: "1 BOX", discountPrice: 200, image: "/uploads/categories/novelties.svg" },
];

const HOME_CONTENT = {
  whyChooseUs: [
    { id: "w1", icon: "check-circle", title: "Wide Variety" },
    { id: "w2", icon: "truck", title: "Bulk Orders" },
    { id: "w3", icon: "sparkles", title: "Quality Products" },
    { id: "w4", icon: "rupee", title: "Affordable Price" },
    { id: "w5", icon: "package", title: "Custom Packing" },
  ],
  specifications: [
    { id: "s1", icon: "award", title: "Colorful crackers", desc: "Our crackers are not just a treat for the taste buds, they're a feast for the eyes too! Available in a variety of dazzling colors, each cracker is packaged in a stylish and catchy design." },
    { id: "s2", icon: "sparkles", title: "Innovative crackers", desc: "At your request, we can create crackers that stand out from the competition, offering something truly unique. Whether you're looking for different shapes or vibrant color options." },
    { id: "s3", icon: "star", title: "Supreme quality", desc: "We take pride in offering only the highest quality crackers, ensuring that every purchase is a delightful experience for our customers." },
    { id: "s4", icon: "wand", title: "Inspiring crackers", desc: "Our crackers attract a diverse customer base and set a benchmark for others. Known for safety, affordability, and premium quality." },
    { id: "s5", icon: "rocket", title: "Fancy item", desc: "We promote a range of fancy crackers that deliver extraordinary experiences and dazzling visuals for customers." },
    { id: "s6", icon: "tag", title: "Affordable price", desc: "We regularly update our price list to ensure the best value without compromising on quality." },
  ],
  wayWeWork: [
    { id: "step1", title: "Curating Quality Products", desc: "We carefully select a diverse range of high-quality, safe, and eco-friendly crackers from trusted manufacturers." },
    { id: "step2", title: "Ensuring Safety & Compliance", desc: "Before any product reaches our shelves, we verify that it complies with all safety regulations and standards." },
    { id: "step3", title: "Getting Your Crackers", desc: "Visit our store to explore our wide selection of crackers. Our team is ready to assist you in finding the perfect options for your celebration." },
    { id: "step4", title: "Order Confirmation & Payment", desc: "After placing your order, please contact us directly to confirm it. We will then share the payment details with you, offering multiple payment options for your convenience." },
    { id: "step5", title: "Delivery & Charges", desc: "We offer flexible delivery options with reliable partners. Delivery charges will be applied based on your location and order size." },
  ],
  wayWeWorkImage: "/uploads/misc/way-we-work.webp",
  contact: {
    phone: "+91 6380356788",
    whatsapp: "916380356788",
    email: "crackerssivajothi@gmail.com",
    address: "Paraipatti, Sattur Road, Sivakasi",
  },
};

const BANNERS_DATA = [
  { title: "Happy Diwali", subtitle: "Biggest Sale", desc: "Limited Time Offer", image: "/uploads/banners/banner-1.webp", displayOrder: 0 },
  { title: "Festival Offers", subtitle: "Up to 50% OFF", desc: "Shop Now", image: "/uploads/banners/banner-2.webp", displayOrder: 1 },
  { title: "Cracker Combos", subtitle: "Best Prices", desc: "Grab Deals", image: "/uploads/banners/banner-3.webp", displayOrder: 2 },
  { title: "Cracker Combos", subtitle: "Best Prices", desc: "Grab Deals", image: "/uploads/banners/banner-4.webp", displayOrder: 3 },
];

const PARTNERS_DATA = [
  { alt: "Nayagi Brand", image: "/uploads/partners/partner-1.webp", displayOrder: 0 },
  { alt: "AK Brand", image: "/uploads/partners/partner-2.webp", displayOrder: 1 },
];

// ─── Seeder ───────────────────────────────────────────────────────────────────

const seedData = async () => {
  try {
    // ── Categories ────────────────────────────────────────────────────────────
    const existingCatCount = await Category.countDocuments();
    if (existingCatCount > 0) {
      console.log(`✅ Categories already seeded (${existingCatCount} records)`);
    } else {
      await Category.bulkCreate(CATEGORIES_DATA);
      console.log(`✅ Seeded ${CATEGORIES_DATA.length} categories`);
    }

    // Build slug→id map for products
    const allCategories = await Category.find({}, "slug _id").exec();
    const slugToId = {};
    for (const c of allCategories) {
      slugToId[c.slug] = c._id;
    }

    // ── Products ──────────────────────────────────────────────────────────────
    const existingProdCount = await Product.countDocuments();
    if (existingProdCount > 0) {
      console.log(`✅ Products already seeded (${existingProdCount} records)`);
    } else {
      const productsToInsert = PRODUCTS_DATA.map((p) => {
        const { categorySlug, ...rest } = p;
        return {
          ...rest,
          categoryId: slugToId[categorySlug],
          slug: `${categorySlug}-${p.sno}`,
          status: true,
        };
      }).filter((p) => p.categoryId);

      await Product.bulkCreate(productsToInsert);
      console.log(`✅ Seeded ${productsToInsert.length} products`);
    }

    // ── Banners ───────────────────────────────────────────────────────────────
    const existingBannerCount = await Banner.countDocuments();
    if (existingBannerCount > 0) {
      console.log(`✅ Banners already seeded (${existingBannerCount} records)`);
    } else {
      await Banner.bulkCreate(BANNERS_DATA);
      console.log(`✅ Seeded ${BANNERS_DATA.length} banners`);
    }

    // Partners
    const existingPartnerCount = await Partner.countDocuments();
    if (existingPartnerCount > 0) {
      console.log(`✅ Partners already seeded (${existingPartnerCount} records)`);
    } else {
      await Partner.bulkCreate(PARTNERS_DATA);
      console.log(`✅ Seeded ${PARTNERS_DATA.length} trusted partners`);
    }

    // Home Content
    const existingContent = await Content.findOne({ page: "home" }).exec();
    if (existingContent) {
      console.log("✅ Home content already seeded");
    } else {
      await Content.create({ page: "home", data: HOME_CONTENT });
      console.log("✅ Seeded home page content");
    }
  } catch (error) {
    console.error("❌ Data Seeder Error:", error.message);
    throw error;
  }
};

export default seedData;
