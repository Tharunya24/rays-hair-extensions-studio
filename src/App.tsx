import { useEffect, useState, type FormEvent } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import workerSrc from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Search,
  Sparkles,
  X,
} from 'lucide-react';

type PageKey = 'home' | 'about' | 'extensions' | 'fixing' | 'services' | 'skin' | 'gallery' | 'products' | 'contact' | 'book' | 'admin';
type GalleryImage = { src: string; alt: string; label: string; wide?: boolean };

GlobalWorkerOptions.workerSrc = workerSrc;

const photos = {
  hero: 'https://images.pexels.com/photos/5605024/pexels-photo-5605024.jpeg?auto=compress&cs=tinysrgb&w=1800',
  styling: 'https://images.pexels.com/photos/3331486/pexels-photo-3331486.jpeg?auto=compress&cs=tinysrgb&w=1200',
  treatment: 'https://images.pexels.com/photos/3993323/pexels-photo-3993323.jpeg?auto=compress&cs=tinysrgb&w=1200',
  salon: 'https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&w=1600',
  salonTwo: 'https://images.pexels.com/photos/7750137/pexels-photo-7750137.jpeg?auto=compress&cs=tinysrgb&w=1200',
  products: 'https://images.pexels.com/photos/14656315/pexels-photo-14656315.jpeg?auto=compress&cs=tinysrgb&w=1200',
  productsTwo: 'https://images.pexels.com/photos/27781696/pexels-photo-27781696.jpeg?auto=compress&cs=tinysrgb&w=1200',
  closeUp: 'https://images.pexels.com/photos/3065171/pexels-photo-3065171.jpeg?auto=compress&cs=tinysrgb&w=1200',
  woman: 'https://images.pexels.com/photos/6698717/pexels-photo-6698717.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wetHair: 'https://images.pexels.com/photos/23349912/pexels-photo-23349912.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

const gallery: GalleryImage[] = [
  { src: photos.styling, alt: 'Stylist creating a polished hairstyle', label: 'Signature styling' },
  { src: photos.closeUp, alt: 'Close-up of professional hair styling', label: 'Extension finish' },
  { src: photos.treatment, alt: 'Hair treatment being applied in a salon', label: 'Hair treatments' },
  { src: photos.woman, alt: 'Woman with softly styled brunette hair', label: 'Everyday luxury' },
  { src: photos.salon, alt: 'Modern luxury salon interior', label: 'The studio', wide: true },
  { src: photos.wetHair, alt: 'Stylist combing wet hair', label: 'Care rituals' },
  { src: photos.products, alt: 'Luxury hair product bottle with golden reflections', label: 'Hair care' },
  { src: photos.salonTwo, alt: 'Elegant salon styling area', label: 'A considered space' },
];

const navItems: { key: PageKey; label: string }[] = [
  { key: 'about', label: 'About us' },
  { key: 'extensions', label: 'Hair extensions' },
  { key: 'fixing', label: 'Hair fixing' },
  { key: 'services', label: 'Hair services' },
  { key: 'skin', label: 'Skin care' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'products', label: 'Products' },
  { key: 'contact', label: 'Contact' },
];

const pageTitles: Record<PageKey, string> = {
  home: "Ray's Hair Extensions Studio | Chennai",
  about: 'About the studio | Ray’s Hair Extensions Studio',
  extensions: 'Hair extensions | Ray’s Hair Extensions Studio',
  fixing: 'Hair fixing | Ray’s Hair Extensions Studio',
  services: 'Hair services | Ray’s Hair Extensions Studio',
  skin: 'Skin care | Ray’s Hair Extensions Studio',
  gallery: 'Gallery | Ray’s Hair Extensions Studio',
  products: 'Products | Ray’s Hair Extensions Studio',
  contact: 'Contact | Ray’s Hair Extensions Studio',
  book: 'Book an appointment | Ray’s Hair Extensions Studio',
  admin: 'Studio admin | Ray’s Hair Extensions Studio',
};

function getPage(): PageKey {
  const slug = window.location.pathname.split('/').filter(Boolean)[0] ?? '';
  const matching = navItems.find((item) => item.key === slug)?.key;
  if (slug === 'book') return 'book';
  if (slug === 'admin') return 'admin';
  return matching ?? 'home';
}

function navigate(page: PageKey): void {
  const target = page === 'home' ? '/' : `/${page}`;
  window.history.pushState({}, '', target);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function LogoArtwork() {
  const [logo, setLogo] = useState<string | null>(null);
  useEffect(() => {
    let disposed = false;
    const renderLogo = async (): Promise<void> => {
      const pdf = await getDocument({ url: '/hii.pdf' }).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 1.4 });
      const sourceCanvas = document.createElement('canvas');
      sourceCanvas.width = Math.ceil(viewport.width);
      sourceCanvas.height = Math.ceil(viewport.height);
      const context = sourceCanvas.getContext('2d');
      if (!context) return;
      await page.render({ canvas: sourceCanvas, canvasContext: context, viewport }).promise;
      const pixels = context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height).data;
      let top = sourceCanvas.height;
      let bottom = 0;
      for (let y = 0; y < sourceCanvas.height; y += 4) {
        for (let x = 0; x < sourceCanvas.width; x += 4) {
          const index = (y * sourceCanvas.width + x) * 4;
          if (pixels[index] < 242 || pixels[index + 1] < 242 || pixels[index + 2] < 242) {
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
          }
        }
      }
      if (bottom <= top) return;
      const crop = document.createElement('canvas');
      crop.width = sourceCanvas.width;
      crop.height = bottom - top + 1;
      crop.getContext('2d')?.drawImage(sourceCanvas, 0, top, sourceCanvas.width, crop.height, 0, 0, crop.width, crop.height);
      if (!disposed) setLogo(crop.toDataURL('image/png'));
    };
    void renderLogo();
    return () => { disposed = true; };
  }, []);
  return logo ? <img className="official-logo" src={logo} alt="Ray’s Hair Extensions Studio official logo" /> : <span className="logo-loading">RAY’S <small>Hair Studio</small></span>;
}

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <button className={`brand-lockup ${compact ? 'brand-lockup--compact' : ''}`} onClick={() => navigate('home')} aria-label="Ray's Hair Extensions Studio home">
      <LogoArtwork />
    </button>
  );
}

function GoldButton({ children, page, secondary = false, onClick }: { children: string; page?: PageKey; secondary?: boolean; onClick?: () => void }) {
  return (
    <button className={`gold-button ${secondary ? 'gold-button--secondary' : ''}`} onClick={onClick ?? (() => page && navigate(page))}>
      <span>{children}</span><ArrowRight size={16} />
    </button>
  );
}

function SectionIntro({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return (
    <div className={`section-intro ${light ? 'section-intro--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

function Header({ page }: { page: PageKey }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <BrandLogo compact />
        <nav className={`main-nav ${menuOpen ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          <button className={page === 'home' ? 'active' : ''} onClick={() => { setMenuOpen(false); navigate('home'); }}>Home</button>
          {navItems.map((item) => <button key={item.key} className={page === item.key ? 'active' : ''} onClick={() => { setMenuOpen(false); navigate(item.key); }}>{item.label}</button>)}
          <button className="nav-appointment" onClick={() => { setMenuOpen(false); navigate('book'); }}>Book appointment</button>
        </nav>
        <div className="header-actions">
          <a className="header-phone" href="tel:+919884886005"><Phone size={15} /> <span>+91 98848 86005</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main page-width">
        <div className="footer-brand">
          <BrandLogo />
          <p>Beautiful hair, considered from every angle. A private studio for extensions, fixing, styling and care in Chennai.</p>
          <div className="social-row"><a href="https://www.instagram.com/rays_hairstudio_nanganallur/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://wa.me/919884886005" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={18} /></a></div>
        </div>
        <div className="footer-column"><span className="footer-label">Explore</span><button onClick={() => navigate('about')}>About us</button><button onClick={() => navigate('extensions')}>Hair extensions</button><button onClick={() => navigate('gallery')}>Gallery</button><button onClick={() => navigate('products')}>Products</button></div>
        <div className="footer-column"><span className="footer-label">Visit</span><p>13/3, SVS Works,<br />40th Street, Thillaiganga Nagar,<br />Nanganallur, Chennai 600061</p><a href="tel:+919884886005">+91 98848 86005</a><a href="mailto:meetanuram@gmail.com">meetanuram@gmail.com</a><a href="sms:+919884886005">Send a message</a></div>
        <div className="footer-note"><span className="footer-label">Your next look</span><h3>Ready when you are.</h3><p>Start with a private consultation and discover the right finish for you.</p><GoldButton page="book">Book appointment</GoldButton></div>
      </div>
      <div className="footer-bottom page-width"><span>© {new Date().getFullYear()} Ray’s Hair Extensions Studio</span><span>Chennai, India</span></div>
    </footer>
  );
}

function WhatsAppFloat() {
  return <a className="whatsapp-float" href="https://wa.me/919884886005" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={24} /></a>;
}

function HomePage() {
  return <>
    <section className="hero-section">
      <img className="hero-image" src={photos.hero} alt="Woman seated in a salon with softly styled brunette hair" />
      <div className="hero-overlay" />
      <div className="hero-grain" />
      <div className="hero-content page-width">
        <span className="eyebrow eyebrow--gold">Ray’s hair extensions studio · Chennai</span>
        <h1>Beautiful hair.<br /><em>Beautiful confidence.</em></h1>
        <p>Thoughtful extensions, seamless fixing and modern hair rituals — tailored to the way you want to feel.</p>
        <div className="hero-actions"><GoldButton page="book">Book appointment</GoldButton><GoldButton page="services" secondary>Explore our services</GoldButton></div>
        <div className="hero-foot"><span><Sparkles size={15} /> Private studio experience</span><span>Scroll to discover <ChevronDown size={15} /></span></div>
      </div>
    </section>
    <section className="intro-section page-width">
      <div className="intro-statement"><span className="eyebrow">The Ray’s philosophy</span><h2>Luxury is the feeling of hair that looks and feels entirely yours.</h2></div>
      <div className="intro-copy"><p>At Ray’s, every appointment begins with listening. From the first consultation to the final movement, we create hair that feels natural, beautiful and made for your everyday.</p><button className="text-link" onClick={() => navigate('about')}>Meet the studio <ArrowRight size={16} /></button></div>
    </section>
    <section className="feature-section dark-section">
      <div className="page-width"><SectionIntro eyebrow="The edit" title="A considered approach to beautiful hair." body="Discover a carefully edited selection of studio services, created around your hair goals." light />
        <div className="service-grid">
          {[{ title: 'Hair extensions', kicker: '01', image: photos.closeUp, page: 'extensions' as PageKey }, { title: 'Hair fixing', kicker: '02', image: photos.wetHair, page: 'fixing' as PageKey }, { title: 'Hair services', kicker: '03', image: photos.styling, page: 'services' as PageKey }].map((service) => <button className="service-card" key={service.title} onClick={() => navigate(service.page)}><img src={service.image} alt={service.title} /><span className="service-shade" /><span className="service-card-content"><small>{service.kicker}</small><strong>{service.title}</strong><span>Explore <ArrowRight size={15} /></span></span></button>)}
        </div>
      </div>
    </section>
    <section className="story-section page-width">
      <div className="story-image-wrap"><img src={photos.salon} alt="Elegant salon interior with dark styling chairs" /><span className="image-caption">The studio · Nanganallur</span></div>
      <div className="story-copy"><span className="eyebrow">A space to slow down</span><h2>Your hair, given the attention it deserves.</h2><p>Our studio is designed for unrushed appointments, considered conversations and the small details that make a transformation feel personal.</p><div className="story-points"><span><Check size={15} /> Personal consultation</span><span><Check size={15} /> Tailored recommendations</span><span><Check size={15} /> After-care guidance</span></div><GoldButton page="about">More about Ray’s</GoldButton></div>
    </section>
    <section className="gallery-strip dark-section"><div className="page-width"><SectionIntro eyebrow="Visual notes" title="The finish is in the details." body="A glimpse into the textures, rituals and quiet confidence of the studio." light /><div className="home-gallery-grid">{gallery.slice(0, 5).map((image) => <button key={image.label} onClick={() => navigate('gallery')}><img src={image.src} alt={image.alt} /><span>{image.label}</span></button>)}</div><div className="center-button"><GoldButton page="gallery" secondary>View full gallery</GoldButton></div></div></section>
    <section className="journal-section page-width"><SectionIntro eyebrow="From the chair" title="A better hair day starts here." body="Explore our studio services or begin with a conversation about what you have in mind." /><div className="journal-grid"><button onClick={() => navigate('extensions')}><img src={photos.closeUp} alt="Hair extension styling" /><span><small>01 · The guide</small><strong>Finding your perfect extension finish</strong><ArrowRight size={17} /></span></button><button onClick={() => navigate('skin')}><img src={photos.treatment} alt="Salon hair treatment" /><span><small>02 · The ritual</small><strong>Care that brings out your best hair</strong><ArrowRight size={17} /></span></button></div></section>
    <section className="contact-band"><div className="page-width contact-band-inner"><div><span className="eyebrow eyebrow--gold">Come by</span><h2>Your next look starts with a conversation.</h2></div><div><p>13/3, SVS Works, 40th Street<br />Thillaiganga Nagar, Nanganallur<br />Chennai, Tamil Nadu 600061</p><GoldButton page="contact">Find the studio</GoldButton></div></div></section>
  </>;
}

const pageContent: Record<Exclude<PageKey, 'home' | 'book' | 'admin' | 'gallery' | 'contact' | 'about'>, { eyebrow: string; title: string; body: string; image: string; bullets: string[] }> = {
  extensions: { eyebrow: 'Hair extensions', title: 'More length. More movement. Still entirely you.', body: 'Explore a thoughtful extension experience built around your natural hair, desired finish and everyday routine. Consultation details and available methods can be discussed at the studio.', image: photos.closeUp, bullets: ['Private consultation', 'Natural-looking finish', 'Tailored placement and blend'] },
  fixing: { eyebrow: 'Hair fixing', title: 'A confident, comfortable approach to hair fixing.', body: 'Hair fixing is personal. We create space for a considered conversation, a clear plan and a finish that feels natural to you. Book a consultation to discuss your needs.', image: photos.wetHair, bullets: ['Personalised consultation', 'Care-led approach', 'After-care conversation'] },
  services: { eyebrow: 'Hair services', title: 'Your hair, styled with intention.', body: 'From styling and treatments to the finishing touches before a special moment, our hair services are shaped around the way you want to look and feel.', image: photos.styling, bullets: ['Hair styling', 'Hair treatments', 'Consultation-led care'] },
  skin: { eyebrow: 'Skin care', title: 'Care rituals for a more luminous you.', body: 'A quiet moment to reset and care for your skin. Browse the studio’s skin care offering or speak with us about what you would like your appointment to feel like.', image: photos.treatment, bullets: ['Relaxing care rituals', 'Thoughtful consultation', 'A calm studio setting'] },
  products: { eyebrow: 'Products', title: 'The essentials that keep the finish beautiful.', body: 'We are curating an edit of considered hair and beauty essentials for your home ritual. Product details and availability can be discussed with the studio.', image: photos.products, bullets: ['Hair care essentials', 'Styling companions', 'Studio recommendations'] },
};

function InteriorPage({ page }: { page: Exclude<PageKey, 'home' | 'book' | 'admin' | 'gallery' | 'contact' | 'about'> }) {
  const content = pageContent[page];
  return <><section className="page-hero dark-section"><div className="page-width page-hero-inner"><span className="eyebrow eyebrow--gold">{content.eyebrow}</span><h1>{content.title}</h1><p>{content.body}</p></div></section><section className="detail-section page-width"><div className="detail-image"><img src={content.image} alt={content.eyebrow} /></div><div className="detail-copy"><span className="eyebrow">The Ray’s edit</span><h2>Designed around your real life.</h2><p>Every detail is considered to help you leave feeling polished, comfortable and completely yourself.</p><div className="detail-list">{content.bullets.map((bullet) => <span key={bullet}><Check size={16} />{bullet}</span>)}</div><GoldButton page="book">Start with a consultation</GoldButton></div></section><section className="image-callout page-width"><div><span className="eyebrow">A quiet kind of luxury</span><h2>Beautiful from the first conversation to the final mirror check.</h2></div><img src={page === 'products' ? photos.productsTwo : photos.salonTwo} alt="Luxury studio detail" /></section></>;
}

function AboutPage() {
  return <><section className="page-hero dark-section"><div className="page-width page-hero-inner"><span className="eyebrow eyebrow--gold">About the studio</span><h1>Personal, polished and made to feel like you.</h1><p>Ray’s Hair Extensions Studio is a destination for considered hair experiences in Nanganallur, Chennai.</p></div></section><section className="about-section page-width"><div className="about-copy"><span className="eyebrow">Our point of view</span><h2>The best hair is the hair you feel most yourself in.</h2><p>We believe a great studio experience is about more than a beautiful finish. It is about being heard, having options explained clearly and leaving with hair that fits your life.</p><p>Our work is guided by attention, honesty and a love for the details that make hair move beautifully.</p><GoldButton page="contact">Visit the studio</GoldButton></div><div className="about-images"><img src={photos.woman} alt="Woman with softly styled hair" /><img src={photos.salonTwo} alt="Bright modern salon interior" /></div></section><section className="quote-section"><div className="page-width"><span className="eyebrow eyebrow--gold">The studio promise</span><p>“A considered appointment, a beautiful finish and a little more confidence when you walk back into your day.”</p></div></section></>;
}

function GalleryPage() {
  const [selected, setSelected] = useState<GalleryImage | null>(null);
  return <><section className="page-hero dark-section"><div className="page-width page-hero-inner"><span className="eyebrow eyebrow--gold">Gallery</span><h1>Texture, movement, atmosphere.</h1><p>A visual journal of hair, care and the studio. Select an image to view it larger.</p></div></section><section className="gallery-page page-width"><div className="gallery-filter"><span>Studio notes</span><span>Hair · care · space</span></div><div className="full-gallery-grid">{gallery.map((image) => <button key={image.label} className={image.wide ? 'gallery-tile gallery-tile--wide' : 'gallery-tile'} onClick={() => setSelected(image)}><img src={image.src} alt={image.alt} /><span><small>{image.label}</small><ArrowRight size={15} /></span></button>)}</div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><img src={selected.src} alt={selected.alt} onClick={(event) => event.stopPropagation()} /></div>}</>;
}

function ContactPage() {
  return <><section className="page-hero dark-section"><div className="page-width page-hero-inner"><span className="eyebrow eyebrow--gold">Contact</span><h1>Let’s plan your next look.</h1><p>Whether you know exactly what you want or would like guidance, we would love to hear from you.</p></div></section><section className="contact-page page-width"><div className="contact-card"><span className="eyebrow">Visit us</span><h2>Ray’s Hair Extensions Studio</h2><p>13/3, SVS Works, 40th Street,<br />Thillaiganga Nagar, Nanganallur,<br />Chennai, Tamil Nadu 600061, India.</p><a href="https://maps.google.com/?q=13%2F3%2C%20SVS%20Works%2C%2040th%20Street%2C%20Thillaiganga%20Nagar%2C%20Nanganallur%2C%20Chennai%20600061" target="_blank" rel="noreferrer" className="text-link">Open in maps <ArrowRight size={16} /></a></div><div className="contact-card contact-card--dark"><span className="eyebrow eyebrow--gold">Get in touch</span><a href="tel:+919884886005"><Phone size={18} /> +91 98848 86005</a><a href="https://wa.me/919884886005" target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp us</a><a href="mailto:meetanuram@gmail.com"><Mail size={18} /> meetanuram@gmail.com</a><a href="sms:+919884886005"><MessageCircle size={18} /> Send a message</a><GoldButton page="book">Book appointment</GoldButton></div></section><section className="contact-image page-width"><img src={photos.salon} alt="Luxury salon interior" /></section></>;
}

function BookingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', mobile: '', email: '', service: '', date: '', time: '', note: '' });
  const update = (field: keyof typeof form, value: string): void => setForm((current) => ({ ...current, [field]: value }));
  const submit = (event: FormEvent<HTMLFormElement>): void => { event.preventDefault(); setSubmitted(true); };
  if (submitted) return <section className="booking-page page-width booking-success"><div className="success-mark"><Check size={28} /></div><span className="eyebrow">Request received</span><h1>We’ll be in touch soon.</h1><p>Your appointment request is ready for the studio team to review. This visual booking flow is prepared for the studio’s final booking connection.</p><button className="text-link" onClick={() => navigate('home')}>Return home <ArrowRight size={16} /></button></section>;
  return <section className="booking-page page-width"><div className="booking-intro"><span className="eyebrow eyebrow--gold">Book an appointment</span><h1>Make time for your next look.</h1><p>Tell us a little about what you are looking for. We will confirm the details with you directly.</p><div className="booking-note"><Clock3 size={18} /><span>Appointments are confirmed by the studio team after your request.</span></div></div><form className="booking-form" onSubmit={submit}><label>Full name<input required value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="Your name" /></label><label>Mobile number<input required type="tel" value={form.mobile} onChange={(event) => update('mobile', event.target.value)} placeholder="+91" /></label><label>Email address<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" /></label><label>Service<select required value={form.service} onChange={(event) => update('service', event.target.value)}><option value="">Select a service</option><option>Hair extensions</option><option>Hair fixing</option><option>Hair services</option><option>Skin care</option><option>Consultation</option></select></label><label>Preferred date<input required type="date" value={form.date} onChange={(event) => update('date', event.target.value)} /></label><label>Preferred time<select required value={form.time} onChange={(event) => update('time', event.target.value)}><option value="">Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><label className="form-wide">Tell us more <textarea value={form.note} onChange={(event) => update('note', event.target.value)} placeholder="Share anything that will help us prepare for your visit" rows={5} /></label><button className="gold-button form-submit" type="submit"><span>Send appointment request</span><ArrowRight size={16} /></button></form></section>;
}

function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  if (!loggedIn) return <section className="admin-login"><div className="admin-card"><BrandLogo /><span className="eyebrow">Studio admin</span><h1>Welcome back.</h1><p>Sign in to manage appointment requests and studio enquiries.</p><form onSubmit={(event) => { event.preventDefault(); setLoggedIn(true); }}><label>Email address<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" /></label><label>Password<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="••••••••" /></label><button className="gold-button form-submit" type="submit"><span>Sign in</span><ArrowRight size={16} /></button></form><small className="admin-footnote">Protected studio area · final account connection to be enabled before launch.</small></div></section>;
  return <section className="admin-dashboard"><div className="admin-sidebar"><BrandLogo /><span className="admin-active"><CalendarDays size={17} /> Appointments</span><span><MessageCircle size={17} /> Enquiries</span><span><Sparkles size={17} /> Studio settings</span><button onClick={() => setLoggedIn(false)}>Sign out</button></div><div className="admin-content"><div className="admin-top"><div><span className="eyebrow">Studio admin</span><h1>Good morning.</h1></div><button className="gold-button" onClick={() => navigate('book')}><span>New appointment</span><Plus size={16} /></button></div><div className="admin-stats"><div><span>Requests this week</span><strong>—</strong><small>Connect booking data to display</small></div><div><span>Confirmed appointments</span><strong>—</strong><small>Connect booking data to display</small></div><div><span>Unread enquiries</span><strong>—</strong><small>Connect enquiry data to display</small></div></div><div className="appointment-panel"><div className="panel-heading"><div><span className="eyebrow">Appointment requests</span><h2>Upcoming visits</h2></div><div className="panel-tools"><button><Search size={16} /> Search</button><button>Filter <ChevronDown size={15} /></button></div></div><div className="empty-admin"><CalendarDays size={30} /><h3>Your appointment list will appear here.</h3><p>Connect the studio booking system to start managing requests in one place.</p></div></div></div></section>;
}

function App() {
  const [page, setPage] = useState<PageKey>(getPage);
  useEffect(() => { const onPopState = (): void => setPage(getPage()); window.addEventListener('popstate', onPopState); return () => window.removeEventListener('popstate', onPopState); }, []);
  useEffect(() => { document.title = pageTitles[page]; }, [page]);
  if (page === 'admin') return <AdminPage />;
  return <div className="app-shell"><Header page={page} /><main>{page === 'home' && <HomePage />}{page === 'about' && <AboutPage />}{page === 'gallery' && <GalleryPage />}{page === 'contact' && <ContactPage />}{page === 'book' && <BookingPage />}{['extensions', 'fixing', 'services', 'skin', 'products'].includes(page) && <InteriorPage page={page as 'extensions' | 'fixing' | 'services' | 'skin' | 'products'} />}</main><Footer /><WhatsAppFloat /></div>;
}

export default App;
