import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, Loader2 } from "lucide-react";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export interface FilmData {
    id?: string;
    title: string;
    genre: string;
    rating: number;
    description: string;
    poster: string;
    trailer_url?: string;
}

const emptyFilm: FilmData = {
    title: "",
    genre: "",
    rating: 0,
    description: "",
    poster: "",
    trailer_url: "",
};

const FilmsManager = () => {
    const [films, setFilms] = useState<FilmData[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    // State for form
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState<FilmData>(emptyFilm);

    const fetchFilms = async () => {
        setIsLoading(true);
        const { data, error } = await supabase
            .from("films")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            toast.error("Gagal mengambil data film: " + error.message);
        } else {
            setFilms(data || []);
        }
        setIsLoading(false);
    };

    useEffect(() => {
        fetchFilms();
    }, []);

    const handleOpenDialog = (film?: FilmData) => {
        if (film) {
            setEditingId(film.id as string);
            setFormData(film);
        } else {
            setEditingId(null);
            setFormData(emptyFilm);
        }
        setIsDialogOpen(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        if (editingId) {
            // Update
            const { error } = await supabase
                .from("films")
                .update({
                    title: formData.title,
                    genre: formData.genre,
                    rating: Number(formData.rating),
                    description: formData.description,
                    poster: formData.poster,
                    trailer_url: formData.trailer_url || null,
                })
                .eq("id", editingId);

            if (error) {
                toast.error("Gagal mengupdate film: " + error.message);
            } else {
                toast.success("Film berhasil diupdate!");
                setIsDialogOpen(false);
                fetchFilms();
            }
        } else {
            // Insert
            const { error } = await supabase
                .from("films")
                .insert([{
                    title: formData.title,
                    genre: formData.genre,
                    rating: Number(formData.rating),
                    description: formData.description,
                    poster: formData.poster,
                    trailer_url: formData.trailer_url || null,
                }]);

            if (error) {
                toast.error("Gagal menambahkan film: " + error.message);
            } else {
                toast.success("Film baru berhasil ditambahkan!");
                setIsDialogOpen(false);
                fetchFilms();
            }
        }
        setIsSaving(false);
    };

    const handleDelete = async (id: string, title: string) => {
        if (!window.confirm(`Yakin ingin menghapus film "${title}"?`)) return;

        const { error } = await supabase.from("films").delete().eq("id", id);
        if (error) {
            toast.error("Gagal menghapus film: " + error.message);
        } else {
            toast.success("Film berhasil dihapus!");
            fetchFilms();
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-foreground">Manage Films</h2>
                    <p className="text-sm text-muted-foreground">Tambah, Edit, dan Hapus koleksi film studio.</p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={() => handleOpenDialog()} className="bg-primary hover:bg-primary/90">
                            <Plus className="mr-2 h-4 w-4" /> Add New Film
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="glass sm:max-w-[500px]">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Film" : "Add New Film"}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSave} className="space-y-4 mt-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Movie Title</label>
                                <Input
                                    required
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="bg-secondary border-border focus-visible:ring-primary"
                                    placeholder="e.g. Inception"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">Genre</label>
                                    <Input
                                        required
                                        value={formData.genre}
                                        onChange={(e) => setFormData({ ...formData, genre: e.target.value })}
                                        className="bg-secondary border-border focus-visible:ring-primary"
                                        placeholder="e.g. Action, Sci-Fi"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-foreground">Rating</label>
                                    <Input
                                        required
                                        type="number"
                                        step="0.1"
                                        min="0"
                                        max="10"
                                        value={formData.rating}
                                        onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                                        className="bg-secondary border-border focus-visible:ring-primary"
                                        placeholder="8.5"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Poster Image URL</label>
                                <Input
                                    required
                                    value={formData.poster}
                                    onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                                    className="bg-secondary border-border focus-visible:ring-primary"
                                    placeholder="https://..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Trailer URL <span className="text-muted-foreground font-normal">(YouTube)</span></label>
                                <Input
                                    value={formData.trailer_url || ""}
                                    onChange={(e) => setFormData({ ...formData, trailer_url: e.target.value })}
                                    className="bg-secondary border-border focus-visible:ring-primary"
                                    placeholder="https://www.youtube.com/watch?v=..."
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Description / Synopsis</label>
                                <Textarea
                                    required
                                    rows={4}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="bg-secondary border-border focus-visible:ring-primary resize-none"
                                    placeholder="A thief who steals corporate secrets..."
                                />
                            </div>
                            <Button type="submit" disabled={isSaving} className="w-full">
                                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {editingId ? "Save Changes" : "Publish Film"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="rounded-xl border border-border/50 overflow-hidden glass">
                <Table>
                    <TableHeader className="bg-secondary/50">
                        <TableRow className="border-border/50 hover:bg-transparent">
                            <TableHead className="w-[100px]">Poster</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Genre</TableHead>
                            <TableHead>Rating</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-10">
                                    <Loader2 className="h-6 w-6 animate-spin mx-auto text-muted-foreground" />
                                    <p className="text-sm text-muted-foreground mt-2">Loading films from database...</p>
                                </TableCell>
                            </TableRow>
                        ) : films.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                                    No films found. Click "Add New Film" to start.
                                </TableCell>
                            </TableRow>
                        ) : (
                            films.map((film) => (
                                <TableRow key={film.id} className="border-border/50 hover:bg-secondary/30 transition-colors">
                                    <TableCell>
                                        <div className="w-12 h-16 rounded overflow-hidden">
                                            <img src={film.poster} alt={film.title} className="w-full h-full object-cover" />
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-medium">{film.title}</TableCell>
                                    <TableCell className="text-muted-foreground">{film.genre}</TableCell>
                                    <TableCell>
                                        <span className="inline-flex items-center px-2 py-1 rounded bg-secondary text-primary text-xs font-bold">
                                            ⭐ {film.rating}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleOpenDialog(film)}
                                                className="text-muted-foreground hover:text-primary hover:bg-primary/10"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => handleDelete(film.id as string, film.title)}
                                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
};

export default FilmsManager;
