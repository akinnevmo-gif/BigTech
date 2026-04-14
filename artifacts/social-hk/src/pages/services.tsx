import { SERVICES, TECH_SOLUTIONS } from "@/lib/data";
import { MonitorPlay, AppWindow, Smartphone, TrendingUp, Share2, Server } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const iconMap: Record<string, any> = {
    Globe: MonitorPlay,
    AppWindow: AppWindow,
    Smartphone: Smartphone,
    TrendingUp: TrendingUp,
    Share2: Share2,
    Server: Server,
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">Our Expertise</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            SAS Tech Inc provides end-to-end technology solutions. We combine elegant design with robust engineering to build digital products that scale.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-20 max-w-6xl mx-auto">
          {SERVICES.map((service, idx) => {
            const Icon = iconMap[service.icon] || MonitorPlay;
            const isEven = idx % 2 === 0;

            return (
              <div key={idx} className={`flex flex-col gap-10 items-center ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="w-full md:w-1/2">
                  <div className="rounded-3xl overflow-hidden shadow-2xl border aspect-[4/3] group relative">
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply z-10 group-hover:opacity-0 transition-opacity duration-500" />
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
                
                <div className="w-full md:w-1/2 space-y-6 px-4 md:px-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <Icon size={32} />
                  </div>
                  <h2 className="text-4xl font-display font-bold tracking-tight">{service.title}</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">{service.description}</p>
                  <ul className="space-y-3 pt-4">
                    <li className="flex items-center gap-3 text-foreground font-medium">
                      <div className="w-2 h-2 rounded-full bg-primary" /> Strategy & Planning
                    </li>
                    <li className="flex items-center gap-3 text-foreground font-medium">
                      <div className="w-2 h-2 rounded-full bg-primary" /> Custom Implementation
                    </li>
                    <li className="flex items-center gap-3 text-foreground font-medium">
                      <div className="w-2 h-2 rounded-full bg-primary" /> Optimization & Launch
                    </li>
                  </ul>
                  <div className="pt-6">
                    <Button size="lg" className="rounded-full h-14 px-8 text-lg" asChild>
                      <Link href="/contact">Request a Quote</Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <section className="mt-24 rounded-[2.5rem] bg-muted/30 border p-8 md:p-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">50+ Technology Solutions</h2>
          <p className="text-muted-foreground text-xl mb-8 max-w-3xl">
            SAS Tech Inc can support businesses, schools, churches, NGOs, creators, and startups with a wide range of digital products.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {TECH_SOLUTIONS.map((solution) => (
              <div key={solution} className="rounded-2xl bg-background border px-5 py-4 font-medium">
                {solution}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
