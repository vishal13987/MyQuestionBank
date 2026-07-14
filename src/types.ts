/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Difficulty = 'Junior' | 'Mid' | 'Senior (10+ YOE)';

export type Category = 
  | 'Data Structures & Algorithms' 
  | 'System Design' 
  | 'Distributed Architectural Patterns'
  | 'ASP.NET Technology';

export interface Flashcard {
  id: string;
  question: string;
  answer: string; // Simple language answer
  detailedExplanation?: string; // Deep-dive explanation for the 10+ YOE standard
  codeSnippet?: string; // Code implementation for DS/Algorithms or patterns
  diagram?: string; // Text-based diagram for System Design/Architecture
  tags: string[];
  difficulty: Difficulty;
  category: Category;
}

export interface CardProgress {
  cardId: string;
  interval: number; // in days
  repetition: number; // consecutive successful reviews
  ease: number; // SM-2 ease factor (default 2.5)
  nextReview: string; // ISO String timestamp
  status: 'New' | 'Learning' | 'Review' | 'Mastered';
  userNotes?: string;
  lastReviewed?: string;
}

export interface UserStats {
  streak: number;
  lastActiveDate?: string;
  totalReviews: number;
}
