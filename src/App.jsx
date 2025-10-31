
import React, { useEffect, useMemo, useRef, useState } from "react";

const TEXTOS_PT = {
  nav: { about: "Sobre", stays: "Estadias", weddings: "Casamentos", events: "Eventos", gallery: "Galeria", contact: "Contactos" },
  aboutTitle: "Sobre o Monte da Casa do João",
  aboutBody: "Uma propriedade de campo única no Alentejo litoral. Pensada para casamentos de fim‑de‑semana, eventos corporativos e estadias em família.",
  staysTitle: "Estadias",
  staysBody: "Villa ~350 m², até 12–15 hóspedes. Piscina tipo praia, BBQ exterior, pequeno‑almoço incluído e extras como chef privado e babysitting.",
  weddingsTitle: "Casamentos",
  weddingsBody: "Formato 3 dias: welcome drink (sexta), casamento (sábado) e brunch (domingo). Celebração sem pressas, num cenário rústico‑elegante.",
  eventsTitle: "Eventos corporativos",
  eventsBody: "Offsites e lançamentos com vista. Espaços interiores/exteriores, produção técnica, catering e logística.",
  galleryTitle: "Galeria",
  contactTitle: "Contactos & Orçamentos",
  form: { name: "Nome", email: "Email", date: "Data", type: "Tipo de evento", message: "Mensagem", send: "Enviar" },
  footer: "© "+new Date().getFullYear()+" Monte da Casa do João · Melides, Grândola",
};

const HERO = ["/images/hero1.jpg","/images/hero2.jpg","/images/hero3.jpg","/images/hero4.jpg"];
const GALLERY = ["/images/hero1.jpg","/images/hero2.jpg","/images/hero3.jpg","/images/hero4.jpg"];

function Section({ id, className = "", children }) {
  return <section id={id} className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>{children}</section>;
}

export default function App(){
  const t = TEXTOS_PT;
  const [slide, setSlide] = useState(0);
  const timer = useRef(null);
  useEffect(()=>{ timer.current = setInterval(()=> setSlide((s)=> (s+1)%HERO.length), 4500); return ()=> clearInterval(timer.current); },[]);

  const jsonLd = useMemo(()=> ({
    "@context":"https://schema.org",
    "@type":"WeddingVenue",
    name:"Monte da Casa do João",
    address:{ "@type":"PostalAddress", addressLocality:"Melides", addressRegion:"Grândola", addressCountry:"PT" },
    url:"https://www.montedacasadojoao.com/",
    sameAs:["https://www.instagram.com/montedacasadojoao/"],
    image:HERO.map(x=>location.origin+x),
    description:"Espaço rústico‑elegante para casamentos de fim‑de‑semana, eventos corporativos e estadias no Alentejo."
  }),[]);

  return (
    <div className="min-h-screen bg-white text-neutral-800">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <a href="#home" className="tracking-tight font-serif text-xl">Monte da Casa do João</a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#about" className="hover:underline">{t.nav.about}</a>
            <a href="#stays" className="hover:underline">{t.nav.stays}</a>
            <a href="#weddings" className="hover:underline">{t.nav.weddings}</a>
            <a href="#events" className="hover:underline">{t.nav.events}</a>
            <a href="#gallery" className="hover:underline">{t.nav.gallery}</a>
            <a href="#contact" className="hover:underline">{t.nav.contact}</a>
          </nav>
        </div>
      </header>

      <div id="home" className="relative">
        <img src={HERO[slide]} alt={`Hero ${slide+1}`} className="w-full h-[70vh] object-cover" />
      </div>

      <Section id="about" className="py-16">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-serif font-semibold">{t.aboutTitle}</h2>
            <p className="mt-4 text-neutral-700 max-w-xl">{t.aboutBody}</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              {["A 1h de Lisboa","Natureza e privacidade","Capacidade ~200","Planos de chuva"].map((x,i)=>(
                <li key={i} className="rounded-2xl border p-3">{x}</li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {GALLERY.slice(0,4).map((src,i)=>(<img key={i} src={src} alt={`About ${i+1}`} className="w-full h-40 md:h-56 object-cover rounded-2xl" loading="lazy" />))}
          </div>
        </div>
      </Section>

      <Section id="stays" className="py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-serif font-semibold">{t.staysTitle}</h2>
            <p className="mt-3 text-neutral-700 max-w-xl">{t.staysBody}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {GALLERY.slice(2,6).map((src,i)=>(<img key={i} src={src} alt={`Stays ${i+1}`} className="w-full h-40 md:h-56 object-cover rounded-2xl" loading="lazy" />))}
          </div>
        </div>
      </Section>

      <Section id="weddings" className="py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="order-2 md:order-1 grid grid-cols-2 gap-3">
            {GALLERY.slice(0,4).map((src,i)=>(<img key={i} src={src} alt={`Weddings ${i+1}`} className="w-full h-40 md:h-56 object-cover rounded-2xl" loading="lazy" />))}
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-3xl font-serif font-semibold">{t.weddingsTitle}</h2>
            <p className="mt-3 text-neutral-700 max-w-xl">{t.weddingsBody}</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              {["Cerimónia ao ar livre","Jantar sob luzes","Pista de dança","Plano de chuva"].map((x,i)=>(<li key={i} className="rounded-2xl border p-3">{x}</li>))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="events" className="py-14">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-serif font-semibold">{t.eventsTitle}</h2>
            <p className="mt-3 text-neutral-700 max-w-xl">{t.eventsBody}</p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              {["Offsites","Brand launches","Team dinners","A/V & produção"].map((x,i)=>(<li key={i} className="rounded-2xl border p-3">{x}</li>))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {GALLERY.slice(1,5).map((src,i)=>(<img key={i} src={src} alt={`Events ${i+1}`} className="w-full h-40 md:h-56 object-cover rounded-2xl" loading="lazy" />))}
          </div>
        </div>
      </Section>

      <Section id="gallery" className="py-14">
        <h2 className="text-3xl font-serif font-semibold">{t.galleryTitle}</h2>
        <div className="mt-6 columns-2 md:columns-3 gap-3 [column-fill:_balance]">
          {GALLERY.concat(GALLERY).map((src,i)=>(
            <img key={i} src={src} alt={`Gallery ${i+1}`} className="mb-3 w-full rounded-2xl object-cover break-inside-avoid" loading="lazy" />
          ))}
        </div>
      </Section>

      <Section id="contact" className="py-16">
        <div className="grid md:grid-cols-5 gap-8 items-start">
          <div className="md:col-span-2">
            <h2 className="text-3xl font-serif font-semibold">{t.contactTitle}</h2>
            <p className="mt-3 text-neutral-700">Email: <a className="underline" href="mailto:info@montedacasadojoao.com">info@montedacasadojoao.com</a></p>
            <p className="mt-2 text-neutral-700">Instagram: <a className="underline" href="https://www.instagram.com/montedacasadojoao/" target="_blank" rel="noreferrer">@montedacasadojoao</a></p>
          </div>
          <form className="md:col-span-3 grid sm:grid-cols-2 gap-4" onSubmit={(e)=>{e.preventDefault(); alert('Obrigado! Entraremos em contacto por email.');}}>
            <input required placeholder={t.form.name} className="border rounded-2xl px-4 py-3 w-full" />
            <input type="email" required placeholder={t.form.email} className="border rounded-2xl px-4 py-3 w-full" />
            <input type="date" placeholder={t.form.date} className="border rounded-2xl px-4 py-3 w-full" />
            <select className="border rounded-2xl px-4 py-3 w-full"><option>Wedding</option><option>Weekend wedding</option><option>Corporate event</option><option>Stay</option></select>
            <textarea rows={4} placeholder={t.form.message} className="border rounded-2xl px-4 py-3 w-full sm:col-span-2" />
            <button className="btn sm:col-span-2 w-full md:w-auto">{t.form.send}</button>
          </form>
        </div>
      </Section>

      <footer className="border-t mt-16">
        <Section className="py-6 text-sm flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>{t.footer}</div>
          <div className="flex items-center gap-4">
            <a className="underline" href="mailto:info@montedacasadojoao.com">info@montedacasadojoao.com</a>
            <a className="underline" href="https://www.instagram.com/montedacasadojoao/" target="_blank" rel="noreferrer">Instagram</a>
            <a className="underline" href="#contact">{t.nav.contact}</a>
          </div>
        </Section>
      </footer>
    </div>
  );
}
