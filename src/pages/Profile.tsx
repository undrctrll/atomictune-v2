import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Settings, Film, Heart, Shield, LogOut, Database, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import FilmsManager from "@/components/admin/FilmsManager";

const Profile = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("overview");

    const { watchlist, count, removeFromWatchlist } = useWatchlist();
    const [watchlistFilms, setWatchlistFilms] = useState<any[]>([]);

    // State untuk fitur Edit Profile
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [editName, setEditName] = useState("");
    const [editAvatarUrl, setEditAvatarUrl] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editPassword, setEditPassword] = useState("");
    const [isSavingProfile, setIsSavingProfile] = useState(false);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                navigate("/");
            } else {
                setUser(session.user);
            }
            setIsLoading(false);
        };
        checkUser();
    }, [navigate]);

    // Fetch watchlist films when tab is active or watchlist array changes
    useEffect(() => {
        const fetchWatchlistFilms = async () => {
            if (watchlist.length === 0) {
                setWatchlistFilms([]);
                return;
            }
            
            // Try matching by ID first (UUID format), then by title for older entries
            const { data, error } = await supabase
                .from('films')
                .select('*')
                .or(`id.in.(${watchlist.filter(w => w.includes('-')).map(id => `"${id}"`).join(',') || '"00000000-0000-0000-0000-000000000000"'}),title.in.(${watchlist.filter(w => !w.includes('-')).map(t => `"${t}"`).join(',') || '""'})`);
                
            if (!error && data) {
                setWatchlistFilms(data);
            }
        };

        fetchWatchlistFilms();
    }, [watchlist]);

    if (isLoading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    const initials = user?.user_metadata?.full_name?.charAt(0)?.toUpperCase() || user?.email?.charAt(0)?.toUpperCase() || "U";
    const fullName = user?.user_metadata?.full_name || "Atomic User";
    const avatarUrl = user?.user_metadata?.avatar_url || "";

    // Hardcoded Admin email as a proof-of-concept
    const isAdmin = user?.email === "admin@atomictune.com" || user?.email === "admin@gmail.com";

    const handleOpenEditProfile = () => {
        setEditName(user?.user_metadata?.full_name || "");
        setEditAvatarUrl(user?.user_metadata?.avatar_url || "");
        setEditEmail(user?.email || "");
        setEditPassword("");
        setIsEditingProfile(true);
    };

    const handleSaveProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSavingProfile(true);

        const updates: any = {};
        if (editEmail && editEmail !== user?.email) updates.email = editEmail;
        if (editPassword) updates.password = editPassword;

        const { data, error } = await supabase.auth.updateUser({
            ...updates,
            data: { full_name: editName, avatar_url: editAvatarUrl }
        });

        if (error) {
            toast.error("Gagal mengupdate profil: " + error.message);
        } else {
            toast.success("Profil berhasil diperbarui!");
            if (data?.user) setUser(data.user);
            setIsEditingProfile(false);
        }
        setIsSavingProfile(false);
    };

    return (
        <div className="min-h-screen bg-background selection:bg-primary/30">
            <Navbar />

            <main className="container mx-auto px-4 pt-32 pb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-5xl mx-auto"
                >
                    <div className="flex items-center gap-4 mb-8">
                        <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                            Profile <span className="gradient-text">Studio</span>
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        {/* Sidebar Profile Card */}
                        <div className="md:col-span-4 space-y-6">
                            <motion.div
                                className="glass rounded-2xl p-6 border border-border/50 text-center relative overflow-hidden"
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent pointer-events-none"></div>

                                <div className="w-24 h-24 mx-auto rounded-full glass flex items-center justify-center text-3xl font-bold text-primary mb-4 border-2 border-primary/20 relative z-10 shadow-lg shadow-primary/20 overflow-hidden">
                                    {avatarUrl ? (
                                        <img src={avatarUrl} alt={fullName} className="w-full h-full object-cover" />
                                    ) : (
                                        initials
                                    )}
                                </div>

                                <h2 className="text-xl font-bold text-foreground relative z-10">{fullName}</h2>
                                <p className="text-muted-foreground text-sm mb-6 flex items-center justify-center gap-2 relative z-10">
                                    <Mail size={14} /> {user?.email}
                                </p>

                                <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
                                    <DialogTrigger asChild>
                                        <Button onClick={handleOpenEditProfile} className="w-full bg-primary/10 text-primary hover:bg-primary/20 border justify-start border-primary/20 relative z-10">
                                            <Settings size={16} className="mr-2" />
                                            Edit Profile
                                        </Button>
                                    </DialogTrigger>
                                    <DialogContent className="glass sm:max-w-[425px] z-[9999]">
                                        <DialogHeader>
                                            <DialogTitle>Edit Profile Studio</DialogTitle>
                                        </DialogHeader>
                                        <form onSubmit={handleSaveProfile} className="space-y-4 mt-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-foreground">Foto Profil (URL Gambar)</label>
                                                <Input
                                                    value={editAvatarUrl}
                                                    onChange={(e) => setEditAvatarUrl(e.target.value)}
                                                    className="bg-secondary border-border focus-visible:ring-primary"
                                                    placeholder="https://..."
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-foreground">Nama Lengkap</label>
                                                <Input
                                                    required
                                                    value={editName}
                                                    onChange={(e) => setEditName(e.target.value)}
                                                    className="bg-secondary border-border focus-visible:ring-primary"
                                                    placeholder="Nama Lengkap Anda"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-foreground">Alamat Email</label>
                                                <Input
                                                    required
                                                    type="email"
                                                    value={editEmail}
                                                    onChange={(e) => setEditEmail(e.target.value)}
                                                    className="bg-secondary border-border focus-visible:ring-primary"
                                                    placeholder="email@contoh.com"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-foreground">Password Baru (Opsional)</label>
                                                <Input
                                                    type="password"
                                                    value={editPassword}
                                                    onChange={(e) => setEditPassword(e.target.value)}
                                                    className="bg-secondary border-border focus-visible:ring-primary"
                                                    placeholder="Kosongkan jika tidak ingin diubah"
                                                />
                                            </div>
                                            <Button type="submit" disabled={isSavingProfile} className="w-full">
                                                {isSavingProfile && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                                Simpan Perubahan
                                            </Button>
                                        </form>
                                    </DialogContent>
                                </Dialog>
                            </motion.div>

                            {/* Navigation Menu */}
                            <div className="glass rounded-2xl p-4 border border-border/50">
                                <nav className="space-y-1">
                                    <Button
                                        variant="ghost"
                                        onClick={() => setActiveTab("overview")}
                                        className={`w-full justify-start ${activeTab === "overview" ? "bg-secondary/50 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                                    >
                                        <User size={18} className="mr-3" />
                                        Account Overview
                                    </Button>
                                    <Button 
                                        variant="ghost" 
                                        onClick={() => setActiveTab("watchlist")}
                                        className={`w-full justify-start ${activeTab === "watchlist" ? "bg-secondary/50 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                                    >
                                        <Film size={18} className="mr-3" />
                                        My Watchlist
                                    </Button>

                                    {isAdmin && (
                                        <Button
                                            variant="ghost"
                                            onClick={() => setActiveTab("admin-films")}
                                            className={`w-full justify-start ${activeTab === "admin-films" ? "bg-primary/20 text-primary border border-primary/20" : "text-muted-foreground hover:text-primary"}`}
                                        >
                                            <Database size={18} className="mr-3" />
                                            Manage Films (Admin)
                                        </Button>
                                    )}

                                    <Button 
                                        variant="ghost" 
                                        onClick={() => setActiveTab("security")}
                                        className={`w-full justify-start ${activeTab === "security" ? "bg-secondary/50 text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                                    >
                                        <Shield size={18} className="mr-3" />
                                        Security
                                    </Button>
                                </nav>
                            </div>
                        </div>

                        {/* Main Content Area */}
                        <div className="md:col-span-8 space-y-6">
                            {activeTab === "overview" && (
                                <>
                                    {/* Stats / Info */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="glass rounded-2xl p-6 border border-border/50">
                                            <h3 className="text-sm font-medium text-muted-foreground mb-1">Membership Status</h3>
                                            <div className="flex items-end gap-2">
                                                <span className="text-2xl font-bold gradient-text">{isAdmin ? "Admin Member" : "Basic Member"}</span>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">Member since {new Date(user?.created_at || Date.now()).toLocaleDateString()}</p>
                                        </div>

                                        <div className="glass rounded-2xl p-6 border border-border/50">
                                            <h3 className="text-sm font-medium text-muted-foreground mb-1">Watchlist</h3>
                                            <div className="flex items-end gap-2">
                                                <span className="text-2xl font-bold text-foreground">{count}</span>
                                                <span className="text-sm text-muted-foreground mb-1">Titles</span>
                                            </div>
                                            <p 
                                                className="text-xs text-primary mt-2 flex items-center cursor-pointer hover:underline"
                                                onClick={() => count > 0 ? setActiveTab("watchlist") : navigate('/#films')}
                                            >
                                                {count > 0 ? "View your list" : "Explore films"} <Film size={12} className="ml-1" />
                                            </p>
                                        </div>
                                    </div>

                                    {/* Recent Activity */}
                                    <div className="glass rounded-2xl p-6 border border-border/50">
                                        <h3 className="text-lg font-bold text-foreground mb-4 border-b border-border/50 pb-2">Recent Activity</h3>
                                        {count > 0 && watchlistFilms.length > 0 ? (
                                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                                {watchlistFilms.slice(0, 4).map(film => (
                                                    <div key={film.id} className="cursor-pointer" onClick={() => navigate('/#films')}>
                                                        <img src={film.poster} alt={film.title} className="w-full aspect-[2/3] object-cover rounded-xl border border-border hover:border-primary/50 transition-colors" />
                                                        <h4 className="text-xs font-medium mt-2 truncate text-muted-foreground">{film.title}</h4>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4 text-muted-foreground">
                                                    <Film size={24} />
                                                </div>
                                                <h4 className="text-foreground font-medium mb-1">No recent activity</h4>
                                                <p className="text-sm text-muted-foreground max-w-sm">
                                                    You haven't added any films to your list yet. Start exploring our studio collections!
                                                </p>
                                                <Button className="mt-6" onClick={() => navigate('/#films')}>
                                                    Discover Films
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </>
                            )}

                            {activeTab === "watchlist" && (
                                <div className="glass rounded-2xl p-6 border border-border/50">
                                    <h3 className="text-xl font-bold text-foreground mb-6 flex items-center border-b border-border/50 pb-4">
                                        <Film className="mr-3 text-primary" size={24} /> 
                                        My Watchlist
                                    </h3>
                                    
                                    {watchlistFilms.length > 0 ? (
                                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                                            {watchlistFilms.map(film => (
                                                <div key={film.id} className="relative group">
                                                    <div className="rounded-xl overflow-hidden border border-border cursor-pointer relative">
                                                        <img src={film.poster} alt={film.title} className="w-full aspect-[2/3] object-cover" />
                                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                                                            <Button 
                                                                variant="destructive" 
                                                                size="sm" 
                                                                className="w-full mt-2"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    removeFromWatchlist(film.id || film.title);
                                                                    toast.success("Removed from watchlist");
                                                                }}
                                                            >
                                                                Remove
                                                            </Button>
                                                        </div>
                                                    </div>
                                                    <h4 className="text-sm font-semibold mt-2 truncate text-foreground">{film.title}</h4>
                                                    <p className="text-xs text-muted-foreground truncate">{film.genre}</p>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-16">
                                            <p className="text-muted-foreground mb-4">Your watchlist is currently empty.</p>
                                            <Button onClick={() => navigate('/#films')}>Go to Films Collection</Button>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === "security" && (
                                <div className="glass rounded-2xl p-6 border border-border/50">
                                    <h3 className="text-xl font-bold text-foreground mb-6 flex items-center border-b border-border/50 pb-4">
                                        <Shield className="mr-3 text-primary" size={24} /> 
                                        Security Settings
                                    </h3>
                                    <form onSubmit={handleSaveProfile} className="max-w-md space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-muted-foreground">Update Password</label>
                                            <Input
                                                type="password"
                                                value={editPassword}
                                                onChange={(e) => setEditPassword(e.target.value)}
                                                className="bg-secondary border-border focus-visible:ring-primary"
                                                placeholder="Enter new password"
                                            />
                                        </div>
                                        <Button type="submit" disabled={isSavingProfile || !editPassword}>
                                            {isSavingProfile && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                            Update Password
                                        </Button>
                                    </form>
                                    
                                    <div className="mt-8 pt-6 border-t border-border/50">
                                        <h4 className="text-sm font-medium text-foreground mb-2">Connected Sessions</h4>
                                        <p className="text-sm text-muted-foreground mb-4">Manage the devices that are currently logged into your account.</p>
                                        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 border border-border">
                                            <div>
                                                <p className="text-sm font-medium text-foreground">Current Session</p>
                                                <p className="text-xs text-muted-foreground capitalize">{navigator.platform} - {new Date().toLocaleDateString()}</p>
                                            </div>
                                            <span className="text-xs font-semibold px-2 py-1 rounded bg-green-500/20 text-green-500">Active</span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === "admin-films" && isAdmin && (
                                <div className="glass rounded-2xl p-6 border border-border/50">
                                    <FilmsManager />
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </main>
        </div>
    );
};

export default Profile;
