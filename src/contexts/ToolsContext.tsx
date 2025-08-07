
'use client';

import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Bot, BrainCircuit, FileCode } from 'lucide-react';

export type Tool = {
  id: string;
  name: string;
  description: string;
  href: string;
  icon: React.ReactNode;
};

type ToolsContextType = {
  tools: Tool[];
  setTools: React.Dispatch<React.SetStateAction<Tool[]>>;
  addTool: (tool: Omit<Tool, 'id' | 'icon'>) => void;
  updateTool: (id: string, tool: Omit<Tool, 'id' | 'icon'>) => void;
  deleteTool: (id: string) => void;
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

const ToolsContext = createContext<ToolsContextType | undefined>(undefined);

export const ToolsProvider = ({ children }: { children: ReactNode }) => {
  const [tools, setTools] = useState<Tool[]>(initialTools);

  const addTool = (tool: Omit<Tool, 'id'| 'icon'>) => {
    const newTool = { ...tool, id: Date.now().toString(), icon: <Bot className="h-8 w-8" /> };
    setTools(prev => [...prev, newTool]);
  };

  const updateTool = (id: string, updatedTool: Omit<Tool, 'id'| 'icon'>) => {
    setTools(prev => prev.map(t => (t.id === id ? { ...t, ...updatedTool } : t)));
  };
  
  const deleteTool = (id: string) => {
    setTools(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToolsContext.Provider value={{ tools, setTools, addTool, updateTool, deleteTool }}>
      {children}
    </ToolsContext.Provider>
  );
};

export const useTools = () => {
  const context = useContext(ToolsContext);
  if (context === undefined) {
    throw new Error('useTools must be used within a ToolsProvider');
  }
  return context;
};
