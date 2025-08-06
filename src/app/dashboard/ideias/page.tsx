
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Trash2, Edit, Save } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

type Idea = {
  id: string;
  content: string;
  createdAt: Date;
};

const mockIdeas: Idea[] = [
  { id: '1', content: 'Criar um guia completo sobre automação de marketing para pequenas empresas, cobrindo ferramentas e estratégias.', createdAt: new Date() },
  { id: '2', content: 'Desenvolver uma série de vídeos sobre como usar o Canva para criar designs profissionais sem ser um designer.', createdAt: new Date(Date.now() - 86400000) },
];

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<Idea[]>(mockIdeas);
  const [newIdea, setNewIdea] = useState('');
  const [editingIdea, setEditingIdea] = useState<Idea | null>(null);

  const handleSave = () => {
    if (editingIdea) {
      setIdeas(ideas.map(idea => (idea.id === editingIdea.id ? { ...idea, content: newIdea } : idea)));
      setEditingIdea(null);
    } else {
      const newEntry: Idea = { id: Date.now().toString(), content: newIdea, createdAt: new Date() };
      setIdeas([newEntry, ...ideas]);
    }
    setNewIdea('');
  };

  const handleEdit = (idea: Idea) => {
    setEditingIdea(idea);
    setNewIdea(idea.content);
  };

  const handleDelete = (id: string) => {
    setIdeas(ideas.filter(idea => idea.id !== id));
  };
  
  const handleCancelEdit = () => {
    setEditingIdea(null);
    setNewIdea('');
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-headline tracking-tight">Notas de Ideias</h1>
        <p className="text-muted-foreground mt-2">
          Cole e salve suas ideias brilhantes do Claude.ai ou de qualquer outro lugar.
        </p>
      </header>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>{editingIdea ? 'Editando Ideia' : 'Nova Ideia'}</CardTitle>
          <CardDescription>
            Descreva a ideia para seu próximo infoproduto.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Cole sua ideia aqui..."
            value={newIdea}
            onChange={(e) => setNewIdea(e.target.value)}
            rows={5}
            className="text-base"
          />
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
            {editingIdea && (
                 <Button variant="outline" onClick={handleCancelEdit}>Cancelar</Button>
            )}
            <Button onClick={handleSave} disabled={!newIdea.trim()}>
                {editingIdea ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                {editingIdea ? 'Salvar Alterações' : 'Salvar Ideia'}
            </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
            <CardTitle>Ideias Salvas</CardTitle>
            <CardDescription>Sua lista de ideias de infoprodutos.</CardDescription>
        </CardHeader>
        <CardContent>
            <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-4">
                {ideas.map((idea) => (
                <div key={idea.id} className="p-4 border rounded-lg bg-card hover:bg-muted/50 transition-colors group">
                    <p className="text-card-foreground font-body">{idea.content}</p>
                    <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                    <time dateTime={idea.createdAt.toISOString()}>
                        {format(idea.createdAt, "dd 'de' MMMM, yyyy", { locale: ptBR })}
                    </time>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEdit(idea)}>
                        <Edit className="h-4 w-4" />
                        <span className="sr-only">Editar</span>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => handleDelete(idea.id)}>
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Deletar</span>
                        </Button>
                    </div>
                    </div>
                </div>
                ))}
                {ideas.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>Nenhuma ideia salva ainda.</p>
                        <p>Use o formulário acima para adicionar sua primeira ideia.</p>
                    </div>
                )}
            </div>
            </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
