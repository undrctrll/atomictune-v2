import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, LogOut, User as UserIcon } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
import LoginDialog from "./LoginDialog";
import { navLinks } from "@/data";
import { scrollTo } from "@/utils/scroll";
import { supabase } from "@/lib/supabase";
import { useTheme } from "./ThemeProvider";
import { Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isChecking, setIsChecking] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Cek session awal saat komponen dimuat
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      setIsChecking(false);
    });

    // Dengarkan perubahan login/logout dari komponen lain
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const renderAuthButton = () => {
    if (isChecking) {
      return <div className="w-20 h-9 bg-secondary animate-pulse rounded-lg" />;
    }

    if (!user) {
      return <LoginDialog />;
    }

    const initials = user?.user_metadata?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U";
    const avatarImg = user?.user_metadata?.avatar_url || "";

    return (
      <DropdownMenu>
        <DropdownMenuTrigger className="outline-none">
          <Avatar className="h-9 w-9 border border-border cursor-pointer transition-transform hover:scale-105">
            <AvatarImage src={avatarImg} className="object-cover" />
            <AvatarFallback className="bg-primary/20 text-primary font-bold text-sm">
              {initials}
            </AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56 glass glass-effect border-border z-[9999]">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none text-foreground">
                {user?.user_metadata?.full_name || "Atomic User"}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user?.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-border" />
          <DropdownMenuItem asChild className="cursor-pointer text-muted-foreground focus:text-foreground focus:bg-secondary/50">
            <Link to="/profile">
              <UserIcon className="mr-2 h-4 w-4" />
              <span>Profile Studio</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator className="bg-border" />
          <DropdownMenuItem
            className="cursor-pointer text-destructive focus:text-destructive focus:bg-destructive/10"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  };

  const handleNav = (href: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/" + href);
      setTimeout(() => {
        scrollTo(href);
      }, 100);
    } else {
      scrollTo(href);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Berhasil keluar dari akun");
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-card/80 backdrop-blur-xl border-b border-border shadow-sm" : "bg-transparent py-2"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-3 px-4">
        <button onClick={() => handleNav("#home")} className="flex items-center gap-2">
          <img src={logo} alt="AtomicTune" className="h-10 w-auto" />
          <span className="font-display font-bold text-lg gradient-text hidden sm:inline">ATOMICTUNE</span>
        </button>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <button
              key={l.href}
              onClick={() => handleNav(l.href)}
              className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {renderAuthButton()}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden glass border-t border-border"
        >
          <div className="flex flex-col gap-3 p-4">
            {navLinks.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors text-left"
              >
                {l.label}
              </button>
            ))}
            <div className="flex items-center justify-between py-2 mt-2 border-t border-border">
              <span className="text-sm text-foreground">Theme</span>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full text-muted-foreground bg-secondary hover:text-foreground transition-colors"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
            {renderAuthButton()}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
