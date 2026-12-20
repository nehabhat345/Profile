import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';



import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';

import { trigger, transition, animate, style, stagger, query } from '@angular/animations';

type ProfileChatMessage = {
  sender: 'assistant' | 'visitor';
  text: string;
};

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [CommonModule, RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css'
// })

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterOutlet,
      MatCardModule,
      MatButtonModule,
      MatIconModule,
      MatListModule,
      MatDividerModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
    animations: [
    trigger('fadeIn', [
      transition('void => *', [
        style({ opacity: 0 }),
        animate('500ms 0ms', style({ opacity: 1 }))
      ])
    ]),
    trigger('slideIn', [
      transition('void => *', [
        style({ transform: 'translateY(50px)', opacity: 0 }),
        animate('600ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ])
    ]),
    trigger('staggeredList', [
      transition('void => *', [
        query('mat-card', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger('100ms', animate('600ms 300ms', style({ opacity: 1, transform: 'translateY(0)' })))
        ])
      ])
    ])
  ]
})
export class AppComponent {
  @ViewChild('assistantMessages') private assistantMessagesElement?: ElementRef<HTMLElement>;

  name = 'Neha Bhat';
  title = 'Senior Software Engineer | UI Engineering | Backend Integration';
  chatOpen = false;
  chatInput = '';
  showQuickQuestions = true;
  chatMessages: ProfileChatMessage[] = [
    {
      sender: 'assistant',
      text: "Hi, I'm Neha's Profile Assistant. Ask me about her experience, UI engineering, backend integration, AI projects, or how to get in touch."
    }
  ];
  quickQuestions = [
    'Tell me about Neha’s UI engineering work',
    'How does she integrate UI and backend services?',
    'What AI projects has she worked on?',
    'Which roles is Neha targeting?',
    'How can I contact Neha?'
  ];
  contactDetails = {
    email: 'nehabhat345@gmail.com',
    phone: '+6582877436',
    linkedin: 'https://www.linkedin.com/in/neha-bhat-855441105/',
    github: 'https://github.com/nehabhat345'
  };

  skills = [
    'Senior Software Engineering',
    'UI Engineering',
    'Frontend Modernisation',
    'Backend Integration',
    'REST API Integration',
    'UI Team Leadership',
    'Stakeholder Presentations',
    'Java & Spring Boot',
    'Angular',
    'React',
    'AWS',
    'Microservices',
    'OIDC / SSO',
    'Data Lineage',
    'Control-M',
    'Docker & Kubernetes',
    'Oracle SQL',
    'Hugging Face',
    'Machine Learning POCs'
  ];
  experience = [
    {
      position: 'Senior Software Engineer',
      company: 'Credit Agricole Corporate & Investment Bank',
      duration: 'May 2022 - Present',
      description: 'Developing Trade Finance applications using Java, Angular and Spring Boot.'
    },
    {
      position: 'Senior Engineer',
      company: 'L&T Technology Services',
      duration: 'Feb 2021 - May 2022',
      description: 'Worked on building responsive Media web applications using React'
    },    
    {
      position: 'Software Engineer',
      company: 'Newgen Software Technologies',
      duration: 'April 2019 - Jan 2021',
      description: 'Developed Trade Finance applications using Java, Angular and Javascript.'
    },
    {
      position: 'Software Developer',
      company: 'Silverskills Private Limited',
      duration: 'May 2017 - April 2019',
      description: 'Developed applications using Java and React.'
    },
  ];

  sendChatMessage(event: Event): void {
    event.preventDefault();
    const question = this.chatInput.trim();
    if (!question) {
      return;
    }

    this.chatInput = '';
    this.replyTo(question);
  }

  askQuickQuestion(question: string): void {
    this.replyTo(question);
  }

  private replyTo(question: string): void {
    const normalizedQuestion = question.toLowerCase();
    this.showQuickQuestions = false;
    this.chatMessages = [
      ...this.chatMessages,
      { sender: 'visitor', text: question },
      { sender: 'assistant', text: this.getReply(normalizedQuestion) }
    ];
    requestAnimationFrame(() => {
      const messageList = this.assistantMessagesElement?.nativeElement;
      if (messageList) {
        messageList.scrollTop = messageList.scrollHeight;
      }
    });
  }

  private getReply(question: string): string {
    if (/contact|email|whatsapp|reach|message/.test(question)) {
      return 'Use the email or WhatsApp links below to contact Neha directly. They open your chosen app; nothing is sent until you review and send the message.';
    }

    if (/which roles|target role|targeting|career direction/.test(question)) {
      return 'Neha is currently a Senior Software Engineer and is exploring Senior Software Engineer, Technical Lead/Manager, Solution Architect, and AI Transformation Engineer/Specialist roles. Her evidence includes UI and application modernisation, frontend/backend and cloud integration, stakeholder presentations, leading a three-person team, and practical AI-assisted delivery and proof-of-concept work.';
    }

    if (/backend|api|integrat|cloud|aws|microservice|oidc|sso|architecture|architect/.test(question)) {
      return 'As a Senior Software Engineer, Neha integrates Angular and React interfaces with Java/Spring Boot microservices, REST APIs, AWS data services and OIDC/SSO. She also led a frontend migration to modular Angular 21.';
    }

    if (/ai|machine learning|hugging|fraud|model|agent/.test(question)) {
      return 'Neha has completed AI and machine-learning training through ARISA and Hugging Face. Her document-fraud proof of concept turned a standalone Python prototype into a responsive Angular application using Tesseract OCR, TensorFlow and Node.js NLP, without relying on external LLM APIs.';
    }

    if (/ui|ux|front.?end|angular|react|design|user experience/.test(question)) {
      return 'Neha builds and modernises Angular and React interfaces, led a frontend migration to modular Angular 21, and shapes UI mockups with stakeholders. She steps into UI team leadership and code reviews when needed.';
    }

    if (/lead|team|manager|stakeholder|presentation|workshop|role|job/.test(question)) {
      return 'Neha steps into UI team leadership and reviews when needed, presents design and implementation options to business stakeholders, and has led a three-person engineering team. She is exploring Technical Lead/Manager, Solution Architect and AI Transformation roles as well as senior software engineering opportunities.';
    }

    if (/experience|career|years|background/.test(question)) {
      return 'Neha has 9.5+ years of experience across banking and enterprise technology, focused on UI engineering, frontend-to-backend integration, cloud services, AI proof-of-concept work and team leadership.';
    }

    return 'I don’t have that detail in the public profile yet. I can help with Neha’s experience, engineering background, projects, credentials or contact options.';
  }
}


// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [CommonModule, RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css'
// })
// export class AppComponent {
//   title = 'angular-portfolio';
// }
