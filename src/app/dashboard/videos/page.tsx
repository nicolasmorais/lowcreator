
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit, Save, Video as VideoIcon, ExternalLink, Copy } from 'lucide-react';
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
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

type Video = {
  id: string;
  title: string;
  url: string;
  comments: string;
  subtitles: string;
  thumbnail: string;
};

const mockVideos: Video[] = [
  { id: '1', title: 'Rick Astley - Never Gonna Give You Up (Official Music Video)', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', comments: 'Comentário de exemplo para o primeiro vídeo. Este é um texto que simula os comentários que seriam colados da plataforma original.', subtitles: 'Exemplo de legenda para o vídeo.', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg' },
  { id: '2', title: 'Vídeo Inspirador Sobre Criatividade', url: 'https://www.youtube.com/watch?v=3JZ_D3ELwOQ', comments: '', subtitles: '', thumbnail: 'https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg' },
];

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>(mockVideos);
  const [currentVideo, setCurrentVideo] = useState({ title: '', url: '', comments: '', subtitles: '' });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentVideo(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (!currentVideo.url || !currentVideo.title) return;

    const thumbnail = getVideoThumbnail(currentVideo.url);
    if (editingId) {
      setVideos(videos.map(v => v.id === editingId ? { ...v, ...currentVideo, thumbnail } : v));
      toast({ title: 'Sucesso!', description: 'Vídeo atualizado.' });
    } else {
      setVideos([{ id: Date.now().toString(), ...currentVideo, thumbnail }, ...videos]);
      toast({ title: 'Sucesso!', description: 'Novo vídeo salvo.' });
    }
    closeModal();
  };
  
  const handleEdit = (video: Video) => {
    setEditingId(video.id);
    setCurrentVideo({ title: video.title, url: video.url, comments: video.comments, subtitles: video.subtitles });
    setIsModalOpen(true);
  };
  
  const handleDelete = (id: string) => {
    setVideos(videos.filter(v => v.id !== id));
    toast({ variant: 'destructive', title: 'Excluído!', description: 'O vídeo foi removido.' });
  };
  
  const openModal = () => {
    setEditingId(null);
    setCurrentVideo({ title: '', url: '', comments: '', subtitles: '' });
    setIsModalOpen(true);
  };
  
  const closeModal = () => {
    setIsModalOpen(false);
  }
  
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${type} copiado(s)!`,
      description: `O conteúdo foi copiado para a área de transferência.`,
    });
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline tracking-tight">Lista de Vídeos</h1>
          <p className="text-muted-foreground mt-2">
            Salve e organize seus vídeos de referência com títulos e comentários.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button onClick={openModal}><Plus className="mr-2 h-4 w-4" /> Adicionar Vídeo</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>{editingId ? 'Editar Vídeo' : 'Adicionar Novo Vídeo'}</DialogTitle>
                    <DialogDescription>
                        Insira o título, o link do vídeo e cole os comentários. A thumbnail será gerada automaticamente.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div>
                        <Label htmlFor="title">Título do Vídeo</Label>
                        <Input id="title" name="title" value={currentVideo.title} onChange={handleInputChange} placeholder="Ex: Como criar um produto digital do zero" />
                    </div>
                    <div>
                        <Label htmlFor="url">Link do Vídeo (YouTube/Vimeo)</Label>
                        <Input id="url" name="url" value={currentVideo.url} onChange={handleInputChange} placeholder="https://www.youtube.com/watch?v=..." />
                    </div>
                    <div>
                        <Label htmlFor="subtitles">Legendas</Label>
                        <Textarea 
                            id="subtitles" 
                            name="subtitles" 
                            value={currentVideo.subtitles} 
                            onChange={handleInputChange} 
                            placeholder="Cole as legendas do vídeo aqui..."
                            rows={8}
                        />
                    </div>
                    <div>
                        <Label htmlFor="comments">Comentários</Label>
                        <Textarea 
                            id="comments" 
                            name="comments" 
                            value={currentVideo.comments} 
                            onChange={handleInputChange} 
                            placeholder="Cole os comentários do vídeo aqui..."
                            rows={8}
                        />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave} disabled={!currentVideo.url || !currentVideo.title}>
                        {editingId ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                        {editingId ? 'Salvar Alterações' : 'Salvar Vídeo'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Card key={video.id} className="overflow-hidden group flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
             <div className="relative">
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="block">
                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  width={480}
                  height={270}
                  className="aspect-video object-cover w-full"
                  data-ai-hint="video thumbnail"
                />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="h-8 w-8 text-white" />
                </div>
              </a>
            </div>
            <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base font-semibold leading-tight line-clamp-2" title={video.title}>{video.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 flex-1 space-y-4">
                <div className="space-y-1">
                    <div className="flex justify-between items-center">
                        <a href={video.url} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:text-primary hover:underline truncate block pr-2">
                            {video.url}
                        </a>
                        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => handleCopy(video.url, 'URL')}>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="sr-only">Copiar URL</span>
                        </Button>
                    </div>
                </div>

              {video.subtitles && (
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                        <Label className="text-xs font-semibold text-muted-foreground">Legendas</Label>
                        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => handleCopy(video.subtitles, 'Legendas')}>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="sr-only">Copiar Legendas</span>
                        </Button>
                    </div>
                    <pre className="whitespace-pre-wrap font-code text-xs text-foreground bg-muted/50 p-2 rounded-md h-24 overflow-y-auto">{video.subtitles}</pre>
                  </div>
              )}
              {video.comments && (
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                        <Label className="text-xs font-semibold text-muted-foreground">Comentários</Label>
                        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => handleCopy(video.comments, 'Comentários')}>
                            <Copy className="h-3.5 w-3.5" />
                            <span className="sr-only">Copiar Comentários</span>
                        </Button>
                    </div>
                    <pre className="whitespace-pre-wrap font-code text-xs text-foreground bg-muted/50 p-2 rounded-md h-24 overflow-y-auto">{video.comments}</pre>
                  </div>
              )}
            </CardContent>
            <CardFooter className="flex justify-end gap-1 p-2 bg-muted/50 mt-auto">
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
                <VideoIcon className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-medium">Sua lista de vídeos está vazia</h3>
                <p className="mt-1 text-sm">Clique em "Adicionar Vídeo" para começar.</p>
            </div>
        )}
      </div>
    </div>
  );
}
