import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { MapPin, Mail, Phone, Share2, Building } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! A representative from SAS Tech Inc will contact you shortly.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight">Get in Touch</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Ready to start your next big project? Partner with SAS Tech Inc to bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 bg-card rounded-[2.5rem] border shadow-2xl overflow-hidden">
          {/* Contact Info Sidebar */}
          <div className="lg:col-span-2 bg-primary text-primary-foreground p-12 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/hero.png')] opacity-10 mix-blend-overlay object-cover pointer-events-none" />
            
            <div className="relative z-10 space-y-12">
              <div>
                <h3 className="text-3xl font-display font-bold mb-2">Contact Info</h3>
                <p className="text-primary-foreground/80 text-lg">Reach out directly or fill out the form.</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Building className="w-6 h-6 mt-1 text-primary-foreground/70" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Company</h4>
                    <p className="text-primary-foreground/80">SAS Tech Inc.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 mt-1 text-primary-foreground/70" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Location</h4>
                    <p className="text-primary-foreground/80">Monrovia, Liberia<br />West Africa</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 mt-1 text-primary-foreground/70" />
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-primary-foreground/80">contact@sastechinc.lr</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 pt-12 mt-12 border-t border-primary-foreground/20">
              <h4 className="font-bold mb-4">Join our Community</h4>
              <a 
                href="https://chat.whatsapp.com/KMGciQZFFlYABXeEu9iFeS" 
                target="_blank" 
                rel="noreferrer" 
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-white/90 transition-colors shadow-lg"
              >
                <Share2 size={18} /> Join WhatsApp Group
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-12">
            <h3 className="text-3xl font-display font-bold mb-8">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Your Name</label>
                  <Input 
                    required 
                    placeholder="John Doe" 
                    className="h-14 rounded-xl bg-muted/50 border-transparent focus-visible:ring-primary"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold">Email Address</label>
                  <Input 
                    type="email" 
                    required 
                    placeholder="john@example.com" 
                    className="h-14 rounded-xl bg-muted/50 border-transparent focus-visible:ring-primary"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold">Subject</label>
                <Input 
                  required 
                  placeholder="Web Development Project" 
                  className="h-14 rounded-xl bg-muted/50 border-transparent focus-visible:ring-primary"
                  value={formData.subject}
                  onChange={e => setFormData({...formData, subject: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-semibold">Message</label>
                <Textarea 
                  required 
                  placeholder="Tell us about your project or inquiry..." 
                  className="min-h-[160px] rounded-xl bg-muted/50 border-transparent focus-visible:ring-primary resize-none p-4"
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                />
              </div>
              
              <Button type="submit" className="w-full md:w-auto h-14 px-10 text-lg rounded-xl font-bold">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
