
'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit, Save, ClipboardPaste, Copy, MoreVertical } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

type Prompt = {
  id: string;
  name: string;
  prompt: string;
};

const promptSchema = z.object({
  name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  prompt: z.string().min(20, 'O prompt deve ter pelo menos 20 caracteres.'),
});

const mockPrompts: Prompt[] = [
  { id: '1', name: 'Gerador de Títulos para Blog', prompt: 'Aja como um especialista em SEO e copywriting. Crie 10 títulos de blogposts extremamente chamativos e otimizados para cliques sobre o tópico: [TÓPICO AQUI].' },
  { id: '2', name: 'Roteiro de Vídeo para YouTube', prompt: 'Você é um roteirista de sucesso no YouTube. Crie um roteiro para um vídeo de 5 minutos sobre [ASSUNTO DO VÍDEO]. O roteiro deve incluir: uma introdução impactante (gancho), 3 pontos principais a serem desenvolvidos, e uma chamada para ação (CTA) clara no final.' },
];

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>(mockPrompts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<Omit<Prompt, 'id'>>({
    resolver: zodResolver(promptSchema),
    defaultValues: { name: '', prompt: '' },
  });

  const onSubmit = (data: Omit<Prompt, 'id'>) => {
    if (editingId) {
      setPrompts(prompts.map(p => (p.id === editingId ? { ...p, ...data } : p)));
      setEditingId(null);
      toast({ title: 'Sucesso!', description: 'Prompt atualizado com sucesso.' });
    } else {
      setPrompts([{ id: Date.now().toString(), ...data }, ...prompts]);
      toast({ title: 'Sucesso!', description: 'Novo prompt salvo.' });
    }
    reset();
  };

  const handleEdit = (prompt: Prompt) => {
    setEditingId(prompt.id);
    setValue('name', prompt.name);
    setValue('prompt', prompt.prompt);
    window.scrollTo({ top: formRef.current?.offsetTop, behavior: 'smooth' });
  };

  const handleDelete = (id: string) => {
    setPrompts(prompts.filter(p => p.id !== id));
    if (editingId === id) {
      setEditingId(null);
      reset();
    }
    toast({ variant: 'destructive', title: 'Excluído!', description: 'O prompt foi removido.' });
  };

  const handleCancel = () => {
    setEditingId(null);
    reset();
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Prompt Copiado!',
      description: 'O conteúdo do prompt foi copiado para a área de transferência.',
    });
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-headline tracking-tight">Prompts</h1>
        <p className="text-muted-foreground mt-2">
          Crie e organize sua biblioteca de prompts para agilizar seu trabalho com IA.
        </p>
      </header>
      
      <Card className="shadow-lg sticky top-0 z-10" ref={formRef}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>{editingId ? 'Editando Prompt' : 'Novo Prompt'}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="name">Nome do Prompt</Label>
              <Input id="name" {...register('name')} />
              {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="prompt">Conteúdo do Prompt</Label>
              <Textarea id="prompt" {...register('prompt')} rows={6} className="font-code" />
              {errors.prompt && <p className="text-sm text-destructive mt-1">{errors.prompt.message}</p>}
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            {editingId && <Button type="button" variant="outline" onClick={handleCancel}>Cancelar</Button>}
            <Button type="submit">
              {editingId ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
              {editingId ? 'Salvar Alterações' : 'Salvar Prompt'}
            </Button>
          </CardFooter>
        </form>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-headline">Biblioteca de Prompts</h2>
        {prompts.length > 0 ? (
          prompts.map((p) => (
            <Card key={p.id} className="shadow-sm">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl">{p.name}</CardTitle>
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 -mt-2 -mr-2">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Opções</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(p)}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>Editar</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(p.id)} className="text-destructive">
                           <Trash2 className="mr-2 h-4 w-4" />
                          <span>Excluir</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                    <pre className="whitespace-pre-wrap font-code text-sm text-foreground bg-muted/50 p-4 rounded-md">{p.prompt}</pre>
                </CardContent>
                <CardFooter className="flex justify-end">
                    <Button variant="outline" onClick={() => handleCopy(p.prompt)}>
                        <Copy className="mr-2 h-4 w-4" />
                        Copiar Prompt
                    </Button>
                </CardFooter>
            </Card>
          ))
        ) : (
          <div className="text-center py-10 text-muted-foreground border-2 border-dashed rounded-lg">
            <p>Nenhum prompt salvo ainda.</p>
            <p className="text-sm">Use o formulário acima para adicionar seu primeiro prompt.</p>
          </div>
        )}
      </div>
    </div>
  );
}

    