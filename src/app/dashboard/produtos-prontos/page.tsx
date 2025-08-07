
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Plus, Trash2, Edit, Save, Package, Link as LinkIcon, ExternalLink } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type Product = {
  id: string;
  title: string;
  salesCopy: string;
  ebookText: string;
  adHeadlines: string;
  adCopy: string;
  driveLinks: string;
  websiteUrl: string;
};

const initialProducts: Product[] = [
  {
    id: '1',
    title: 'Ebook: Marketing Digital para Iniciantes',
    salesCopy: 'Descubra os segredos do marketing digital e comece a vender todos os dias, mesmo que você seja um completo iniciante. Este guia prático vai te levar do zero ao avançado.',
    ebookText: 'Capítulo 1: Introdução ao Marketing Digital...',
    adHeadlines: 'Marketing para leigos; Comece no digital hoje; Venda mais com a internet',
    adCopy: 'Quer vender online mas não sabe por onde começar? Nosso ebook é o passo a passo que você precisa.',
    driveLinks: 'https://drive.google.com/link-para-criativo-1\nhttps://drive.google.com/link-para-criativo-2',
    websiteUrl: 'https://meuproduto.com/vendas',
  },
];

const emptyProduct: Product = {
  id: '',
  title: '',
  salesCopy: '',
  ebookText: '',
  adHeadlines: '',
  adCopy: '',
  driveLinks: '',
  websiteUrl: '',
};

export default function ProdutosProntosPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [currentProduct, setCurrentProduct] = useState<Product>(emptyProduct);

  const handleOpenModal = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setCurrentProduct(product);
    } else {
      setEditingProduct(null);
      setCurrentProduct(emptyProduct);
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingProduct) {
      setProducts(products.map(p => (p.id === editingProduct.id ? currentProduct : p)));
    } else {
      setProducts([...products, { ...currentProduct, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCurrentProduct(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8">
       <header className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-headline tracking-tight">Produtos Prontos</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie e organize todas as informações dos seus produtos digitais em um só lugar.
          </p>
        </div>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
                <Button onClick={() => handleOpenModal()}>
                    <Plus className="mr-2 h-4 w-4" /> Adicionar Produto
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-4xl max-h-[90vh]">
                <DialogHeader>
                    <DialogTitle>{editingProduct ? 'Editar Produto' : 'Adicionar Novo Produto'}</DialogTitle>
                    <DialogDescription>
                        Preencha todos os campos para manter seu produto organizado.
                    </DialogDescription>
                </DialogHeader>
                <ScrollArea className="pr-6 -mr-6">
                <div className="grid gap-6 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-base font-semibold">Título do Produto</Label>
                    <Input id="title" name="title" value={currentProduct.title} onChange={handleInputChange} className="text-lg" />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="salesCopy" className="font-semibold">Copy para a Página de Vendas</Label>
                      <Textarea id="salesCopy" name="salesCopy" value={currentProduct.salesCopy} onChange={handleInputChange} rows={10} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ebookText" className="font-semibold">Texto do Ebook</Label>
                      <Textarea id="ebookText" name="ebookText" value={currentProduct.ebookText} onChange={handleInputChange} rows={10} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="adHeadlines" className="font-semibold">Headlines para Anúncios</Label>
                        <Textarea id="adHeadlines" name="adHeadlines" placeholder="Uma headline por linha..." value={currentProduct.adHeadlines} onChange={handleInputChange} rows={5} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="adCopy" className="font-semibold">Copy para Anúncios</Label>
                        <Textarea id="adCopy" name="adCopy" placeholder="Variações de copy para anúncios..." value={currentProduct.adCopy} onChange={handleInputChange} rows={5} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="driveLinks" className="font-semibold">Links dos Criativos (Google Drive)</Label>
                    <Textarea id="driveLinks" name="driveLinks" placeholder="Um link por linha..." value={currentProduct.driveLinks} onChange={handleInputChange} rows={4} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="websiteUrl" className="font-semibold">Link do Site do Produto</Label>
                    <Input id="websiteUrl" name="websiteUrl" placeholder="https://..." value={currentProduct.websiteUrl} onChange={handleInputChange} />
                  </div>
                </div>
                </ScrollArea>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancelar</Button>
                    </DialogClose>
                    <Button onClick={handleSave}>
                        {editingProduct ? <Save className="mr-2 h-4 w-4"/> : <Plus className="mr-2 h-4 w-4"/>}
                        {editingProduct ? 'Salvar Alterações' : 'Adicionar Produto'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </header>

      <Card>
        <CardHeader>
            <CardTitle>Lista de Produtos</CardTitle>
            <CardDescription>Visualize e edite os produtos cadastrados.</CardDescription>
        </CardHeader>
        <CardContent>
            <Accordion type="single" collapsible className="w-full space-y-2">
            {products.map((p) => (
                <AccordionItem value={p.id} key={p.id} className="border rounded-lg bg-card group transition-colors px-4 hover:bg-muted/50">
                    <AccordionTrigger className="py-4 text-left hover:no-underline">
                        <div className="flex-1 flex justify-between items-center pr-4">
                           <span className="font-semibold text-primary">{p.title}</span>
                           <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={(e) => {e.stopPropagation(); handleOpenModal(p);}}>
                                    <Edit className="h-4 w-4" />
                                    <span className="sr-only">Editar</span>
                                </Button>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive" onClick={(e) => {e.stopPropagation(); handleDelete(p.id);}}>
                                    <Trash2 className="h-4 w-4" />
                                    <span className="sr-only">Deletar</span>
                                </Button>
                           </div>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 pb-4 space-y-6">
                      
                      <div className="space-y-2">
                        <h4 className="font-semibold">Site do Produto</h4>
                        {p.websiteUrl ? <a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline flex items-center gap-1.5"><ExternalLink className="h-4 w-4" />{p.websiteUrl}</a> : <p className='text-muted-foreground text-sm'>Não informado</p>}
                      </div>

                      <div className="grid md:grid-cols-2 gap-x-6 gap-y-4">
                        <div className="space-y-2">
                          <h4 className="font-semibold">Copy da Página de Vendas</h4>
                          <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-3 rounded-md">{p.salesCopy || "Não informado"}</pre>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold">Texto do Ebook</h4>
                          <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-3 rounded-md">{p.ebookText || "Não informado"}</pre>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold">Headlines para Anúncios</h4>
                          <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-3 rounded-md">{p.adHeadlines || "Não informado"}</pre>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold">Copy para Anúncios</h4>
                           <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-3 rounded-md">{p.adCopy || "Não informado"}</pre>
                        </div>
                      </div>

                       <div className="space-y-2">
                          <h4 className="font-semibold">Links dos Criativos</h4>
                           <pre className="text-sm whitespace-pre-wrap font-body bg-muted/50 p-3 rounded-md">{p.driveLinks || "Não informado"}</pre>
                        </div>

                    </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
            {products.length === 0 && (
                <div className="text-center py-16 text-muted-foreground border-2 border-dashed rounded-lg">
                    <Package className="mx-auto h-12 w-12" />
                    <h3 className="mt-4 text-lg font-medium">Nenhum produto cadastrado</h3>
                    <p className="mt-1 text-sm">Clique em "Adicionar Produto" para começar a gerenciar.</p>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
