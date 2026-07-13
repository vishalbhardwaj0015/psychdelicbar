import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const menuCategories = ['Cocktails', 'Mocktails', 'Soft Drinks', 'Food'];

const menuItems = {
  Cocktails: [
    { name: 'HimPsych Sunset', price: '350', ml: '240ml', description: 'Vodka, passion fruit, lime, edible glitter', tag: 'Signature' },
    { name: 'Mountain Mist', price: '320', ml: '220ml', description: 'Gin, elderflower, cucumber, tonic', tag: null },
    { name: 'Neon Negroni', price: '400', ml: '200ml', description: 'Campari, sweet vermouth, gin, orange peel', tag: 'Classic' },
    { name: 'Psychedelic Sour', price: '380', ml: '220ml', description: 'Whiskey, lemon, egg white, butterfly pea', tag: 'Popular' },
    { name: 'Himalayan Mule', price: '350', ml: '280ml', description: 'Vodka, ginger beer, lime, mint', tag: null },
    { name: 'Blue Lagoon Royale', price: '420', ml: '240ml', description: 'Blue curacao, vodka, champagne, lemon', tag: null },
    { name: 'Dark & Stormy', price: '330', ml: '260ml', description: 'Dark rum, ginger beer, lime', tag: null },
    { name: 'Espresso Martini', price: '400', ml: '180ml', description: 'Vodka, Kahlua, fresh espresso', tag: 'Popular' },
    { name: 'Tropical Rave', price: '380', ml: '240ml', description: 'Rum, pineapple, coconut, lime', tag: null },
    { name: 'Smoky Old Fashioned', price: '450', ml: '180ml', description: 'Bourbon, bitters, smoked sugar cube', tag: 'Premium' },
    { name: 'Picante', price: '420', ml: '220ml', description: 'Tequila, fresh chili, lime, agave, smoky salt', tag: 'Signature' },
    { name: 'Himalayan Negroni', price: '400', ml: '200ml', description: 'Gin, Campari, sweet vermouth, orange twist', tag: null },
    { name: 'Neon Gin Fizz', price: '350', ml: '260ml', description: 'London dry gin, elderflower, cucumber, tonic', tag: null },
    { name: 'Baileys Velvet', price: '400', ml: '180ml', description: 'Baileys, espresso, chocolate syrup, cream', tag: 'Creamy' },
    { name: 'Whiskey Sour', price: '380', ml: '200ml', description: 'Bourbon, lemon juice, sugar, Angostura', tag: null },
    { name: 'Classic Margarita', price: '390', ml: '220ml', description: 'Tequila, triple sec, lime, salt rim', tag: 'Classic' },
    { name: 'Mojito', price: '350', ml: '280ml', description: 'White rum, mint, lime, soda, sugar', tag: null },
    { name: 'Long Island Iced Tea', price: '420', ml: '300ml', description: 'Vodka, gin, rum, tequila, triple sec, cola', tag: 'Strong' },
    { name: 'Cosmopolitan', price: '400', ml: '180ml', description: 'Vodka, cranberry, triple sec, lime', tag: null },
    { name: 'Piña Colada', price: '380', ml: '260ml', description: 'White rum, coconut cream, pineapple, ice', tag: null },
    { name: 'Tom Collins', price: '350', ml: '280ml', description: 'Gin, lemon juice, sugar, soda water', tag: null },
    { name: 'Aperol Spritz', price: '420', ml: '240ml', description: 'Aperol, prosecco, soda, orange slice', tag: 'Popular' },
    { name: 'Moscow Mule', price: '360', ml: '280ml', description: 'Vodka, ginger beer, lime, copper mug', tag: null },
    { name: 'Manhattan', price: '430', ml: '180ml', description: 'Rye whiskey, sweet vermouth, Angostura, cherry', tag: 'Classic' },
    { name: 'Tequila Sunrise', price: '380', ml: '260ml', description: 'Tequila, orange juice, grenadine, ice', tag: null },
    { name: 'Vodka Martini', price: '400', ml: '160ml', description: 'Vodka, dry vermouth, olive or lemon twist', tag: null },
    { name: 'Gin & Tonic Premium', price: '380', ml: '280ml', description: 'Hendricks gin, premium tonic, cucumber, lime', tag: null },
    { name: 'Rum Punch', price: '360', ml: '260ml', description: 'Dark rum, orange, pineapple, grenadine, nutmeg', tag: null },
    { name: 'French 75', price: '420', ml: '200ml', description: 'Gin, champagne, lemon juice, sugar', tag: null },
    { name: 'Paloma', price: '370', ml: '260ml', description: 'Tequila, grapefruit soda, lime, salt', tag: null },
    { name: 'Sazerac', price: '450', ml: '180ml', description: 'Rye whiskey, absinthe, Peychaud bitters, sugar', tag: 'Premium' },
    { name: 'Sidecar', price: '400', ml: '180ml', description: 'Cognac, triple sec, lemon juice, sugar rim', tag: null },
    { name: 'Mai Tai', price: '420', ml: '240ml', description: 'Dark rum, lime, orgeat, triple sec', tag: null },
    { name: 'Penicillin', price: '430', ml: '200ml', description: 'Scotch, lemon, honey-ginger syrup, peated float', tag: 'Premium' },
    { name: ' Aviation', price: '390', ml: '180ml', description: 'Gin, maraschino, lemon, crème de violette', tag: null },
    { name: 'Paper Plane', price: '410', ml: '180ml', description: 'Bourbon, Aperol, Amaro Nonino, lemon', tag: null },
    { name: 'Naked & Famous', price: '420', ml: '180ml', description: 'Mezcal, yellow Chartreuse, Aperol, lime', tag: null },
    { name: 'Boulevardier', price: '440', ml: '200ml', description: 'Bourbon, Campari, sweet vermouth, orange peel', tag: null },
    { name: 'Corpse Reviver #2', price: '400', ml: '180ml', description: 'Gin, Lillet, triple sec, lemon, absinrinse', tag: null },
    { name: 'Vesper Martini', price: '450', ml: '160ml', description: 'Gin, vodka, Lillet Blanc, lemon twist', tag: 'Premium' },
    { name: 'Clover Club', price: '380', ml: '200ml', description: 'Gin, raspberry, lemon, egg white, grenadine', tag: null },
    { name: 'Hemingway Daiquiri', price: '400', ml: '180ml', description: 'Rum, maraschino, grapefruit, lime', tag: null },
    { name: 'Last Word', price: '420', ml: '180ml', description: 'Gin, green Chartreuse, maraschino, lime', tag: null },
    { name: 'Bee\'s Knees', price: '370', ml: '200ml', description: 'Gin, honey syrup, lemon juice', tag: null },
    { name: 'Spicy Margarita', price: '400', ml: '220ml', description: 'Tequila, jalapeño, lime, triple sec, chili salt', tag: 'Spicy' },
    { name: 'Watermelon Martini', price: '390', ml: '200ml', description: 'Vodka, fresh watermelon, lime, basil', tag: null },
    { name: 'Passion Fruit Caipirinha', price: '380', ml: '220ml', description: 'Cachaça, passion fruit, lime, sugar', tag: null },
    { name: 'Rosemary Gin Sour', price: '400', ml: '200ml', description: 'Gin, rosemary syrup, lemon, egg white', tag: null },
    { name: 'Smoked Pineapple', price: '430', ml: '220ml', description: 'Mezcal, smoked pineapple, lime, agave', tag: null },
  ],
  Mocktails: [
    { name: 'Berry Bliss', price: '200', ml: '300ml', description: 'Mixed berries, mint, soda, lime', tag: 'Signature' },
    { name: 'Virgin Mojito', price: '180', ml: '300ml', description: 'Mint, lime, sugar, soda water', tag: null },
    { name: 'Tropical Sunset', price: '220', ml: '320ml', description: 'Mango, pineapple, orange, grenadine', tag: 'Popular' },
    { name: 'Cucumber Cooler', price: '190', ml: '300ml', description: 'Cucumber, lime, mint, tonic', tag: null },
    { name: 'Passion Punch', price: '210', ml: '320ml', description: 'Passion fruit, orange, ginger ale', tag: null },
    { name: 'Rose Lemonade', price: '170', ml: '300ml', description: 'Rose syrup, lemon, soda, ice', tag: null },
    { name: 'Watermelon Wave', price: '200', ml: '320ml', description: 'Fresh watermelon, lime, basil', tag: null },
    { name: 'Apple Spritz', price: '190', ml: '300ml', description: 'Green apple, lime, soda, mint', tag: null },
    { name: 'Mango Lassi Fizz', price: '200', ml: '320ml', description: 'Mango, yogurt, cardamom, soda', tag: null },
    { name: 'Virgin Pina Colada', price: '220', ml: '300ml', description: 'Coconut cream, pineapple, ice, cherry', tag: null },
    { name: 'Blue Curacao Sunrise', price: '210', ml: '300ml', description: 'Blue curacao syrup, orange, grenadine, soda', tag: null },
    { name: 'Himachali Apple Fizz', price: '230', ml: '320ml', description: 'Fresh Kullu apple juice, soda, cinnamon, lime', tag: 'Signature' },
    { name: 'Virgin Mojito Lime', price: '180', ml: '300ml', description: 'Lime, mint, sugar, soda, crushed ice', tag: null },
    { name: 'Pomegranate Crush', price: '200', ml: '300ml', description: 'Pomegranate, lemon, mint, soda', tag: null },
    { name: 'Peach Iced Tea', price: '190', ml: '320ml', description: 'Peach syrup, black tea, lemon, ice', tag: null },
    { name: ' Strawberry Cooler', price: '200', ml: '300ml', description: 'Strawberry, lime, mint, soda, sugar', tag: null },
    { name: 'Orange Fizz', price: '170', ml: '300ml', description: 'Fresh orange, lime, soda, ice', tag: null },
    { name: 'Kiwi Mojito', price: '210', ml: '300ml', description: 'Kiwi, mint, lime, soda, sugar', tag: null },
    { name: 'Ginger Ale Twist', price: '180', ml: '300ml', description: 'Ginger ale, lime, mint, Angostura bitters', tag: null },
    { name: 'Coconut Lime Refresher', price: '200', ml: '320ml', description: 'Coconut water, lime, mint, ice', tag: null },
    { name: 'Honey Lemon Sparkler', price: '170', ml: '300ml', description: 'Honey, lemon, soda, ginger, ice', tag: null },
    { name: 'Blueberry Smash', price: '220', ml: '300ml', description: 'Blueberry, lime, mint, soda, sugar', tag: null },
    { name: 'Virgin Sangria', price: '230', ml: '320ml', description: 'Grape juice, apple, orange, cinnamon, soda', tag: null },
    { name: 'Watermelon Mint Cooler', price: '200', ml: '320ml', description: 'Watermelon, mint, lime, soda, ice', tag: null },
    { name: 'Lychee Rose Spritz', price: '220', ml: '300ml', description: 'Lychee, rose syrup, soda, lime', tag: null },
    { name: 'Passion Fruit Limeade', price: '210', ml: '300ml', description: 'Passion fruit, lime, sugar, soda', tag: null },
    { name: 'Coconut Pineapple Cooler', price: '220', ml: '320ml', description: 'Coconut milk, pineapple, lime, ice', tag: null },
    { name: 'Grape Crush', price: '190', ml: '300ml', description: 'Grape juice, lime, mint, soda', tag: null },
    { name: 'Mango Chili Cooler', price: '210', ml: '320ml', description: 'Mango, green chili, lime, soda, salt', tag: 'Spicy' },
    { name: 'Vanilla Cream Soda', price: '180', ml: '300ml', description: 'Vanilla syrup, soda, cream, ice', tag: null },
    { name: 'Rosemary Grape Spritz', price: '220', ml: '300ml', description: 'Grape juice, rosemary, soda, lime', tag: null },
    { name: 'Pineapple Ginger Fizz', price: '200', ml: '320ml', description: 'Pineapple, ginger ale, lime, mint', tag: null },
    { name: 'Cranberry Sunrise', price: '200', ml: '300ml', description: 'Cranberry, orange, grenadine, soda', tag: null },
    { name: 'Honeydew Melon Cooler', price: '210', ml: '320ml', description: 'Honeydew melon, lime, mint, soda', tag: null },
    { name: 'Guava Mint Fizz', price: '190', ml: '300ml', description: 'Guava, mint, lime, soda, sugar', tag: null },
    { name: 'Virgin Margarita', price: '200', ml: '280ml', description: 'Lime, orange, triple sec syrup, salt rim', tag: null },
    { name: 'Lemon Basil Smash', price: '190', ml: '300ml', description: 'Lemon, basil, sugar, soda', tag: null },
    { name: 'Apple Cinnamon Sparkler', price: '210', ml: '300ml', description: 'Apple juice, cinnamon, soda, lime', tag: null },
    { name: 'Raspberry Limeade', price: '200', ml: '300ml', description: 'Raspberry, lime, sugar, soda, ice', tag: null },
    { name: 'Tropical Mango Lassi', price: '220', ml: '320ml', description: 'Mango, yogurt, cardamom, saffron', tag: null },
    { name: 'Virgin Mojito Tropical', price: '200', ml: '300ml', description: 'Mango, mint, lime, soda, sugar', tag: null },
    { name: 'Pomegranate Mint Cooler', price: '210', ml: '300ml', description: 'Pomegranate, mint, lime, soda', tag: null },
    { name: 'Passion Fruit Lassi', price: '220', ml: '320ml', description: 'Passion fruit, yogurt, honey, ice', tag: null },
    { name: 'Kiwi Strawberry Fizz', price: '200', ml: '300ml', description: 'Kiwi, strawberry, lime, soda', tag: null },
    { name: 'Orange Ginger Ale', price: '180', ml: '300ml', description: 'Orange, ginger ale, lime, ice', tag: null },
    { name: 'Coconut Mango Cooler', price: '220', ml: '320ml', description: 'Coconut water, mango, lime, ice', tag: null },
    { name: 'Blueberry Lemonade', price: '200', ml: '300ml', description: 'Blueberry, lemon, sugar, soda', tag: null },
    { name: 'Watermelon Agua Fresca', price: '190', ml: '320ml', description: 'Watermelon, lime, mint, water, sugar', tag: null },
    { name: 'Virgin Piña Colada', price: '220', ml: '300ml', description: 'Coconut cream, pineapple, ice, cherry', tag: null },
    { name: 'Apple Mint Cooler', price: '190', ml: '300ml', description: 'Apple juice, mint, lime, soda', tag: null },
  ],
  'Soft Drinks': [
    { name: 'Classic Coke', price: '80', ml: '330ml', description: 'Bottle', tag: null },
    { name: 'Diet Coke', price: '80', ml: '330ml', description: 'Can', tag: null },
    { name: 'Sprite', price: '80', ml: '330ml', description: 'Bottle', tag: null },
    { name: 'Fanta', price: '80', ml: '330ml', description: 'Bottle', tag: null },
    { name: 'Thums Up', price: '80', ml: '330ml', description: 'Bottle', tag: null },
    { name: 'Red Bull', price: '150', ml: '250ml', description: 'Energy drink', tag: 'Energy' },
    { name: 'Fresh Lime Soda', price: '100', ml: '300ml', description: 'Sweet or salted', tag: null },
    { name: 'Iced Tea', price: '120', ml: '300ml', description: 'Peach or lemon', tag: null },
    { name: 'Sting', price: '80', ml: '250ml', description: 'Red berry or power', tag: null },
    { name: 'Packaged Water', price: '40', ml: '1L', description: 'Bisleri', tag: null },
  ],
  Food: [
    { name: 'Loaded Nachos', price: '280', ml: null, description: 'Cheese, jalapeños, salsa, sour cream', tag: 'Popular', extra: true },
    { name: 'Chicken Wings', price: '320', ml: null, description: 'Buffalo or BBQ, 8 pieces', tag: 'Popular', extra: true },
    { name: 'Veg Spring Rolls', price: '220', ml: null, description: 'Crispy rolls with sweet chili sauce', tag: null, extra: true },
    { name: 'Fish & Chips', price: '400', ml: null, description: 'Beer-battered fish, fries, tartar sauce', tag: null, extra: true },
    { name: 'Paneer Tikka', price: '280', ml: null, description: 'Grilled paneer with mint chutney', tag: null, extra: true },
    { name: 'Margherita Pizza', price: '350', ml: null, description: 'Wood-fired, fresh mozzarella, basil', tag: null, extra: true },
    { name: 'Caesar Salad', price: '250', ml: null, description: 'Romaine, croutons, parmesan, dressing', tag: null, extra: true },
    { name: 'Garlic Bread', price: '180', ml: null, description: 'With cheese dip', tag: null, extra: true },
    { name: 'Tandoori Platter', price: '500', ml: null, description: 'Chicken tikka, seekh kebab, reshmi', tag: 'Premium', extra: true },
    { name: 'Dessert Platter', price: '380', ml: null, description: 'Brownie, cheesecake, ice cream trio', tag: 'Premium', extra: true },
  ],
};

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('Cocktails');

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-32 pb-24">
        <section className="relative overflow-hidden mb-16">
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
          </div>
          <div className="container mx-auto px-6 relative z-10 text-center py-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">Taste the Night</div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">Our <span className="text-gradient">Menu</span></h1>
            <p className="text-secondary text-lg max-w-2xl mx-auto">From handcrafted cocktails to gourmet bar bites — every item is made to elevate your experience.</p>
          </div>
        </section>

        <div className="container mx-auto px-6 mb-10">
          <div className="glass-card rounded-2xl px-6 py-4 flex items-center gap-4 max-w-2xl mx-auto">
            <span className="text-yellow-400 text-xl">★</span>
            <p className="text-muted text-sm"><span className="font-semibold text-foreground">Note:</span> Food items carry extra charges and are not included in event entry prices.</p>
          </div>
        </div>

        <div className="container mx-auto px-6 mb-12">
          <div className="flex flex-wrap justify-center gap-3">
            {menuCategories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === cat ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/30' : 'glass-card text-muted hover:text-foreground'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="container mx-auto px-6">
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="px-8 py-5 border-b border-border flex items-center justify-between">
              <h2 className="text-xl font-bold">{activeCategory}</h2>
              <span className="text-dim text-sm">{menuItems[activeCategory].length} items</span>
            </div>
            <div className="divide-y divide-border">
              {menuItems[activeCategory].map((item, i) => (
                <div key={i} className="px-8 py-5 flex items-center justify-between hover:bg-card-hover transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="font-semibold">{item.name}</h3>
                      {item.tag && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.tag === 'Signature' ? 'bg-purple-600/20 text-purple-400' : item.tag === 'Popular' ? 'bg-blue-600/20 text-blue-400' : item.tag === 'Premium' ? 'bg-yellow-600/20 text-yellow-400' : item.tag === 'Energy' ? 'bg-red-600/20 text-red-400' : item.tag === 'Spicy' ? 'bg-orange-600/20 text-orange-400' : item.tag === 'Creamy' ? 'bg-pink-600/20 text-pink-400' : item.tag === 'Classic' ? 'bg-cyan-600/20 text-cyan-400' : item.tag === 'Strong' ? 'bg-red-700/20 text-red-300' : 'bg-card text-muted'}`}>
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-dim text-sm">{item.description}</p>
                    {item.extra && <p className="text-yellow-500/70 text-xs mt-1">Extra charges apply</p>}
                  </div>
                  <div className="ml-6 text-right shrink-0">
                    {item.ml && <p className="text-dim text-xs mb-0.5">{item.ml}</p>}
                    <p className="text-lg font-bold text-foreground">₹{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 mt-12">
          <div className="text-center text-faint text-xs max-w-xl mx-auto leading-relaxed">
            Prices are inclusive of taxes. Outside beverages are not permitted. Please inform our staff of any allergies.
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Menu;
