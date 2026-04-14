import { CORE_STREAMS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function LiveStreams() {
  return (
    <div className="pt-24 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight">Live Streams</h1>
          <p className="text-xl text-muted-foreground">Experience the world in real-time. Curated broadcasts from SAS Tech Inc and global networks.</p>
        </div>

        {/* Core Streams */}
        <section className="mb-20">
          <h2 className="text-3xl font-display font-bold mb-8 pb-4 border-b">Featured Broadcasts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {CORE_STREAMS.map((id) => (
              <div key={id} className="rounded-2xl overflow-hidden shadow-lg border bg-card aspect-video group">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${id}?autoplay=0&controls=1`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full transition-transform duration-500 group-hover:scale-[1.02]"
                ></iframe>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] bg-primary text-primary-foreground p-10 md:p-14">
          <h2 className="text-4xl font-display font-bold mb-4">Need more channels?</h2>
          <p className="text-primary-foreground/85 text-xl mb-8 max-w-2xl">
            Open the legal public TV directory for 50+ official non-YouTube channel sources.
          </p>
          <Button asChild size="lg" variant="secondary" className="rounded-full">
            <Link href="/legal-tv">View Legal TV Channels</Link>
          </Button>
        </section>
      </div>
    </div>
  );
}
