import {
  ArrowRight,
  Brain,
  Cpu,
  Zap,
  Sparkles,
} from "lucide-react";
import { Button } from "./ui/button";
import mantisLogo from "figma:asset/ba8daf97839d371c55447feac20ed174fb6d2e9c.png";

export function Hero() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-28 md:pt-20 pb-12 md:pb-6 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-[600px] md:min-h-0"
    >
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/20 via-slate-950 to-teal-950/20" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/5 to-transparent" />

      {/* Green swooshes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* Large swoosh from top left */}
        <div className="absolute top-0 left-0 w-[800px] h-[400px] opacity-60">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/60 via-emerald-400/40 to-transparent rounded-[100%] blur-[100px] transform -translate-x-1/4 -translate-y-1/4 rotate-12" />
        </div>

        {/* Medium swoosh from right */}
        <div className="absolute top-1/4 right-0 w-[600px] h-[300px] opacity-50">
          <div className="absolute inset-0 bg-gradient-to-bl from-teal-400/60 via-emerald-500/40 to-transparent rounded-[100%] blur-[80px] transform translate-x-1/4 -rotate-12" />
        </div>

        {/* Small swoosh bottom left */}
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[250px] opacity-50">
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-400/50 via-teal-400/40 to-transparent rounded-[100%] blur-[80px] transform -translate-y-1/4 rotate-6" />
        </div>

        {/* Accent swoosh center */}
        <div className="absolute top-1/2 left-1/2 w-[700px] h-[350px] opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-300/50 via-teal-300/40 to-transparent rounded-[100%] blur-[120px] transform -translate-x-1/2 -translate-y-1/2" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-400/10 border border-emerald-400/20 rounded-full">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span className="text-emerald-400">
                AI Innovation Studio
              </span>
            </div>

            <h1 className="text-white max-w-xl mx-auto lg:mx-0">
              Building the Future with{" "}
              <span className="text-emerald-400">
                Artificial Intelligence
              </span>
            </h1>

            <p className="text-slate-400 max-w-xl mx-auto lg:mx-0">
              Mantis Productions specializes in creating
              cutting-edge AI solutions that transform ideas
              into reality. Explore our portfolio of innovative
              projects pushing the boundaries of what's
              possible.
            </p>

            <Button
              onClick={scrollToProjects}
              className="bg-emerald-500 hover:bg-emerald-600 text-white"
              size="lg"
            >
              View Our Projects
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>

          {/* Right side - Visual elements */}
          <div className="relative h-64 md:h-96 lg:h-auto">
            {/* Main mantis logo - large and centered */}
            <div className="relative z-20 flex justify-center mb-8 mt-0 lg:mt-24">
              <div className="relative">
                <img
                  src={mantisLogo}
                  alt="Mantis"
                  className="w-48 h-48 md:w-64 md:h-64 object-contain drop-shadow-[0_0_60px_rgba(52,211,153,0.4)] scale-x-[-1]"
                />
                {/* Glow effect behind logo */}
                <div className="absolute inset-0 blur-3xl bg-emerald-500/20 animate-pulse" />
              </div>
            </div>

            {/* Floating AI elements around the logo */}
            <div className="absolute top-12 md:top-24 right-12 md:right-48 animate-float">
              <div className="p-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm">
                <Brain className="w-6 h-6 text-emerald-400" />
              </div>
            </div>

            <div className="absolute bottom-8 md:bottom-20 left-4 md:left-10 animate-float-delayed">
              <div className="p-3 rounded-full bg-teal-500/10 border border-teal-500/30 backdrop-blur-sm">
                <Cpu className="w-6 h-6 text-teal-400" />
              </div>
            </div>

            <div className="absolute top-20 md:top-32 left-0 animate-float-slow">
              <div className="p-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 backdrop-blur-sm">
                <Zap className="w-6 h-6 text-emerald-400" />
              </div>
            </div>

            {/* Tech grid pattern overlay */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `linear-gradient(rgba(52, 211, 153, 0.1) 1px, transparent 1px),
                                    linear-gradient(90deg, rgba(52, 211, 153, 0.1) 1px, transparent 1px)`,
                backgroundSize: "50px 50px",
              }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
}