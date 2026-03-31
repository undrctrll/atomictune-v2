import { useState } from "react";
import logo from "@/assets/logo.png";
import { scrollTo } from "@/utils/scroll";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Loader2, Instagram, Twitter, Youtube, Github } from "lucide-react";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setIsSubscribing(true);
    try {
      const { error } = await supabase.from('newsletter_subscribers').insert([{ email }]);
      
      if (error) {
        if (error.code === '23505') {
          toast.info("You're already subscribed to our newsletter!");
        } else {
          throw error;
        }
      } else {
        toast.success("Thanks for subscribing to our newsletter!");
      }
      setEmail("");
    } catch (error: any) {
      toast.error("Failed to subscribe: " + error.message);
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt="AtomicTune" className="h-8" />
              <span className="font-display font-bold gradient-text">ATOMICTUNE</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Crafting cinematic experiences that inspire and entertain audiences worldwide.
            </p>
            <div className="flex gap-4 items-center text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform"><Instagram size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform"><Youtube size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors hover:scale-110 transform"><Github size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Quick Links</h4>
            {["#home", "#about", "#films", "#career", "#contact"].map((h) => (
              <button key={h} onClick={() => scrollTo(h)} className="block text-sm text-muted-foreground hover:text-primary transition-colors mb-2 capitalize">
                {h.replace("#", "")}
              </button>
            ))}
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Services</h4>
            {["Film Production", "Visual Effects", "Animation", "Post Production"].map((s) => (
              <p key={s} className="text-sm text-muted-foreground mb-2">{s}</p>
            ))}
          </div>
          <div>
            <h4 className="font-display font-semibold text-foreground mb-3">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-3">Stay updated with our latest releases.</p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-3 py-2 rounded-lg bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                disabled={isSubscribing}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-primary-foreground flex items-center justify-center min-w-[70px] disabled:opacity-70 disabled:cursor-not-allowed"
                style={{ background: "var(--gradient-blue)" }}
              >
                {isSubscribing ? <Loader2 size={16} className="animate-spin" /> : "Join"}
              </button>
            </form>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">© 2026 AtomicTune. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
