import { PUBLIC_ENTERTAINMENT } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Film } from "lucide-react";

export default function Entertainment() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">Entertainment Hub</h1>
          <p className="text-xl text-muted-foreground">Enjoy a massive collection of free and public domain movies, shows, and entertainment curated by SAS Tech Inc.</p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-display font-bold mb-8 pb-4 border-b border-border/50">Verified Free Entertainment Libraries</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PUBLIC_ENTERTAINMENT.map((item) => (
              <Card key={item.title} className="rounded-3xl border bg-card hover:border-primary/50 transition-colors">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                    <Film className="w-7 h-7" />
                  </div>
                  <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-2">{item.category}</p>
                  <h3 className="text-2xl font-display font-bold mb-5">{item.title}</h3>
                  <Button asChild className="rounded-full">
                    <a href={item.url} target="_blank" rel="noreferrer">
                      Open Library <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
