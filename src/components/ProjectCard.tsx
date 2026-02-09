import { LucideIcon } from "lucide-react";
import { Badge } from "./ui/badge";
import { MessageSquare, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  tags: string[];
  gradient: string;
  chatbot?: boolean;
  chatbotUrl?: string;
  link?: string;
  onChatOpen?: (url: string) => void;
}

export function ProjectCard({
  title,
  description,
  icon: Icon,
  tags,
  gradient,
  chatbot = false,
  chatbotUrl,
  link,
  onChatOpen,
}: ProjectCardProps) {
  
  const handleClick = (e: React.MouseEvent) => {
    console.log('Card clicked!', {
      chatbot,
      chatbotUrl,
      link,
      hasOnChatOpen: !!onChatOpen
    });
    
    e.stopPropagation();
    
    if (chatbot && chatbotUrl && onChatOpen) {
      console.log('Opening chatbot with URL:', chatbotUrl);
      onChatOpen(chatbotUrl);
    } else if (link) {
      console.log('Opening link:', link);
      window.open(link, '_blank');
    } else {
      console.log('No action available');
    }
  };

  return (
    <div 
      className="group relative bg-slate-900 border border-slate-800 rounded-lg p-6 hover:border-emerald-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-emerald-400/10 cursor-pointer"
      onClick={handleClick}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <div className="relative">
        <div className="bg-slate-800/50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-400/10 transition-colors">
          <Icon className="w-6 h-6 text-emerald-400" />
        </div>
        <h3 className="text-white mb-3">{title}</h3>
        <p className="text-slate-400 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="bg-slate-800/50 text-slate-300 hover:bg-slate-700/50"
            >
              {tag}
            </Badge>
          ))}
        </div>
        
        {/* Call to Action */}
        <div className="flex items-center text-emerald-400 group-hover:text-emerald-300 transition-colors mt-4 pointer-events-none">
          {chatbot ? (
            <>
              <MessageSquare className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Try Demo</span>
            </>
          ) : link ? (
            <>
              {/* <span className="text-sm font-medium">View Project</span> */}
              <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;