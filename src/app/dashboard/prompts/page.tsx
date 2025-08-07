
'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Plus, Trash2, Edit, Save, Copy, MoreVertical, Bot } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useTools } from '@/contexts/ToolsContext';


type Prompt = {
  id: string;
  name: string;
  prompt: string;
  toolId: string;
};

const promptSchema = z.object({
  name: z.string().min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  prompt: z.string().min(20, 'O prompt deve ter pelo menos 20 caracteres.'),
  toolId: z.string().min(1, "Selecione uma ferramenta de IA"),
});

const mockPrompts: Prompt[] = [
  { id: '1', name: 'Gerador de Títulos para Blog', prompt: 'Aja como um especialista em SEO e copywriting. Crie 10 títulos de blogposts extremamente chamativos e otimizados para cliques sobre o tópico: [TÓPICO AQUI].', toolId: '1' },
  { id: '2', name: 'Roteiro de Vídeo para YouTube', prompt: 'Você é um roteirista de sucesso no YouTube. Crie um roteiro para um vídeo de 5 minutos sobre [ASSUNTO DO VÍDEO]. O roteiro deve incluir: uma introdução impactante (gancho), 3 pontos principais a serem desenvolvidos, e uma chamada para ação (CTA) clara no final.', toolId: '1' },
  { id: '3', name: 'Análise de Documento', prompt: 'Analise o seguinte documento e resuma os 5 pontos principais.', toolId: '2' },
];

export default function PromptsPage() {
  const { tools } = useTools();
  const [prompts, setPrompts] = useState<Prompt[]>(mockPrompts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const { register, handleSubmit, reset, setValue, control, formState: { errors } } = useForm<Omit<Prompt, 'id'>>({
    resolver: zodResolver(promptSchema),
    defaultValues: { name: '', prompt: '', toolId: '' },
  });
  
  const handleOpenModal = (prompt: Prompt | null = null) => {
    if (prompt) {
      setEditingId(prompt.id);
      setValue('name', prompt.name);
      setValue('prompt', prompt.prompt);
      setValue('toolId', prompt.toolId);
    } else {
      setEditingId(null);
      reset();
    }
    setIsModalOpen(true);
  };

  const onSubmit = (data: Omit<Prompt, 'id'>) => {
    if (editingId) {
      setPrompts(prompts.map(p => (p.id === editingId ? { ...p, ...data } : p)));
      toast({ title: 'Sucesso!', description: 'Prompt atualizado com sucesso.' });
    } else {
      setPrompts([{ id: Date.now().toString(), ...data }, ...prompts]);
      toast({ title: 'Sucesso!', description: 'Novo prompt salvo.' });
    }
    reset();
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setPrompts(prompts.filter(p => p.id !== id));
    toast({ variant: 'destructive', title: 'Excluído!', description: 'O prompt foi removido.' });
  };
  
  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: 'Prompt Copiado!',
      description: 'O conteúdo do prompt foi copiado para a área de transferência.',
    });
  };

  const promptsByTool = useMemo(() => {
    return tools.map(tool => ({
      ...tool,
      prompts: prompts.filter(p => p.toolId === tool.id)
    }));
  }, [prompts, tools]);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline tracking-tight">Prompts</h1>
          <p className="text-muted-foreground mt-2">
            Crie e organize sua biblioteca de prompts para agilizar seu trabalho com IA.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => handleOpenModal()}>
                    <Plus className="mr-2 h-4 w-4" /> Novo Prompt
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
              <form onSubmit={handleSubmit(onSubmit)}>
                <DialogHeader>
                    <DialogTitle>{editingId ? 'Editando Prompt' : 'Novo Prompt'}</DialogTitle>
                     <DialogDescription>
                        Preencha os campos abaixo para salvar seu prompt.
                    </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Nome do Prompt</Label>
                      <Input id="name" {...register('name')} />
                      {errors.name && <p className="text-sm text-destructive mt-1">{errors.name.message}</p>}
                    </div>
                    <div>
                      <Label htmlFor="toolId">Ferramenta de IA</Label>
                      <Controller
                          control={control}
                          name="toolId"
                          render={({ field }) => (
                            <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                              <SelectTrigger>
                                <SelectValue placeholder="Selecione a IA" />
                              </SelectTrigger>
                              <SelectContent>
                                {tools.map(tool => (
                                  <SelectItem key={tool.id} value={tool.id}>{tool.name}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        />
                        {errors.toolId && <p className="text-sm text-destructive mt-1">{errors.toolId.message}</p>}
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="prompt">Conteúdo do Prompt</Label>
                    <Textarea id="prompt" {...register('prompt')} rows={8} className="font-code" />
                    {errors.prompt && <p className="text-sm text-destructive mt-1">{errors.prompt.message}</p>}
                  </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button type="submit">
                      {editingId ? <Save className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                      {editingId ? 'Salvar Alterações' : 'Salvar Prompt'}
                    </Button>
                </DialogFooter>
              </form>
            </DialogContent>
        </Dialog>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {promptsByTool.map(tool => (
            <Card key={tool.id} className="flex flex-col gap-4 shadow-md">
                <CardHeader className="flex-row items-center gap-4 space-y-0">
                    <div className="bg-primary/10 text-primary p-2 rounded-full w-fit">
                        {tool.icon}
                    </div>
                    <CardTitle className="text-2xl font-headline">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-0">
                    {tool.prompts.length > 0 ? (
                        tool.prompts.map((p) => (
                          <Card key={p.id} className="shadow-sm bg-card">
                              <CardHeader className="p-3">
                                <div className="flex justify-between items-start">
                                  <CardTitle className="text-base font-semibold">{p.name}</CardTitle>
                                   <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                      <Button variant="ghost" size="icon" className="h-7 w-7 -mt-1 -mr-1">
                                        <MoreVertical className="h-4 w-4" />
                                        <span className="sr-only">Opções</span>
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem onClick={() => handleOpenModal(p)}>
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
                              <CardContent className="p-3 pt-0">
                                  <pre className="whitespace-pre-wrap font-code text-xs text-foreground bg-muted/50 p-3 rounded-md">{p.prompt}</pre>
                              </CardContent>
                              <CardFooter className="p-3 pt-0 flex justify-end">
                                  <Button variant="outline" size="sm" onClick={() => handleCopy(p.prompt)}>
                                      <Copy className="mr-2 h-3.5 w-3.5" />
                                      Copiar
                                  </Button>
                              </CardFooter>
                          </Card>
                        ))
                    ) : (
                      <div className="text-center py-10 text-muted-foreground border-2 border-dashed rounded-lg">
                           <Bot className="mx-auto h-8 w-8" />
                           <p className="mt-2 text-sm">Nenhum prompt salvo para esta IA.</p>
                      </div>
                    )}
                </CardContent>
            </Card>
        ))}
        </div>
         {prompts.length === 0 && (
          <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg mt-4">
            <p className="text-lg font-medium">Sua biblioteca de prompts está vazia.</p>
            <p className="text-sm">Clique em "Novo Prompt" para adicionar seu primeiro prompt.</p>
          </div>
        )}
         {prompts.length > 0 && promptsByTool.filter(t => t.prompts.length > 0).length === 0 && (
            <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg mt-4">
                <p className="text-lg font-medium">Nenhum prompt associado.</p>
                <p className="text-sm">Associe seus prompts a uma ferramenta de IA para vê-los aqui ou cadastre uma nova ferramenta na página "Ferramentas de IA".</p>
            </div>
        )}
    </div>
  );
}
