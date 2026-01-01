import React from 'react';
import { 
  Box, 
  Layers, 
  Cpu, 
  Globe, 
  LayoutTemplate, 
  MessageSquare, 
  Code2, 
  Zap, 
  Smartphone, 
  BoxSelect, 
  Workflow,
  Search,
  CheckCircle,
  Clock
} from 'lucide-react';

export const GDG_COLORS = {
  blue: '#4285F4',
  red: '#EA4335',
  yellow: '#FBBC04',
  green: '#34A853',
  gray: '#5F6368',
  white: '#FFFFFF',
  background: '#F8F9FA'
};

export const AGENDA_ITEMS = [
  { text: 'What is Flutter and why use it?', icon: <Search className="w-6 h-6 text-[#4285F4]" /> },
  { text: 'Flutter Basics: Widgets', icon: <BoxSelect className="w-6 h-6 text-[#EA4335]" /> },
  { text: 'State Management with Provider', icon: <Cpu className="w-6 h-6 text-[#FBBC04]" /> },
  { text: 'Fetching Data from API', icon: <Globe className="w-6 h-6 text-[#34A853]" /> },
  { text: 'Clean Architecture for Flutter', icon: <Workflow className="w-6 h-6 text-[#4285F4]" /> },
  { text: 'Q&A Session', icon: <MessageSquare className="w-6 h-6 text-[#EA4335]" /> },
];

export const FLUTTER_FEATURES = [
  { title: 'Fast Development', desc: 'Hot Reload lets you see UI changes instantly.', color: '#4285F4', icon: <Zap /> },
  { title: 'Flexible UI', desc: 'Full control over layout and design (pixels).', color: '#EA4335', icon: <LayoutTemplate /> },
  { title: 'High Performance', desc: 'Compiled to native machine code for speed.', color: '#FBBC04', icon: <Cpu /> },
  { title: 'Single Codebase', desc: 'One codebase for Android, iOS, Web, and Desktop.', color: '#34A853', icon: <Layers /> },
];