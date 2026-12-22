// Sample business: replace every value here before going live.
export const PHONE = '923000000000'
export const waUrl = (text = 'Assalam o alaikum Saffron Table, I would like to order:') => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
export const POPULAR = ['Chicken karahi (half)', 'Seekh kabab (4)', 'Sweet lassi']
export const CATEGORIES = ['All', 'Deals', 'Desi', 'BBQ', 'Drinks']
export const MENU = [
  ['Deals', 'Family karahi deal', 'Full chicken karahi, 8 naan, 1.5 L drink', 2650],
  ['Deals', 'BBQ deal for two', '2 tikka, 4 seekh kabab, 2 lassi', 1650],
  ['Desi', 'Chicken karahi (half)', 'Tomato, green chilli, ginger', 1150],
  ['Desi', 'Mutton karahi (half)', 'Slow cooked in desi ghee', 2200],
  ['Desi', 'Daal makhani', 'Black lentils with butter', 450],
  ['Desi', 'Chicken biryani', 'Single plate with raita', 420],
  ['BBQ', 'Chicken tikka', 'Leg or breast piece', 380],
  ['BBQ', 'Seekh kabab (4)', 'Beef, charcoal grilled', 640],
  ['BBQ', 'Malai boti (8)', 'Creamy, mild chicken', 690],
  ['Drinks', 'Sweet lassi', 'Large glass', 220],
  ['Drinks', 'Mint margarita', 'Fresh mint and lemon', 250],
  ['Drinks', 'Kashmiri chai', 'Pink tea with nuts', 200],
].map(([category, name, note, price, photo]) => ({ category, name, note, price, photo }))
