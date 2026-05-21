export enum UserRole {
  LEADER = 'LEADER',
  COLLABORATOR = 'COLLABORATOR',
  UNKNOWN = 'UNKNOWN'
}

export interface DocumentHighlight {
  title: string;
  description: string;
}

export interface DocumentSummaryData {
  title: string;
  overview: string;
  highlights: DocumentHighlight[];
  pagesCount: number;
  readTime: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconType: 'video' | 'document' | 'meeting' | 'info' | 'check' | 'team' | 'clipboard' | 'chart' | 'flag' | 'book' | 'chat' | 'chess';
  colorTheme: {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    badgeText: string;
  };
  whatToDo: string[];
  whatIsExpected: string;
  content: string;
  linkUrl?: string;
  linkLabel?: string;
  documentSummary?: DocumentSummaryData;
}

export interface LibraryItem {
  id: string;
  title: string;
  description: string;
  category: 'Cultura' | 'Benefícios' | 'Estrutura' | 'Negócio' | 'Geral';
  type: 'video' | 'pdf' | 'link';
  url: string;
  thumbnail: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ScheduleDay {
  day: string;
  title: string;
  events: {
    time: string;
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface AIQuestion {
  id: string;
  question: string;
  timestamp: string;
  userRole: UserRole;
  resolved: boolean;
  topic: string;
}

export interface DashboardMetrics {
  totalCollaborators: number;
  startedJourney: number;
  completedJourney: number;
  progressPercentage: number;
  deviceMobilePercentage: number;
}