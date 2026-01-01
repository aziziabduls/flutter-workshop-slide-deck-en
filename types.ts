
// Added React import to resolve "Cannot find namespace 'React'" error when using React.ReactNode
import React from 'react';

export type SlideType = 'title' | 'content' | 'section' | 'code' | 'diagram' | 'closing';

export interface SlideData {
  id: number;
  type: SlideType;
  section?: string;
  title: string;
  subtitle?: string;
  content?: string | string[] | React.ReactNode;
  footer?: string;
  bgColor?: string;
  image?: string;
  code?: string;
}