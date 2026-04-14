import { LEGAL_TV_CHANNELS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Radio } from "lucide-react";

export default function LegalTV() {
  const categories = Array.from(new Set(LEGAL_TV_CHANNELS.map((channel) => channel.category)));

  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mb-14">
          <Badge className="mb-5">Legal public TV</Badge>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-6">50+ Free TV Channels</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A curated directory of free, public, and official TV sources outside YouTube. Channels open from their official providers so viewers get the most reliable available stream.
          </p>
        </div>

        {categories.map((category) => (
          <section key={category} className="mb-16">
            <div className="flex items-center gap-4 mb-6 pb-4 border-b">
              <Radio className="text-primary" />
              <h2 className="text-3xl font-display font-bold">{category}</h2>
              <Badge variant="outline">{LEGAL_TV_CHANNELS.filter((channel) => channel.category === category).length} channels</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {LEGAL_TV_CHANNELS.filter((channel) => channel.category === category).map((channel) => (
                <Card key={channel.name} className="rounded-3xl border bg-card hover:border-primary/50 transition-colors">
                  <CardContent className="p-6 flex items-center justify-between gap-5">
                    <div>
                      <h3 className="text-xl font-display font-bold">{channel.name}</h3>
                      <p className="text-muted-foreground text-sm mt-1">Official public source</p>
                    </div>
                    <Button asChild size="sm" className="rounded-full shrink-0">
                      <a href={channel.url} target="_blank" rel="noreferrer">
                        Watch <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}