
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Plus, Trash2, Edit, Save, ClipboardPaste, Copy } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';

type Prompt = {
  id: string;
  name: string;
  description: string;
  prompt: string;
};

const promptSchema = z.object({
  name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  description: z.string().min(10, 'A descrição deve ter pelo menos 10 caracteres.'),
  prompt: z.string().min(20, 'O prompt deve ter pelo menos 20 caracteres.'),
});

const mockPrompts: Prompt[] = [
  { id: '1', name: 'Gerador de Títulos para Blog', description: 'Cria 10 títulos chamativos para um post de blog sobre um tópico específico.', prompt: 'Aja como um especialista em SEO e copywriting. Crie 10 títulos de blogposts extremamente chamativos e otimizados para cliques sobre o tópico: [TÓPICO AQUI].' },
  { id: '2', name: 'Roteiro de Vídeo para YouTube', description: 'Estrutura um roteiro de vídeo de 5 minutos (introdução, conteúdo, CTA).', prompt: 'Você é um roteirista de sucesso no YouTube. Crie um roteiro para um vídeo de 5 minutos sobre [ASSUNTO DO VÍDEO]. O roteiro deve incluir: uma introdução impactante (gancho), 3 pontos principais a serem desenvolvidos, e uma chamada para ação (CTA) clara no final.' },
];

export default function PromptsPage() {
  const [prompts, setPrompts] = useState<Prompt[]>(mockPrompts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { toast } = useToast();

  const { control, handleSubmit, register, reset, setValue, formState: { errors } } = useForm<Omit<Prompt, 'id'>>({
    resolver: zodResolver(promptSchema),
    defaultValues: { name: '', description: '', prompt: '' },
  });

  const onSubmit = (data: Omit<Prompt, 'id'>) => {
    if (editingId) {
      setPrompts(prompts.map(p => (p.id === editingId ? { ...p, ...data } : p)));
      setEditingId(null);
    } else {
      setPrompts([{ id: Date.now().toString(), ...data }, ...prompts]);
    }
    reset();
  };
  
  const handleEdit = (prompt: Prompt) => {
    setEditingId(prompt.id);
    setValue('name', prompt.name);
    setValue('description', prompt.description);
    setValue('prompt', prompt.prompt);
  };
  
  const handleDelete = (id: string) => {
    setPrompts(prompts.filter(p => p.id !== id));
    if(editingId === id) {
        setEditingId(null);
        reset();
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    reset();
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setValue('prompt', text, { shouldValidate: true });
      toast({
        title: 'Conteúdo Colado!',
        description: 'O texto da área de transferência foi colado no prompt.',
      });
    } catch (err) {
      console.error('Falha ao colar:', err);
      toast({
        variant: 'destructive',
        title: 'Erro ao Colar',
        description: 'Não foi possível ler o conteúdo da área de transferência.',
      });
    }
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Prompt Copiado!',
      description: 'O conteúdo do prompt foi copiado para a área de transferência.',
    });
  };

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1">
        <header className="mb-8 lg:mb-0">
          <h1 className="text-4xl font-headline tracking-tight">Prompts</h1>
          <p className="text-muted-foreground mt-2">
            Crie e organize sua biblioteca de prompts para agilizar seu trabalho com IA.
          </p>
        </header>

        <Card className="shadow-lg mt-8 sticky top-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardHeader>
              <CardTitle>{editingId ? 'Editando Prompt' : 'Novo Prompt'}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Nome</Label>
                <Input id="name" {...register('name')} />
                {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea id="description" {...register('description')} rows={3} />
                {errors.description && <p className="text-sm text-destructive mt-1">{errors.description.message}</p>}
              </div>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <Label htmlFor="prompt">Prompt</Label>
                  <Button type="button" variant="ghost" size="sm" onClick={handlePaste} className="text-xs px-2 py-1 h-auto">
                    <ClipboardPaste className="mr-1 h-3 w-3" />
                    Colar
                  </Button>
                </div>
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
      </div>
      <div className="lg:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle>Biblioteca de Prompts</CardTitle>
                <CardDescription>Seus prompts salvos para reutilização.</CardDescription>
            </CardHeader>
            <CardContent>
                <Accordion type="single" collapsible className="w-full space-y-2">
                {prompts.map((p) => (
                    <AccordionItem value={p.id} key={p.id} className="border rounded-lg bg-card group transition-colors px-4 hover:bg-muted/50">
                    <AccordionTrigger className="py-4 text-left hover:no-underline">
                        <div className="flex-1">
                            <h3 className="font-semibold text-primary">{p.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{p.description}</p>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4">
                        <div className="p-4 bg-muted/50 rounded-md">
                            <pre className="whitespace-pre-wrap font-code text-sm text-foreground">{p.prompt}</pre>
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                        <Button variant="ghost" size="sm" onClick={() => handleCopy(p.prompt)}><Copy className="mr-2 h-4 w-4" /> Copiar</Button>
                        <Button variant="ghost" size="sm" onClick={() => handleEdit(p)}><Edit className="mr-2 h-4 w-4" /> Editar</Button>
                        <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive" onClick={() => handleDelete(p.id)}><Trash2 className="mr-2 h-4 w-4" /> Deletar</Button>
                        </div>
                    </AccordionContent>
                    </AccordionItem>
                ))}
                </Accordion>
                {prompts.length === 0 && (
                    <div className="text-center py-10 text-muted-foreground">
                        <p>Nenhum prompt salvo ainda.</p>
                        <p>Use o formulário para adicionar seu primeiro prompt.</p>
                    </div>
                )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
