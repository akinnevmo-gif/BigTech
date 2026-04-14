import { SignOutButton, useUser } from "@clerk/react";
import { Link } from "wouter";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Users, Settings, Radio, WalletCards, MessageSquare, Lock } from "lucide-react";

const ADMIN_EMAIL = "sokpahakinsaye@gmail.com";

export default function Admin() {
  const { isLoaded, isSignedIn, user } = useUser();
  const [demoCredits, setDemoCredits] = useState(2500);
  const [memberName, setMemberName] = useState("Demo Member");
  const [note, setNote] = useState("Manual review queue");

  const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase();
  const isAdmin = email === ADMIN_EMAIL;
  const reviewItems = useMemo(() => [
    "Approve or reject new content suggestions",
    "Feature live TV channels on the homepage",
    "Review incoming website project leads",
    "Adjust demo game credits for entertainment testing",
    "Update services, pricing, FAQs, and technology solutions"
  ], []);

  if (!isLoaded) {
    return <div className="pt-32 min-h-screen text-center text-muted-foreground">Loading admin access...</div>;
  }

  if (!isSignedIn) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-muted/20">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="rounded-[2rem] border shadow-2xl overflow-hidden">
            <CardHeader className="bg-primary text-primary-foreground p-10">
              <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
                <Lock className="w-8 h-8" />
              </div>
              <CardTitle className="text-4xl font-display">Admin signup required</CardTitle>
              <p className="text-primary-foreground/85 text-lg">
                Sign up or sign in with {ADMIN_EMAIL} to access the Social HK control room.
              </p>
            </CardHeader>
            <CardContent className="p-10 flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/sign-up">Admin Sign Up</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/sign-in">Admin Sign In</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-28 pb-20 min-h-screen bg-muted/20">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <Card className="rounded-[2rem] border shadow-xl p-10">
            <ShieldCheck className="w-16 h-16 mx-auto text-destructive mb-6" />
            <h1 className="text-4xl font-display font-bold mb-4">Access restricted</h1>
            <p className="text-muted-foreground text-lg mb-8">
              This dashboard is limited to {ADMIN_EMAIL}. You are signed in as {email}.
            </p>
            <SignOutButton>
              <Button variant="outline" className="rounded-full">Sign out</Button>
            </SignOutButton>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <Badge className="mb-4">Secure Admin</Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">Control Room</h1>
            <p className="text-xl text-muted-foreground mt-4 max-w-2xl">
              Manage the public site experience, leads, channel priorities, service offerings, and the free-play demo economy.
            </p>
          </div>
          <SignOutButton>
            <Button variant="outline" className="rounded-full">Sign out</Button>
          </SignOutButton>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-12">
          {[
            ["Members", "1,248", Users],
            ["Live channels", "50+", Radio],
            ["Open leads", "28", MessageSquare],
            ["Demo credits", demoCredits.toLocaleString(), WalletCards]
          ].map(([label, value, Icon]) => (
            <Card key={label as string} className="rounded-3xl border bg-card">
              <CardContent className="p-8">
                <Icon className="w-8 h-8 text-primary mb-6" />
                <div className="text-4xl font-display font-bold">{value as string}</div>
                <div className="text-muted-foreground font-medium mt-2">{label as string}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-2 rounded-[2rem] border shadow-xl">
            <CardHeader>
              <CardTitle className="font-display text-3xl">Admin actions</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reviewItems.map((item) => (
                <div key={item} className="rounded-2xl bg-muted/40 p-5 flex gap-4 items-start">
                  <Settings className="w-5 h-5 text-primary mt-1 shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] border shadow-xl">
            <CardHeader>
              <CardTitle className="font-display text-3xl">Demo credit control</CardTitle>
              <p className="text-muted-foreground">
                Entertainment-only credits for the Aviator demo. This is not real money.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input value={memberName} onChange={(event) => setMemberName(event.target.value)} />
              <Input value={note} onChange={(event) => setNote(event.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                <Button onClick={() => setDemoCredits((value) => value + 500)} className="rounded-xl">Add 500</Button>
                <Button onClick={() => setDemoCredits((value) => Math.max(0, value - 500))} variant="outline" className="rounded-xl">Deduct 500</Button>
              </div>
              <div className="rounded-2xl bg-primary/10 p-5 text-primary font-bold">
                {memberName}: {demoCredits.toLocaleString()} demo credits
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}