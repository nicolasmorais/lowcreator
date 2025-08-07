'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ExternalLink, Bot, BrainCircuit, FileCode, Plus, Edit, Trash2, Save, MoreVertical } from "lucide-react";

type Tool = {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

const initialTools: Tool[] = [
  {
    id: '1',
    name: "ChatGPT",
    description: "Ideal para geração de texto, brainstorming e conversas complexas.",
    href: "https://chat.openai.com/",
    icon: <Bot className="h-8 w-8" />
  },
  {
    id: '2',
    name: "Claude.ai",
    description: "Ótimo para análise de documentos, escrita criativa e sumarização.",
    href: "https://claude.ai/",
    icon: <BrainCircuit className="h-8 w-8" />
  },
  {
    id: '3',
    name: "DeepSeek",
    description: "Plataforma de IA com foco em modelos de linguagem e código.",
    href: "https://www.deepseek.com/",
    icon: <FileCode className="h-8 w-8" />
  },
];

export default function FerramentasIaPage() {
  const [tools, setTools] = useState<Tool[]>(initialTools);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState<Tool | null>(null);
  const [currentTool, setCurrentTool] = useState({ name: '', description: '', href: '' });

  const handleOpenModal = (tool: Tool | null = null) => {
    if (tool) {
      setEditingTool(tool);
      setCurrentTool({ name: tool.name, description: tool.description, href: tool.href });
    } else {
      setEditingTool(null);
      setCurrentTool({ name: '', description: '', href: '' });
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingTool) {
      setTools(tools.map(t => t.id === editingTool.id ? { ...editingTool, ...currentTool } : t));
    } else {
      const newTool: Tool = {
        id: Date.now().toString(),
        ...currentTool,
        icon: <Bot className="h-8 w-8" /> 
      };
      setTools([...tools, newTool]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setTools(tools.filter(t => t.id !== id));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentTool(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8">
       <header className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline tracking-tight">Ferramentas de IA</h1>
          <p className="text-muted-foreground mt-2">
            Acesse e gerencie suas ferramentas de inteligência artificial para potencializar sua criação de conteúdo.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => handleOpenModal()}>
                    <Plus className="mr-2 h-4 w-4" /> Adicionar IA
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{editingTool ? 'Editar Ferramenta' : 'Adicionar Nova Ferramenta'}</DialogTitle>
                    <DialogDescription>
                        Preencha os detalhes da ferramenta de IA.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="name" className="text-right">Nome</Label>
                        <Input id="name" name="name" value={currentTool.name} onChange={handleInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="description" className="text-right">Descrição</Label>
                        <Textarea id="description" name="description" value={currentTool.description} onChange={handleInputChange} className="col-span-3" />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="href" className="text-right">URL</Label>
                        <Input id="href" name="href" value={currentTool.href} onChange={handleInputChange} className="col-span-3" />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>
                        {editingTool ? <Save className="mr-2 h-4 w-4"/> : <Plus className="mr-2 h-4 w-4"/>}
                        {editingTool ? 'Salvar Alterações' : 'Adicionar'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(tool => (
            <Card key={tool.id} className="flex flex-col text-center shadow-lg hover:shadow-xl transition-shadow duration-300 relative group">
                <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-3">
                        {tool.icon}
                    </div>
                    <CardTitle className="text-2xl font-headline">{tool.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                        {tool.description}
                    </p>
                </CardContent>
                <CardFooter className="flex-col gap-2 pt-6">
                    <Button asChild size="lg" className="w-full">
                        <a href={tool.href} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-5 w-5" />
                        Abrir {tool.name}
                        </a>
                    </Button>
                </CardFooter>
                 <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Opções</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleOpenModal(tool)}>
                          <Edit className="mr-2 h-4 w-4" />
                          <span>Editar</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDelete(tool.id)} className="text-destructive">
                           <Trash2 className="mr-2 h-4 w-4" />
                          <span>Excluir</span>
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
            </Card>
        ))}
        {tools.length === 0 && (
           <div className="col-span-full text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                <Bot className="mx-auto h-12 w-12" />
                <h3 className="mt-4 text-lg font-medium">Nenhuma ferramenta de IA cadastrada</h3>
                <p className="mt-1 text-sm">Clique em "Adicionar IA" para começar a construir sua lista.</p>
            </div>
        )}
      </div>
    </div>
  );
}
