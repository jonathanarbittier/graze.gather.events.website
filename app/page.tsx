const bookingUrl = "https://forms.gle/1NgFx4zgPm9wkecGA";
const instagramUrl = "https://www.instagram.com/graze.gather.events/";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

const menuGroups = [
  { title: "Meats", count: "choose 2", items: "Salami · Pepperoni · Summer sausage" },
  { title: "Cheese", count: "choose 3", items: "White cheddar · Sharp cheddar · Gouda · Monterey Jack" },
  { title: "Fruit & veggies", count: "choose 2", items: "Strawberries · Grapes · Blueberries · Oranges · Pineapple · Cucumbers · Carrots · Mini dill pickles" },
  { title: "Crackers & breads", count: "choose 1", items: "Multi grain · Whole wheat · Garlic crackers · Sliced baguette" },
  { title: "Dips, olives & nuts", count: "choose 3 total", items: "Honey or jam · Black or green olives · Almonds, walnuts or praline pecans" },
  { title: "Sweet treats", count: "choose 1", items: "Chocolate covered pretzels · Brownie bites" },
];

const faqs = [
  { question: "What happens at the cart?", answer: "Guests step up, choose from the ingredients selected for your event, and build a personal graze board with help from the cart attendant." },
  { question: "How do we choose the menu?", answer: "The current menu invites you to select 12 items across meats, cheeses, produce, crackers, dips, olives, nuts, and sweet treats." },
  { question: "What kinds of events can the cart serve?", answer: "Graze & Gather Events serves weddings, showers, and corporate events throughout the Greater Houston area." },
  { question: "How do I check availability?", answer: "Use the inquiry form to share your event date, location, guest count, and the experience you have in mind." },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Graze and Gather Events home">
          <span>Graze <i>&</i> Gather<small>Events</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#experience">The experience</a>
          <a href="#menu">Menu</a>
          <a href="#events">Events</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-cta" href={bookingUrl} target="_blank" rel="noreferrer">Inquire & book<ArrowIcon /></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><span /><span /></summary>
          <nav>
            <a href="#experience">The experience</a>
            <a href="#menu">Menu</a>
            <a href="#events">Events</a>
            <a href="#about">About</a>
            <a href={bookingUrl} target="_blank" rel="noreferrer">Inquire & book</a>
          </nav>
        </details>
      </header>

      <section className="hero hero-desktop" id="top">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-copy-card">
            <h1>Let every guest build their <em>perfect bite.</em></h1>
            <p>A mobile charcuterie experience that brings choice, conversation, and a little extra joy to your celebration.</p>
            <div className="hero-actions">
              <a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Bring the cart<ArrowIcon /></a>
              <a className="text-link" href="#menu">Explore the menu</a>
            </div>
            <div className="hero-location"><PinIcon />Greater Houston Area</div>
          </div>
        </div>
      </section>

      <section className="hero-mobile" aria-label="Graze and Gather introduction">
        <div className="mobile-hero-photo" />
        <div className="mobile-hero-sheet">
          <h1>Build the bite.<br /><em>Make the memory.</em></h1>
          <p>A mobile charcuterie experience made for mingling.</p>
          <a className="button button-dark" href={bookingUrl} target="_blank" rel="noreferrer">Inquire about your event<ArrowIcon /></a>
        </div>
      </section>

      <section className="intro-section" id="experience">
        <div className="intro-copy">
          <h2>More than food on a table.</h2>
          <p>It is an experience your guests can step into. They browse, build, and create a board that is completely their own while the cart keeps the conversation flowing.</p>
        </div>
      </section>

      <section className="process-grid page-shell">
        <article className="process-card process-photo-card">
          <img src="/images/process-v2.webp" width="1448" height="1086" loading="lazy" decoding="async" alt="Graze and Gather attendant serving a guest from the cart" />
          <div className="process-overlay"><h3>The cart comes to the party.</h3></div>
        </article>
        <article className="process-card process-text-card">
          <div className="line-icon"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M9 18h30v22H9zM14 18V9h20v9M16 27h16M16 33h10" /></svg></div>
          <div><h3>Choose what feels right</h3><p>Select 12 items from a menu filled with savory, fresh, crunchy, and sweet favorites.</p></div>
        </article>
        <article className="process-card process-text-card gold-card">
          <div className="line-icon"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 32c8 0 10-16 18-16s8 16 14 16M11 36h26M17 17l3-7 4 7 4-7 4 7" /></svg></div>
          <div><h3>Make it yours</h3><p>Each guest creates a personal board, so everyone gets exactly the bite they want.</p></div>
        </article>
      </section>

      <section className="menu-section" id="menu">
        <div className="page-shell menu-heading">
          <h2>Your event. Their favorites.</h2>
          <p>Choose 12 items and turn the cart into a menu that feels made for your crowd.</p>
        </div>
        <div className="page-shell menu-layout">
          <div className="menu-photo-wrap">
            <img src="/images/menu-v2.webp" width="1448" height="1086" loading="lazy" decoding="async" alt="Twelve charcuterie choices arranged on a mobile cart" />
          </div>
          <div className="menu-groups">
            {menuGroups.map((group) => (
              <article className="menu-group" key={group.title}>
                <div><h3>{group.title}</h3><span>{group.count}</span></div>
                <p>{group.items}</p>
              </article>
            ))}
            <a className="button button-olive" href={bookingUrl} target="_blank" rel="noreferrer">Start planning your menu<ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="experience-section" id="events">
        <div className="page-shell experience-heading">
          <h2>Pick your kind of gathering.</h2>
          <p>From classic grazing to a kid friendly spread or a sweet sundae moment.</p>
        </div>
        <div className="experience-scroll page-shell">
          <article className="experience-card">
            <img src="/images/classic-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="Classic Graze ingredients arranged on the mobile cart" />
            <div><h3>Classic Graze</h3><p>A colorful mix of meats, cheeses, produce, crunch, and something sweet.</p><a href={bookingUrl} target="_blank" rel="noreferrer">Ask about this experience <ArrowIcon /></a></div>
          </article>
          <article className="experience-card">
            <img src="/images/kids-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="Fresh kid friendly charcuterie ingredients" />
            <div><h3>Kid Friendly Graze</h3><p>Familiar favorites and colorful choices for little guests with big opinions.</p><a href={bookingUrl} target="_blank" rel="noreferrer">Ask about this experience <ArrowIcon /></a></div>
          </article>
          <article className="experience-card">
            <img src="/images/sundae-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="Mobile ice cream sundae cart at a celebration" />
            <div><h3>Ice Cream Sundae Bar</h3><p>A sweet, interactive spin for weddings, parties, and celebration worthy moments.</p><a href={bookingUrl} target="_blank" rel="noreferrer">Ask about this experience <ArrowIcon /></a></div>
          </article>
        </div>
      </section>

      <section className="gallery-section">
        <div className="gallery-title"><h2>Gather around.</h2><a href={instagramUrl} target="_blank" rel="noreferrer">Follow the cart on Instagram <ArrowIcon /></a></div>
        <div className="gallery-grid">
          <figure className="gallery-large"><img src="/images/hero-v2.webp" width="1672" height="941" loading="lazy" decoding="async" alt="Guests enjoying a mobile charcuterie bar at an outdoor event" /></figure>
          <figure><img src="/images/classic-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="A colorful classic charcuterie spread" /></figure>
          <figure><img src="/images/kids-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="A kid friendly grazing board" /></figure>
          <figure><img src="/images/sundae-v2.webp" width="1122" height="1402" loading="lazy" decoding="async" alt="A mobile ice cream sundae bar" /></figure>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="page-shell about-layout">
          <div className="about-wordmark" aria-hidden="true">Graze <i>&</i><br />Gather</div>
          <div className="about-copy">
            <h2>A friendly face behind every thoughtful detail.</h2>
            <p>Graze & Gather Events brings a warm, hands on approach to every celebration. From helping you shape the menu to guiding guests at the cart, the experience is designed to feel easy, welcoming, and genuinely fun.</p>
            <a href={instagramUrl} target="_blank" rel="noreferrer">Meet Graze & Gather on Instagram <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="faq-section page-shell">
        <div className="faq-heading"><h2>Good questions.<br />Easy answers.</h2><p>Everything you need before you gather around the cart.</p></div>
        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question}><summary>{faq.question}<span>+</span></summary><p>{faq.answer}</p></details>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta-photo" /><div className="final-cta-overlay" />
        <div className="final-cta-content">
          <h2>Ready to give your guests something to gather around?</h2>
          <p>Tell us your date, location, guest count, and the kind of celebration you are planning.</p>
          <a className="button button-cream" href={bookingUrl} target="_blank" rel="noreferrer">Inquire & book<ArrowIcon /></a>
        </div>
      </section>

      <footer>
        <a className="footer-brand" href="#top">G <i>&</i> G</a>
        <div><strong>Graze & Gather Events</strong><span>Artfully crafted charcuterie experiences</span></div>
        <div className="footer-links"><a href={instagramUrl} target="_blank" rel="noreferrer">Instagram</a><a href={bookingUrl} target="_blank" rel="noreferrer">Inquire & book</a></div>
        <p>Serving the Greater Houston Area</p>
      </footer>

      <a className="mobile-booking-bar" href={bookingUrl} target="_blank" rel="noreferrer">Check your date<ArrowIcon /></a>
    </main>
  );
}
