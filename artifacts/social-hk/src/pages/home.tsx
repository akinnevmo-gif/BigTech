import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CORE_STREAMS, SERVICES, TESTIMONIALS, PRICING, FAQS, PUBLIC_ENTERTAINMENT, COURSE_LIBRARY, LEGAL_TV_CHANNELS, TECH_SOLUTIONS } from "@/lib/data";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MonitorPlay, AppWindow, Smartphone, TrendingUp, Share2, Server, Star, Apple, Play, ArrowRight, PlayCircle, Users, Trophy, Target, Globe, Plane, Tv } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const iconMap: Record<string, any> = {
    Globe: MonitorPlay,
    AppWindow: AppWindow,
    Smartphone: Smartphone,
    TrendingUp: TrendingUp,
    Share2: Share2,
    Server: Server,
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="flex flex-col w-full">
      {/* 1. Hero */}
      <section id="hero" className="min-h-screen flex items-center relative overflow-hidden pt-16 bg-background">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero.png" 
            alt="Vibrant Tech Startup" 
            className="w-full h-full object-cover opacity-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/50" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl">
            <Badge className="mb-8 py-2 px-6 text-sm font-bold bg-primary text-primary-foreground border-none shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-1000">
              SAS Tech Inc. Flagship Platform
            </Badge>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-display leading-[1] mb-8 tracking-tighter text-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150">
              The Digital Hub of <br />
              <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">West Africa.</span>
            </h1>
            <p className="text-xl md:text-3xl text-muted-foreground mb-12 max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
              Experience the energy of Liberian innovation. Live streams, free entertainment, world-class tutorials, and elite tech services.
            </p>
            <div className="flex flex-wrap gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Button size="lg" className="h-16 px-10 text-xl font-bold rounded-full shadow-2xl shadow-primary/30 hover:scale-105 transition-transform" asChild>
                <Link href="/services">Hire Our Team</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-16 px-10 text-xl font-bold rounded-full bg-background/50 backdrop-blur-md border-2 hover:bg-background transition-all" asChild>
                <a href="#live-streams">Watch Live Now</a>
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#live-streams" className="w-12 h-12 rounded-full border-2 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
            <ArrowRight className="rotate-90" />
          </a>
        </div>
      </section>

      {/* 2. Core Streams Preview */}
      <section id="live-streams" className="py-32 bg-muted/20 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">Live Broadcasts</h2>
              <p className="text-2xl text-muted-foreground leading-relaxed">Tune into real-time content curated by SAS Tech Inc. from Liberia to the world.</p>
            </div>
            <Button size="lg" variant="secondary" className="rounded-full font-bold h-14 px-8" asChild>
              <Link href="/live-streams">Explore All Streams <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_STREAMS.slice(0, 6).map((id) => (
              <div key={id} className="rounded-3xl overflow-hidden shadow-2xl border bg-card aspect-video group relative">
                <div className="absolute top-4 left-4 z-10 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-2 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> LIVE
                </div>
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${id}?autoplay=0&controls=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full transition-transform duration-700 group-hover:scale-105"
                ></iframe>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Stats / Impact Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x-0 md:divide-x divide-primary-foreground/20">
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-display font-bold mb-4">50+</div>
              <div className="text-lg font-medium text-primary-foreground/80 uppercase tracking-wider">Projects Shipped</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-display font-bold mb-4">1M+</div>
              <div className="text-lg font-medium text-primary-foreground/80 uppercase tracking-wider">Lines of Code</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-display font-bold mb-4">100+</div>
              <div className="text-lg font-medium text-primary-foreground/80 uppercase tracking-wider">Live Channels</div>
            </div>
            <div className="p-4">
              <div className="text-5xl md:text-7xl font-display font-bold mb-4">24/7</div>
              <div className="text-lg font-medium text-primary-foreground/80 uppercase tracking-wider">Support</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-background border-b">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-[2.5rem] bg-[#06150d] text-white p-10 md:p-14 overflow-hidden relative">
            <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl" />
            <Plane className="w-16 h-16 text-emerald-300 mb-8 relative z-10" />
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 relative z-10">Aviator Free-Play Demo</h2>
            <p className="text-white/75 text-xl mb-8 relative z-10">
              A beautiful crash-game style experience using demo credits only. No real-money deposits or withdrawals.
            </p>
            <Button asChild size="lg" className="rounded-full bg-emerald-400 text-emerald-950 hover:bg-emerald-300 relative z-10">
              <Link href="/aviator">Play Demo</Link>
            </Button>
          </div>
          <div className="rounded-[2.5rem] bg-primary text-primary-foreground p-10 md:p-14 overflow-hidden relative">
            <Tv className="w-16 h-16 mb-8" />
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Legal Public TV</h2>
            <p className="text-primary-foreground/85 text-xl mb-8">
              Explore {LEGAL_TV_CHANNELS.length}+ free official TV sources outside YouTube, grouped by news, Africa, science, business, and culture.
            </p>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link href="/legal-tv">Browse TV Channels</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Entertainment Preview */}
      <section id="entertainment" className="py-32 bg-background border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">Entertainment Hub</h2>
              <p className="text-2xl text-muted-foreground leading-relaxed">Free movies, classic shows, and premium entertainment content.</p>
            </div>
            <Button size="lg" className="rounded-full font-bold h-14 px-8" asChild>
              <Link href="/entertainment">Open Media Center <PlayCircle className="ml-2 w-5 h-5" /></Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PUBLIC_ENTERTAINMENT.slice(0, 4).map((item) => (
              <div key={item.title} className="rounded-3xl overflow-hidden shadow-lg border bg-card p-8 group">
                <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold mb-4">{item.category}</p>
                <h3 className="text-2xl font-display font-bold mb-6">{item.title}</h3>
                <Button asChild variant="outline" className="rounded-full">
                  <a href={item.url} target="_blank" rel="noreferrer">Open Library</a>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Tutorials Preview */}
      <section id="tutorials" className="py-32 bg-muted/30">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Badge className="mb-6 py-2 px-4">Education</Badge>
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">Master New Skills</h2>
          <p className="text-2xl text-muted-foreground mb-12">Level up your career with world-class tutorials in Engineering, Computer Science, Business, and Medicine.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mb-12">
            {COURSE_LIBRARY.slice(0, 2).map((course) => (
               <Card key={course.title} className="overflow-hidden border-border/50 bg-card rounded-3xl group">
                 <CardHeader className="p-6">
                   <CardTitle className="text-2xl font-display group-hover:text-primary transition-colors">{course.title}</CardTitle>
                   <CardDescription>{course.department}</CardDescription>
                 </CardHeader>
                 <CardContent className="p-6 pt-0">
                   <Button asChild variant="outline" className="rounded-full">
                     <a href={course.url} target="_blank" rel="noreferrer">Start Course</a>
                   </Button>
                 </CardContent>
               </Card>
            ))}
          </div>
          
          <Button size="lg" variant="outline" className="rounded-full font-bold h-16 px-10 text-xl border-2" asChild>
            <Link href="/tutorials">View All Courses</Link>
          </Button>
        </div>
      </section>

      <section className="py-28 bg-muted/20 border-b">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <Badge className="mb-4">Technology Solutions</Badge>
            <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">More than 50 ways we can help</h2>
            <p className="text-xl text-muted-foreground">
              From quick websites to full business systems, SAS Tech Inc can build solutions that help people trust, contact, and buy from your brand.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {TECH_SOLUTIONS.slice(0, 50).map((solution) => (
              <div key={solution} className="rounded-2xl bg-card border px-4 py-3 text-sm font-semibold">
                {solution}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Services Showcase */}
      <section id="services" className="py-32 bg-background border-y">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight text-foreground">What We Build</h2>
            <p className="text-2xl text-muted-foreground">From sleek static sites to robust enterprise applications, SAS Tech Inc delivers engineering excellence.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service, idx) => {
              const Icon = iconMap[service.icon] || MonitorPlay;
              return (
                <Card key={idx} className="group overflow-hidden border bg-card hover:border-primary transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 rounded-[2rem]">
                  <div className="h-64 overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10 group-hover:opacity-0 transition-opacity duration-500" />
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <CardHeader className="pt-8 pb-4">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-foreground mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-500 shadow-sm">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <CardTitle className="text-3xl font-display">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us / Values */}
      <section className="py-32 bg-muted/50">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 tracking-tight">The SAS Tech Advantage</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
            <div>
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-lg text-primary mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display">Precision Engineering</h3>
              <p className="text-muted-foreground text-lg">We don't just build, we craft. Every line of code is optimized for performance and scale.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-lg text-primary mb-6">
                <Globe size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display">Global Standards</h3>
              <p className="text-muted-foreground text-lg">Based in Liberia, delivering Silicon Valley quality to clients worldwide.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center shadow-lg text-primary mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display">Dedicated Support</h3>
              <p className="text-muted-foreground text-lg">Our relationship doesn't end at launch. We stand by our products.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Pricing */}
      <section id="pricing" className="py-32 bg-background border-y">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Badge className="mb-4">Pricing</Badge>
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">Transparent Pricing</h2>
            <p className="text-2xl text-muted-foreground">World-class development at competitive rates. Invest in your digital future.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {PRICING.map((plan, idx) => (
              <Card key={idx} className={`relative rounded-[2.5rem] overflow-hidden border-2 transition-transform hover:-translate-y-2 duration-500 ${plan.popular ? 'border-primary shadow-2xl shadow-primary/20 z-10 bg-card' : 'border-border bg-muted/20'}`}>
                {plan.popular && (
                  <div className="absolute top-0 inset-x-0 bg-primary text-primary-foreground text-center py-3 text-sm font-bold uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <CardHeader className={`${plan.popular ? 'pt-16' : 'pt-12'} pb-8 text-center`}>
                  <CardTitle className="text-3xl font-display text-muted-foreground mb-6">{plan.tier}</CardTitle>
                  <div className="text-6xl font-display font-bold text-foreground mb-6">{plan.price}</div>
                  <CardDescription className="text-lg px-4">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="px-10 pb-10">
                  <ul className="space-y-5">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-4">
                        <div className="mt-1 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                        </div>
                        <span className="text-foreground text-lg">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="px-10 pb-10 pt-0">
                  <Button className="w-full rounded-2xl h-16 text-xl font-bold shadow-lg" variant={plan.popular ? "default" : "outline"} asChild>
                    <a href="#contact">Get Started</a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 9. App Download */}
      <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[url('/hero.png')] opacity-20 mix-blend-overlay object-cover pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="max-w-2xl text-left">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight text-white leading-tight">Take Social HK<br/>Anywhere.</h2>
            <p className="text-2xl text-primary-foreground/90 mb-12 font-medium">Download our mobile app to stream content, access tutorials, and manage your tech projects on the go.</p>
            <div className="flex flex-wrap gap-6">
              <button className="flex items-center gap-4 bg-background text-foreground px-8 py-5 rounded-2xl hover:bg-muted transition-colors shadow-2xl hover:scale-105 duration-300">
                <Apple size={36} />
                <div className="text-left">
                  <div className="text-sm text-muted-foreground uppercase font-bold tracking-wider">Download on the</div>
                  <div className="text-2xl font-bold font-display leading-none mt-1">App Store</div>
                </div>
              </button>
              <button className="flex items-center gap-4 bg-background text-foreground px-8 py-5 rounded-2xl hover:bg-muted transition-colors shadow-2xl hover:scale-105 duration-300">
                <Play size={36} />
                <div className="text-left">
                  <div className="text-sm text-muted-foreground uppercase font-bold tracking-wider">GET IT ON</div>
                  <div className="text-2xl font-bold font-display leading-none mt-1">Google Play</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Testimonials */}
      <section className="py-32 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <Trophy className="w-16 h-16 mx-auto text-secondary mb-6" />
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight">Trusted by Leaders</h2>
            <p className="text-2xl text-muted-foreground">Hear from the businesses that have transformed with SAS Tech Inc.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {TESTIMONIALS.map((testimonial, idx) => (
              <Card key={idx} className="bg-card border shadow-xl rounded-[2rem] p-10 hover:-translate-y-2 transition-transform duration-500">
                <div className="flex gap-2 text-secondary mb-8">
                  {[1,2,3,4,5].map(i => <Star key={i} size={24} fill="currentColor" />)}
                </div>
                <p className="text-xl leading-relaxed text-foreground mb-10 font-medium">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold font-display text-xl">{testimonial.name}</div>
                    <div className="text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ & 12. Contact Split */}
      <section id="contact" className="py-32 bg-background border-t">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* FAQ */}
            <div className="space-y-12">
              <div>
                <Badge className="mb-4">Support</Badge>
                <h2 className="text-5xl font-display font-bold mb-6 tracking-tight">Common Questions</h2>
                <p className="text-xl text-muted-foreground">Everything you need to know about working with us.</p>
              </div>
              <Accordion type="single" collapsible className="w-full space-y-6">
                {FAQS.map((faq, idx) => (
                  <AccordionItem key={idx} value={`item-${idx}`} className="border bg-card px-8 rounded-3xl shadow-sm data-[state=open]:shadow-md transition-shadow">
                    <AccordionTrigger className="text-xl font-bold hover:no-underline py-8 text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed pb-8 text-lg">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-card border rounded-[3rem] p-10 md:p-14 shadow-2xl shadow-primary/5 h-fit sticky top-24">
              <h2 className="text-4xl font-display font-bold mb-4 tracking-tight">Let's Talk</h2>
              <p className="text-lg text-muted-foreground mb-10">Ready to start your project? Send us a message and we'll respond within 24 hours.</p>
              <form onSubmit={handleContactSubmit} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold tracking-wide uppercase text-muted-foreground block">Name</label>
                  <Input 
                    required 
                    placeholder="Your name" 
                    className="h-16 text-lg rounded-2xl bg-muted/50 border-transparent focus-visible:ring-primary focus-visible:border-primary px-6"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold tracking-wide uppercase text-muted-foreground block">Email</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="your@email.com" 
                    className="h-16 text-lg rounded-2xl bg-muted/50 border-transparent focus-visible:ring-primary focus-visible:border-primary px-6"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold tracking-wide uppercase text-muted-foreground block">Message</label>
                  <Textarea 
                    required 
                    placeholder="How can we help you?" 
                    className="min-h-[160px] text-lg rounded-2xl bg-muted/50 border-transparent focus-visible:ring-primary focus-visible:border-primary resize-none p-6"
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <Button type="submit" className="w-full h-16 text-xl rounded-2xl font-bold shadow-lg hover:shadow-xl transition-shadow">
                  Send Message
                </Button>
                <div className="text-center pt-8 border-t">
                  <a href="https://chat.whatsapp.com/KMGciQZFFlYABXeEu9iFeS" target="_blank" rel="noreferrer" className="text-primary font-bold text-lg hover:underline inline-flex items-center gap-3">
                    <Share2 size={24} /> Join our WhatsApp Community
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
