export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  author: {
    name: string;
    avatar: string;
  };
  date: string;
  readTime: string;
  tags: string[];
  featured?: boolean;
}

export const categories = [
  "All",
  "Travel Guides",
  "Hostels",
  "Hidden Gems",
  "Food & Culture",
  "Budget Tips",
  "Adventure",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "best-hostels-in-rajasthan",
    title: "10 Best Hostels in Rajasthan That Will Make You Feel Like Royalty",
    excerpt:
      "From rooftop views of Mehrangarh Fort to cozy haveli-converted dorms in Udaipur, these hostels redefine budget travel in the Land of Kings.",
    content: `
<p>Rajasthan isn't just about palaces and forts — it's about the people who open their doors and make you feel at home. Over the past year, we've stayed at dozens of hostels across the state, and these ten stood out for their warmth, design, and unforgettable experiences.</p>

<h2>1. The Hosteller, Jodhpur</h2>
<p>Perched near the clock tower with a rooftop that offers unobstructed views of Mehrangarh Fort, this hostel is the perfect blend of social energy and peaceful retreats. The common area buzzes with travelers sharing stories over chai, while the dorms are clean, air-conditioned, and surprisingly quiet.</p>

<blockquote>Waking up to the blue city bathed in golden morning light from the rooftop — that's a memory no five-star hotel could buy.</blockquote>

<h2>2. Moustache Jaipur</h2>
<p>Our flagship property in the Pink City features beautifully restored interiors with traditional Rajasthani jharokha windows. The courtyard garden is perfect for morning yoga or late-night conversations. With a café serving authentic dal baati churma, you get the full cultural immersion.</p>

<h2>3. Zostel Udaipur</h2>
<p>Overlooking Lake Pichola, this hostel has one of the most photographed rooftop terraces in India. The sunset happy hours here are legendary — grab a cold drink, find a beanbag, and watch the City of Lakes turn golden.</p>

<h3>What Makes These Hostels Special?</h3>
<ul>
<li><strong>Community spaces</strong> designed for meaningful connections, not just WiFi browsing</li>
<li><strong>Local experiences</strong> curated by people who actually live here</li>
<li><strong>Sustainable practices</strong> — from solar water heaters to plastic-free policies</li>
<li><strong>Heritage architecture</strong> that tells a story in every carved doorway</li>
</ul>

<h2>4. Backpacker Panda, Jaisalmer</h2>
<p>Located inside the golden fort walls, this hostel gives you the unique experience of sleeping within a living medieval fortress. The desert safari packages they organize are well-priced and far less touristy than the standard options.</p>

<h2>5. GoStops, Pushkar</h2>
<p>Right by the holy lake, GoStops offers a tranquil base for exploring Pushkar's temples and bazaars. The rooftop café serves the best banana pancakes in town — a bold claim we stand behind completely.</p>

<h2>Travel Tips for Rajasthan</h2>
<ol>
<li>Visit between October and March to avoid the brutal summer heat</li>
<li>Book hostels at least 2 weeks ahead during peak season (December-January)</li>
<li>Always carry a light scarf — useful for temple visits and dust protection</li>
<li>Try the local lassi everywhere you go — each city has its own signature version</li>
</ol>

<p>Rajasthan's hostel scene has matured beautifully. Gone are the days when budget meant compromise. Today's hostels here rival boutique hotels in design while keeping prices backpacker-friendly. Whether you're a solo traveler looking for your tribe or a couple seeking authentic experiences, these hostels deliver.</p>
`,
    category: "Hostels",
    coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&q=80",
    author: { name: "Priya Sharma", avatar: "https://i.pravatar.cc/100?img=1" },
    date: "2026-03-15",
    readTime: "8 min read",
    tags: ["Rajasthan", "Hostels", "Budget Travel"],
    featured: true,
  },
  {
    slug: "hidden-cafes-of-rishikesh",
    title: "Beyond the Ashrams: 7 Hidden Cafés in Rishikesh You Need to Visit",
    excerpt:
      "Forget the tourist traps on Laxman Jhula road. These tucked-away cafés serve incredible food with views that'll have you extending your trip.",
    content: `
<p>Rishikesh has evolved far beyond its spiritual roots into one of India's most vibrant café cultures. While most travelers stick to the well-known spots along the main road, the real magic happens in the tiny lanes and cliffside perches that locals frequent.</p>

<h2>1. Little Buddha Café</h2>
<p>Tucked behind a narrow alley near Ram Jhula, this three-story café feels like stepping into a treehouse. The top floor, open to the sky, overlooks the Ganges with the sound of temple bells drifting up. Their thali is generous, vegetarian, and costs less than a coffee at most city cafés.</p>

<h2>2. The Sitting Elephant</h2>
<p>This artist-run café near Tapovan features rotating exhibitions from traveling creatives. The cold brew is exceptional, and they host weekly open mic nights that attract an eclectic mix of yogis, musicians, and digital nomads.</p>

<blockquote>Travel is not about the destination — it's about the conversations you have over a perfect cup of chai in a place you never planned to find.</blockquote>

<h2>Why Rishikesh's Café Scene Is Booming</h2>
<p>The combination of affordable rents, a constant flow of international travelers, and India's growing specialty coffee culture has created the perfect storm. Young entrepreneurs — many of them former backpackers themselves — are opening spaces that blend Indian hospitality with global café standards.</p>

<h3>What to Expect</h3>
<ul>
<li>Most cafés are vegetarian (it's a holy city after all)</li>
<li>WiFi quality varies wildly — ask before settling in for work</li>
<li>Cash is still king in many smaller spots</li>
<li>The best views usually require climbing some stairs</li>
</ul>

<p>Each of these cafés represents a tiny universe of its own — a place where strangers become friends, where the rushing Ganges provides the soundtrack, and where time seems to slow down just enough to let you breathe.</p>
`,
    category: "Food & Culture",
    coverImage: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80",
    author: { name: "Arjun Mehta", avatar: "https://i.pravatar.cc/100?img=3" },
    date: "2026-03-10",
    readTime: "6 min read",
    tags: ["Rishikesh", "Cafés", "Food"],
  },
  {
    slug: "solo-travel-guide-northeast-india",
    title: "The Solo Traveler's Complete Guide to Northeast India",
    excerpt:
      "Meghalaya's living root bridges, Nagaland's Hornbill Festival, and Assam's river islands — a comprehensive guide to India's most underrated region.",
    content: `
<p>Northeast India remains the country's best-kept secret. While tourists flock to Goa and Rajasthan, this cluster of eight states offers landscapes, cultures, and experiences unlike anywhere else on the subcontinent.</p>

<h2>Why Go Northeast?</h2>
<p>Imagine bamboo bridges over crystal-clear rivers, villages where every home has an orchid garden, and food that borrows as much from Southeast Asia as from the Indian mainland. The Northeast doesn't just feel different from the rest of India — it feels like a different country entirely.</p>

<h2>Meghalaya: The Abode of Clouds</h2>
<p>Start in Shillong, the charming capital known as the Scotland of the East. But don't linger too long — the real magic lies south in the Khasi Hills. The trek to the double-decker living root bridge in Nongriat takes about 3 hours down (and a grueling 4 hours up), but it's a once-in-a-lifetime experience.</p>

<h3>Essential Tips for Solo Travelers</h3>
<ul>
<li><strong>Inner Line Permits:</strong> Required for Nagaland, Mizoram, and parts of Arunachal Pradesh — apply online at least a week ahead</li>
<li><strong>Connectivity:</strong> Mobile networks are patchy outside cities — download offline maps</li>
<li><strong>Transport:</strong> Shared sumos (large SUVs) are the most common inter-city transport</li>
<li><strong>Safety:</strong> The Northeast is remarkably safe for solo travelers, including women</li>
</ul>

<blockquote>The Northeast taught me that India's diversity isn't just a cliché on a tourism poster — it's a living, breathing reality that changes every hundred kilometers.</blockquote>

<h2>Budget Breakdown</h2>
<ol>
<li>Accommodation: ₹400-800/night in hostels and homestays</li>
<li>Food: ₹150-300/day eating local</li>
<li>Transport: ₹200-500/day for shared vehicles</li>
<li>Activities: Most natural attractions are free or under ₹100</li>
</ol>

<p>Two weeks is the minimum to do justice to even two or three states. If you can spare a month, you'll barely scratch the surface — and you'll already be planning your return.</p>
`,
    category: "Travel Guides",
    coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    author: { name: "Priya Sharma", avatar: "https://i.pravatar.cc/100?img=1" },
    date: "2026-03-05",
    readTime: "10 min read",
    tags: ["Northeast India", "Solo Travel", "Adventure"],
    featured: true,
  },
  {
    slug: "backpacking-india-under-1000-per-day",
    title: "How to Backpack India on ₹1000 a Day (Without Suffering)",
    excerpt:
      "It's not about being cheap — it's about being smart. Here's our tested formula for traveling India comfortably on a shoestring budget.",
    content: `
<p>Let's get one thing straight: budget travel in India doesn't mean sleeping on train station floors and surviving on biscuits. With some planning and local knowledge, ₹1000 a day gets you clean beds, delicious food, and unforgettable experiences.</p>

<h2>The ₹1000 Breakdown</h2>
<ul>
<li><strong>Accommodation: ₹300-500</strong> — Hostel dorms, dharamshalas near temples, or Couchsurfing</li>
<li><strong>Food: ₹200-300</strong> — Thali meals, street food, and hostel kitchens</li>
<li><strong>Transport: ₹100-200</strong> — Local buses, shared autos, and walking</li>
<li><strong>Experiences: ₹100-200</strong> — Museum entries, temple visits, markets</li>
</ul>

<h2>Where Your Money Goes Furthest</h2>
<p>Southern and Eastern India are significantly cheaper than the tourist belt of Rajasthan-Goa-Kerala. Varanasi, Hampi, Kolkata, and Pondicherry offer incredible value. Even within popular states, stepping one town away from the main tourist hub can halve your costs.</p>

<blockquote>The best things in India are free: sunrise at the Ganges, a conversation with a chai wallah, watching the world go by from a temple courtyard.</blockquote>

<h2>Money-Saving Hacks That Actually Work</h2>
<ol>
<li>Book sleeper class trains on IRCTC at least 2 months ahead</li>
<li>Eat where locals eat — follow the crowds, not the TripAdvisor reviews</li>
<li>Travel in shoulder season (September-October, February-March)</li>
<li>Learn basic Hindi phrases — it unlocks local prices and genuine warmth</li>
<li>Carry a reusable water bottle with a filter — save ₹40-60 daily on bottled water</li>
</ol>

<p>India rewards the curious and the patient. The slower you travel, the less you spend, and paradoxically, the richer your experience becomes.</p>
`,
    category: "Budget Tips",
    coverImage: "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800&q=80",
    author: { name: "Arjun Mehta", avatar: "https://i.pravatar.cc/100?img=3" },
    date: "2026-02-28",
    readTime: "7 min read",
    tags: ["Budget", "Backpacking", "Tips"],
  },
  {
    slug: "goa-beyond-beaches",
    title: "Goa Beyond the Beaches: Spice Farms, Forts & Portuguese Villages",
    excerpt:
      "There's a whole other Goa waiting inland — centuries-old churches, fragrant spice plantations, and villages frozen in Portuguese time.",
    content: `
<p>Everyone comes to Goa for the beaches. And yes, they're gorgeous. But the Goa that stays with you — the one that makes you want to come back — is the one you find when you turn your back on the coastline and head inland.</p>

<h2>Old Goa: A UNESCO Walk Through History</h2>
<p>The Basilica of Bom Jesus and Se Cathedral are just the beginning. Walk the quieter paths beyond the main churches and you'll find crumbling convents being reclaimed by banyan trees, small chapels where locals still gather for mass, and a silence that feels almost European.</p>

<h2>Spice Plantations of Ponda</h2>
<p>A 45-minute ride from the coast takes you to Ponda, Goa's spice country. Guided walks through organic plantations teach you to identify cardamom, vanilla, and black pepper growing in their natural state. Most tours include a traditional Goan lunch that alone is worth the trip.</p>

<h3>The Portuguese Heritage Trail</h3>
<ul>
<li><strong>Fontainhas, Panaji</strong> — Latin Quarter with colorful Portuguese-era houses, now home to galleries and cafés</li>
<li><strong>Chandor</strong> — The Braganza House, a sprawling 17th-century mansion still lived in by descendants</li>
<li><strong>Quepem</strong> — Palácio do Deão, a restored Indo-Portuguese estate with gardens and home-cooked meals</li>
</ul>

<blockquote>The Goa I fell in love with smells like feni and jasmine, sounds like church bells and birdsong, and looks like a watercolor painting left out in the monsoon.</blockquote>

<p>Rent a scooter, pack a curiosity for history, and give yourself at least two days away from the sand. The other Goa is waiting.</p>
`,
    category: "Hidden Gems",
    coverImage: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&q=80",
    author: { name: "Priya Sharma", avatar: "https://i.pravatar.cc/100?img=1" },
    date: "2026-02-20",
    readTime: "5 min read",
    tags: ["Goa", "Heritage", "Culture"],
  },
  {
    slug: "trekking-hampta-pass-complete-guide",
    title: "Hampta Pass Trek: Everything You Need to Know Before You Go",
    excerpt:
      "From Manali's lush green valleys to Lahaul's stark moonscape in just 4 days — this Himalayan crossing is pure mountain magic.",
    content: `
<p>Hampta Pass is often called the perfect first Himalayan trek, and for good reason. It's challenging enough to feel like an achievement, short enough for a working professional's schedule, and dramatic enough to ruin you for ordinary vacations forever.</p>

<h2>The Route</h2>
<p>The trek covers about 26 km over 4 days, crossing from the Kullu Valley to the Lahaul Valley via the 4,270m Hampta Pass. The contrast is staggering — you start in dense pine forests, walk through alpine meadows bursting with wildflowers, cross glacial streams, and emerge into a barren, high-altitude desert.</p>

<h2>Day-by-Day Breakdown</h2>
<ol>
<li><strong>Day 1: Jobra to Chika</strong> (4 km) — A gentle warm-up through apple orchards and birch forests</li>
<li><strong>Day 2: Chika to Balu Ka Ghera</strong> (10 km) — The big day, crossing the river and climbing to the base camp at 3,660m</li>
<li><strong>Day 3: Balu Ka Ghera to Shea Goru via Hampta Pass</strong> (8 km) — The summit push and the mind-blowing descent into Lahaul</li>
<li><strong>Day 4: Shea Goru to Chatru</strong> (4 km) — An easy walk down to the road, with an optional side trip to Chandratal Lake</li>
</ol>

<h3>What to Pack</h3>
<ul>
<li>Layered clothing — temperatures range from 25°C during the day to -5°C at night</li>
<li>Good waterproof trekking boots (the river crossings are unavoidable)</li>
<li>A 40-60L backpack if you're carrying your own gear</li>
<li>Sunscreen SPF 50+ and good sunglasses — the UV at altitude is intense</li>
</ul>

<blockquote>Standing at the top of Hampta Pass, looking back at green and forward at grey, you understand why people get addicted to mountains.</blockquote>

<p>Book with a reputable trekking company (YHAI, Indiahikes, or Trek The Himalayas) for safety and permits. The season runs June through September, with July being the most popular (and crowded) month.</p>
`,
    category: "Adventure",
    coverImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    author: { name: "Arjun Mehta", avatar: "https://i.pravatar.cc/100?img=3" },
    date: "2026-02-12",
    readTime: "9 min read",
    tags: ["Trekking", "Himalayas", "Adventure"],
    featured: true,
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(currentSlug: string, category: string): BlogPost[] {
  return blogPosts
    .filter((post) => post.slug !== currentSlug && post.category === category)
    .slice(0, 2);
}

export function getPostsByCategory(category: string): BlogPost[] {
  if (category === "All") return blogPosts;
  return blogPosts.filter((post) => post.category === category);
}
