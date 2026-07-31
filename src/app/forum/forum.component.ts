import { Component } from '@angular/core';

interface ForumTopic {
  title: string;
  author: string;
  replies: number;
  lastActivity: string;
}

@Component({
  selector: 'app-forum',
  standalone: false,
  templateUrl: './forum.component.html',
  styleUrl: './forum.component.css',
})
export class ForumComponent {
  topics: ForumTopic[] = [
    {
      title: 'Welcome to the Angular forum',
      author: 'Leena',
      replies: 4,
      lastActivity: 'Today',
    },
    {
      title: 'How do modules and routes work?',
      author: 'Rahul',
      replies: 2,
      lastActivity: 'Yesterday',
    },
    {
      title: 'Share your first component',
      author: 'Asha',
      replies: 7,
      lastActivity: 'This week',
    },
  ];
}
