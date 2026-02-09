import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "./ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-white mb-4">Let's Work Together</h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-12">
            Have an AI project in mind? Get in touch and let's discuss how we can bring your ideas to life.
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <Button variant="outline" className="bg-emerald-500 hover:bg-emerald-600 text-white"
              size="lg"
              onClick={() => window.location.href = 'mailto:mark@mantis.build'}>
              <Mail className="w-4 h-4 mr-2" />
              Email Us
            </Button>
             {/* 
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
              Schedule a Call
            </Button> */}
          </div>
           {/*
          <div className="flex justify-center gap-6">
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
              <Github className="w-6 h-6" />
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="#" className="text-slate-400 hover:text-emerald-400 transition-colors">
              <Twitter className="w-6 h-6" />
            </a>
          </div> */}
        </div>
      </div>
      <div className="mt-20 pt-8 border-t border-slate-800 text-center text-slate-500">
        <p>&copy; 2025 Mantis Productions. All rights reserved.</p>
      </div>
    </section>
  );
}
