
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit, Save, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { getVideoThumbnail } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"

type Video = {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
};

const mockVideos: Video[] = [
  { id: '1', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Como Estruturar seu Lançamento de Infoproduto', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
  { id: '2', url: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ', title: 'Marketing de Conteúdo para Iniciantes', thumbnail: 'https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg' },
];

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>(mockVideos);
  const [currentVideo, setCurrentVideo] = useState({ title: '', url: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCurrentVideo(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!currentVideo.title || !currentVideo.url) return;

    const thumbnail = getVideoThumbnail(currentVideo.url);
    if (editingId) {
      setVideos(videos.map(v => v.id === editingId ? { ...v, ...currentVideo, thumbnail } : v));
    } else {
      setVideos([{ id: Date.now().toString(), ...currentVideo, thumbnail }, ...videos]);
    }
    closeModal();
  };
  
  const handleEdit = (video: Video) => {
    setEditingId(video.id);
    setCurrentVideo({ title: video.title, url: video.url });
    setIsModalOpen(true);
  };
  
  const handleDelete = (id: string) => {
    setVideos(videos.filter(v => v.id !== id));
  };
  
  const openModal = () => {
    setEditingId(null);
    setCurrentVideo({ title: '', url: '' });
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline tracking-tight">Galeria de Vídeos</h1>
          <p className="text-muted-foreground mt-2">
            Salve e organize seus vídeos de referência do YouTube e Vimeo.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button onClick={openModal}><Plus className="mr-2 h-4 w-4" /> Adicionar Vídeo</Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingId ? 'Editar Vídeo' : 'Adicionar Novo Vídeo'}</DialogTitle>
                    <DialogDescription>
                        Insira o título e o link do vídeo. A thumbnail será gerada automaticamente.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div>
                        <Label htmlFor="title">Título do Vídeo</Label>
                        <Input id="title" name="title" value={currentVideo.title} onChange={handleInputChange} placeholder="Ex: Tutorial de SEO para 2024" />
                    </div>
                    <div>
                        <Label htmlFor="url">Link do Vídeo (YouTube/Vimeo)</Label>
                        <Input id="url" name="url" value={currentVideo.url} onChange={handleInputChange} placeholder="https://www.youtube.com/watch?v=..." />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>
                        {editingId ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                        {editingId ? 'Salvar Alterações' : 'Salvar Vídeo'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden group flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <Image
                src={video.thumbnail}
                alt={video.title}
                width={480}
                height={360}
                className="aspect-video object-cover w-full"
                data-ai-hint="video thumbnail"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-white p-2 bg-black/50 rounded-full">
                    <ExternalLink className="h-8 w-8" />
                </a>
              </div>
            </div>
            <CardHeader className="flex-1">
              <CardTitle className="text-base leading-snug font-semibold">{video.title}</CardTitle>
            </CardHeader>
            <CardFooter className="flex justify-end gap-1 p-2 bg-muted/50">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(video)}>
                <Edit className="h-4 w-4" />
                <span className="sr-only">Editar</span>
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(video.id)}>
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Deletar</span>
              </Button>
            </CardFooter>
          </Card>
        ))}
        
        {videos.length === 0 && (
            <div className="col-span-full text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                <Video className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-medium">Sua galeria de vídeos está vazia</h3>
                <p className="mt-1 text-sm">Clique em "Adicionar Vídeo" para começar.</p>
            </div>
        )}
      </div>
    </div>
  );
}
