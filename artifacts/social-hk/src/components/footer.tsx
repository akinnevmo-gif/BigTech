import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="font-display font-bold text-2xl tracking-tighter text-primary">
                SOCIAL<span className="text-background">HK</span>
              </span>
            </Link>
            <p className="text-background/70 max-w-sm">
              SAS Tech Inc's flagship digital hub. We build the future of the web from Liberia to the world.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-display">Explore</h4>
            <ul className="space-y-2 flex flex-col">
              <Link href="/live-streams" className="text-background/70 hover:text-primary transition-colors">Live Streams</Link>
              <Link href="/entertainment" className="text-background/70 hover:text-primary transition-colors">Entertainment</Link>
              <Link href="/tutorials" className="text-background/70 hover:text-primary transition-colors">Tutorials</Link>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 font-display">Company</h4>
            <ul className="space-y-2 flex flex-col">
              <Link href="/services" className="text-background/70 hover:text-primary transition-colors">Services</Link>
              <Link href="/contact" className="text-background/70 hover:text-primary transition-colors">Contact</Link>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-background/20 text-center text-sm text-background/50">
          <p>&copy; {new Date().getFullYear()} SAS Tech Inc, Liberia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
