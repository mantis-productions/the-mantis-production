import { MessageSquare, Image, Bot, Mail, TrendingUp, Zap } from "lucide-react";
import ProjectCard from "./ProjectCard";
import { useState } from "react";
import ChatWindow from "./ChatWindow.tsx";

export function Projects() {
  console.log('🏗️ Projects component mounted');
  
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatbotUrl, setChatbotUrl] = useState('');

  const handleChatOpen = (url: string) => {
       console.log('🚀 handleChatOpen called with:', url);

    setChatbotUrl(url);
    setIsChatOpen(true);
  };

  const projects = [
    {
      title: "AI Customer Support Chatbot",
      description: "Custom chatbot that answers customer questions about your products and services 24/7. Built with Claude API and deployed to your website in days, not months.",
      icon: MessageSquare,
      tags: ["Claude API", "JavaScript", "Netlify"],
      gradient: "from-blue-500/20 to-cyan-500/20",
      chatbot: true,
      chatbotUrl: "https://docuware-chatbot.netlify.app"
    },
    {
      title: "AI Content Writing Assistant",
      description: "Generate blog posts, product descriptions, email campaigns, and social media content in seconds. Perfect for small businesses that need consistent content.",
      icon: Image,
      tags: ["Claude AI", "Custom Prompts", "Web Interface"],
      gradient: "from-purple-500/20 to-pink-500/20",
      
    },
    {
      title: "Business Workflow Automation",
      description: "Connect your apps and automate repetitive tasks - like moving data between systems, sending follow-up emails, or updating spreadsheets.",
      icon: Bot,
      tags: ["n8n", "API Integrations", "Webhooks"],
      gradient: "from-orange-500/20 to-red-500/20"
    },
    {
      title: "HubSpot AI Enhancement",
      description: "Add AI-powered features to your HubSpot website - smart contact forms, content personalization, and automated responses.",
      icon: Zap,
      tags: ["HubSpot CMS", "Claude API", "Custom Modules"],
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "SEO Content Strategy with AI",
      description: "AI-assisted keyword research, content gap analysis, and automated content briefs. Get data-driven recommendations for what to create.",
      icon: TrendingUp,
      tags: ["Claude AI", "SEO Tools", "Content Analysis"],
      gradient: "from-cyan-500/20 to-blue-500/20"
    },
    {
      title: "Email Campaign Generator",
      description: "Create personalized email sequences for different customer segments automatically. From welcome emails to re-engagement campaigns.",
      icon: Mail,
      tags: ["Claude API", "Email Platforms", "Custom Templates"],
      gradient: "from-yellow-500/20 to-orange-500/20"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-slate-400 max-w-2xl mx-auto">Our AI Projects</h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              icon={project.icon}
              tags={project.tags}
              gradient={project.gradient}
              chatbot={project.chatbot}
              chatbotUrl={project.chatbotUrl}
              link={project.link}
              onChatOpen={handleChatOpen}
            />
          ))}
        </div>
      </div>

      {/* Chat Window */}
      {isChatOpen && (
        <ChatWindow 
          chatbotUrl={chatbotUrl}
          isOpen={isChatOpen}
          onClose={() => setIsChatOpen(false)}
        />
      )}
    </section>
  );
}

export default Projects;