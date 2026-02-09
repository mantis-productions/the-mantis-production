import { Brain, Zap, Target } from "lucide-react";

export function About() {
  const features = [
    {
      icon: Brain,
      title: "AI Expertise",
      description: "Deep learning, neural networks, and advanced machine learning implementations"
    },
    {
      icon: Zap,
      title: "Rapid Development",
      description: "Agile approach to turn concepts into working prototypes quickly"
    },
    {
      icon: Target,
      title: "Focused Solutions",
      description: "Tailored AI applications that solve real-world problems"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-white mb-4">About Mantis Productions</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We're a forward-thinking AI development studio dedicated to creating intelligent solutions 
            that make an impact.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 hover:border-emerald-400/50 transition-colors"
            >
              <feature.icon className="w-12 h-12 text-emerald-400 mb-4" />
              <h3 className="text-white mb-2">{feature.title}</h3>
              <p className="text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
