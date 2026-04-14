import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plane, ShieldAlert, Trophy, Zap } from "lucide-react";
import { toast } from "sonner";

type RoundState = "ready" | "flying" | "crashed" | "cashed";

function makeCrashPoint() {
  const random = Math.random();
  const value = 1 + Math.pow(random, 2.4) * 8;
  return Math.max(1.05, Number(value.toFixed(2)));
}

export default function Aviator() {
  const [credits, setCredits] = useState(1000);
  const [stake, setStake] = useState(50);
  const [multiplier, setMultiplier] = useState(1);
  const [crashPoint, setCrashPoint] = useState(makeCrashPoint());
  const [state, setState] = useState<RoundState>("ready");
  const [history, setHistory] = useState<number[]>([1.21, 2.04, 1.08, 3.46, 1.33, 1.97]);
  const intervalRef = useRef<number | null>(null);

  const potentialWin = useMemo(() => Math.floor(stake * multiplier), [stake, multiplier]);

  useEffect(() => {
    if (state !== "flying") return;
    intervalRef.current = window.setInterval(() => {
      setMultiplier((current) => {
        const next = Number((current + Math.max(0.01, current * 0.025)).toFixed(2));
        if (next >= crashPoint) {
          if (intervalRef.current) window.clearInterval(intervalRef.current);
          setState("crashed");
          setHistory((items) => [crashPoint, ...items].slice(0, 12));
          toast.error(`Crashed at ${crashPoint}x`);
          return crashPoint;
        }
        return next;
      });
    }, 90);

    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, [crashPoint, state]);

  const startRound = () => {
    if (stake <= 0) {
      toast.error("Enter a demo stake above zero.");
      return;
    }
    if (stake > credits) {
      toast.error("Not enough demo credits.");
      return;
    }
    setCredits((value) => value - stake);
    setMultiplier(1);
    setCrashPoint(makeCrashPoint());
    setState("flying");
  };

  const cashOut = () => {
    if (state !== "flying") return;
    if (intervalRef.current) window.clearInterval(intervalRef.current);
    setCredits((value) => value + potentialWin);
    setState("cashed");
    setHistory((items) => [multiplier, ...items].slice(0, 12));
    toast.success(`Cashed out ${potentialWin} demo credits at ${multiplier}x`);
  };

  const resetRound = () => {
    setState("ready");
    setMultiplier(1);
    setCrashPoint(makeCrashPoint());
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#06150d] text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mb-8 rounded-[2rem] border border-white/10 bg-white/5 p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <Badge className="mb-3 bg-emerald-500 text-white">Free-play demo</Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight">Social HK Aviator</h1>
            <p className="text-white/70 text-lg mt-3 max-w-3xl">
              A fast, beautiful crash-game style demo using entertainment credits only. No deposits, no withdrawals, and no real-money betting.
            </p>
          </div>
          <div className="rounded-3xl bg-emerald-400 text-emerald-950 p-6 min-w-[220px]">
            <div className="text-sm font-bold uppercase tracking-wider">Demo balance</div>
            <div className="text-4xl font-display font-bold">{credits.toLocaleString()}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          <Card className="xl:col-span-3 rounded-[2rem] border-white/10 bg-black/35 text-white overflow-hidden">
            <CardContent className="p-0">
              <div className="relative min-h-[520px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,197,94,0.22),transparent_55%),linear-gradient(135deg,rgba(250,204,21,0.18),transparent_40%)]" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-emerald-500/20 to-transparent" />
                <div className="absolute top-6 left-6 right-6 flex flex-wrap gap-2">
                  {history.map((item, index) => (
                    <span key={`${item}-${index}`} className={`rounded-full px-4 py-2 text-sm font-bold ${item < 1.5 ? "bg-red-500/80" : item < 3 ? "bg-yellow-400 text-black" : "bg-emerald-400 text-emerald-950"}`}>
                      {item.toFixed(2)}x
                    </span>
                  ))}
                </div>
                <div className="relative text-center">
                  <Plane className={`mx-auto mb-8 w-28 h-28 text-emerald-300 transition-transform duration-300 ${state === "flying" ? "translate-x-10 -translate-y-10 rotate-12 scale-110" : ""}`} />
                  <div className={`text-8xl md:text-9xl font-display font-black tracking-tighter ${state === "crashed" ? "text-red-400" : "text-white"}`}>
                    {multiplier.toFixed(2)}x
                  </div>
                  <div className="text-xl text-white/70 mt-4 font-medium">
                    {state === "ready" && "Place demo credits and launch."}
                    {state === "flying" && "Cash out before the flight ends."}
                    {state === "crashed" && "Round ended. Launch again."}
                    {state === "cashed" && "Cashed out successfully."}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white">
              <CardHeader>
                <CardTitle className="font-display text-3xl">Flight controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div>
                  <label className="text-sm text-white/70 font-bold uppercase">Demo stake</label>
                  <Input
                    type="number"
                    min={1}
                    value={stake}
                    disabled={state === "flying"}
                    onChange={(event) => setStake(Number(event.target.value))}
                    className="mt-2 h-14 rounded-2xl bg-black/30 border-white/10 text-white text-xl"
                  />
                </div>
                <div className="rounded-2xl bg-black/30 p-4">
                  <div className="text-white/60 text-sm">Potential demo return</div>
                  <div className="text-3xl font-display font-bold">{potentialWin.toLocaleString()}</div>
                </div>
                {state === "flying" ? (
                  <Button onClick={cashOut} className="w-full h-16 rounded-2xl bg-yellow-400 text-black hover:bg-yellow-300 text-xl font-bold">
                    Cash Out
                  </Button>
                ) : state === "ready" ? (
                  <Button onClick={startRound} className="w-full h-16 rounded-2xl bg-emerald-400 text-emerald-950 hover:bg-emerald-300 text-xl font-bold">
                    Launch Plane
                  </Button>
                ) : (
                  <Button onClick={resetRound} className="w-full h-16 rounded-2xl bg-emerald-400 text-emerald-950 hover:bg-emerald-300 text-xl font-bold">
                    New Round
                  </Button>
                )}
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] border-white/10 bg-white/10 text-white">
              <CardContent className="p-6 space-y-5">
                <div className="flex gap-3">
                  <ShieldAlert className="w-6 h-6 text-yellow-300 shrink-0" />
                  <p className="text-white/75">
                    This game is entertainment-only. It must not be used for real-money gambling, deposits, withdrawals, or financial promises.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Zap className="w-6 h-6 text-emerald-300 shrink-0" />
                  <p className="text-white/75">
                    Designed for mobile play with fast rounds, clear controls, and transparent demo-credit feedback.
                  </p>
                </div>
                <div className="flex gap-3">
                  <Trophy className="w-6 h-6 text-yellow-300 shrink-0" />
                  <p className="text-white/75">
                    Users can practice timing and risk decisions without risking real money.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}