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

type ProfileKnowledgeEntry = {
  keywords: string[];
  answer: string;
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

  private readonly profileKnowledge: ProfileKnowledgeEntry[] = [
    {
      keywords: ['contact', 'email', 'whatsapp', 'reach', 'message', 'phone', 'linkedin'],
      answer: 'Use the email or WhatsApp links below to contact Neha directly. They open your chosen app; nothing is sent until you review and send the message.'
    },
    {
      keywords: ['target', 'role', 'job', 'opportunity', 'seeking', 'looking', 'career', 'manager', 'architect', 'specialist', 'transformation'],
      answer: 'Neha is currently a Senior Software Engineer and is exploring Senior Software Engineer, Technical Lead/Manager, Solution Architect, and AI Transformation Engineer/Specialist roles. Her evidence includes UI and application modernisation, frontend/backend and cloud integration, stakeholder presentations, leading a three-person team, and practical AI-assisted delivery and proof-of-concept work.'
    },
    {
      keywords: ['backend', 'api', 'integrat', 'cloud', 'aws', 'microservice', 'oidc', 'sso', 'architecture', 'java', 'spring', 'rest', 'identity', 'service'],
      answer: 'As a Senior Software Engineer, Neha integrates Angular and React interfaces with Java/Spring Boot microservices, REST APIs, AWS data services and OIDC/SSO. She also led a frontend migration to modular Angular 21.'
    },
    {
      keywords: ['ai', 'artificial', 'machine', 'learning', 'hugging', 'fraud', 'model', 'agent', 'tensorflow', 'ocr', 'nlp'],
      answer: 'Neha has completed AI and machine-learning training through ARISA and Hugging Face. Her document-fraud proof of concept turned a standalone Python prototype into a responsive Angular application using Tesseract OCR, TensorFlow and Node.js NLP, without relying on external LLM APIs.'
    },
    {
      keywords: ['ui', 'ux', 'front', 'frontend', 'angular', 'react', 'design', 'user', 'experience', 'mockup', 'interface', 'framework'],
      answer: 'Neha builds and modernises Angular and React interfaces, led a frontend migration to modular Angular 21, and shapes UI mockups with stakeholders. She steps into UI team leadership and code reviews when needed.'
    },
    {
      keywords: ['lead', 'team', 'manager', 'stakeholder', 'presentation', 'workshop', 'business', 'review', 'leadership'],
      answer: 'Neha steps into UI team leadership and reviews when needed, presents design and implementation options to business stakeholders, and has led a three-person engineering team. She is exploring Technical Lead/Manager, Solution Architect and AI Transformation roles as well as senior software engineering opportunities.'
    },
    {
      keywords: ['experience', 'career', 'year', 'background', 'banking', 'industry', 'employer'],
      answer: 'Neha has 9.5+ years of experience across banking and enterprise technology, focused on UI engineering, frontend-to-backend integration, cloud services, AI proof-of-concept work and team leadership.'
    },
    {
      keywords: ['project', 'built', 'selected', 'hackathon', 'reporting', 'billing'],
      answer: 'Selected work includes modernising regulatory reporting and data-lineage interfaces with Angular 21, a document-fraud proof of concept using Python, OCR, TensorFlow and NLP, and billing/reporting modernisation with a three-person team.'
    },
    {
      keywords: ['certification', 'certificate', 'credential', 'course', 'hugging', 'arisa', 'udemy', 'hackerrank'],
      answer: 'Neha’s credentials include ARISA AI and machine-learning courses, Hugging Face AI Agents training, Udemy GitHub Copilot for Java/Spring Boot, Google Cloud Java microservices with Spring Boot, and a HackerRank React JS certification.'
    },
    {
      keywords: ['education', 'degree', 'university', 'college', 'language', 'english', 'hindi', 'qualification'],
      answer: 'Neha holds a B.E. in Electronics & Communication from Model Institute of Engineering and Technology (2012–2016). Her listed languages are English and Hindi, both at full professional proficiency.'
    },
    {
      keywords: ['skill', 'technology', 'technologies', 'stack', 'tool', 'programming'],
      answer: 'Neha’s profile highlights Angular, React, Java, Spring Boot, REST APIs, AWS, microservices, OIDC/SSO, Oracle SQL, Control-M, Docker, Kubernetes, Argo CD, Hugging Face and machine-learning proof-of-concept work.'
    }
  ];

  private readonly queryExpansions: Array<{ terms: string[]; add: string[] }> = [
    { terms: ['ui', 'ux', 'frontend', 'front end', 'user interface', 'interface', 'visual design', 'framework'], add: ['ui', 'ux', 'angular', 'react', 'mockup'] },
    { terms: ['backend', 'server side', 'api', 'apis', 'cloud', 'integrate', 'integration'], add: ['backend', 'api', 'aws', 'java', 'spring', 'rest', 'microservice', 'oidc', 'sso'] },
    { terms: ['job', 'jobs', 'looking for', 'seeking', 'target role', 'career direction', 'opportunity'], add: ['target', 'role', 'career', 'manager', 'architect', 'specialist', 'transformation'] },
    { terms: ['artificial intelligence', 'machine learning', 'generative ai', 'ai', 'model'], add: ['ai', 'machine', 'learning', 'hugging', 'fraud', 'tensorflow', 'ocr', 'nlp'] },
    { terms: ['team lead', 'team leadership', 'people manager', 'leadership', 'presentation'], add: ['lead', 'team', 'manager', 'stakeholder', 'presentation', 'business', 'review'] },
    { terms: ['tech stack', 'programming language', 'technology stack', 'technologies', 'tools'], add: ['skill', 'technology', 'stack', 'angular', 'react', 'java', 'spring', 'aws'] },
    { terms: ['qualification', 'qualifications'], add: ['certification', 'credential', 'course', 'arisa'] },
    { terms: ['what did she study', 'where did she study', 'education', 'degree'], add: ['education', 'degree', 'university', 'language', 'english', 'hindi'] },
    { terms: ['get in touch', 'reach out', 'contact details'], add: ['contact', 'email', 'whatsapp', 'phone', 'linkedin'] }
  ];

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
    const normalizedQuestion = question.toLowerCase().replace(/[^\w+#\s]/g, ' ');
    const conversationalInput = normalizedQuestion.trim().replace(/\s+/g, ' ');

    if (/^(hi|hello|hey)( there)?$/.test(conversationalInput)) {
      return 'Hello! I’m Neha’s Profile Assistant. You can ask me about her experience, skills, projects, credentials or contact details.';
    }

    if (/^(good morning|good afternoon|good evening)( there)?$/.test(conversationalInput)) {
      return 'Good day! I’m Neha’s Profile Assistant. What would you like to know about her experience or work?';
    }

    if (/^(how are you|how are you doing)$/.test(conversationalInput)) {
      return 'I’m here and ready to help! Ask me about Neha’s experience, skills, projects, credentials or contact details.';
    }

    if (/^(thanks|thank you|thanks a lot|thank you so much)$/.test(conversationalInput)) {
      return 'You’re welcome! Let me know if you’d like to know anything else about Neha’s profile.';
    }

    if (/^(bye|goodbye|see you|see you later)$/.test(conversationalInput)) {
      return 'Thanks for visiting Neha’s profile. Have a great day!';
    }

    const directQueryTerms = new Set(this.tokenize(normalizedQuestion));
    const queryTerms = new Set(directQueryTerms);

    for (const expansion of this.queryExpansions) {
      if (expansion.terms.some(term => normalizedQuestion.includes(term))) {
        expansion.add.forEach(term => queryTerms.add(term));
      }
    }

    const rankedAnswers = this.profileKnowledge
      .map(entry => ({
        entry,
        score: entry.keywords.reduce(
          (score, keyword) => score
            + (directQueryTerms.has(keyword) ? 2 : 0)
            + (!directQueryTerms.has(keyword) && queryTerms.has(keyword) ? 1 : 0),
          0
        )
      }))
      .sort((left, right) => right.score - left.score);

    if (rankedAnswers[0].score > 0) {
      return rankedAnswers[0].entry.answer;
    }

    return 'I don’t have that detail in the public profile yet. I can help with Neha’s experience, engineering background, projects, credentials or contact options.';
  }

  private tokenize(text: string): string[] {
    const stopWords = new Set([
      'about', 'and', 'are', 'can', 'does', 'for', 'her', 'how', 'is', 'me',
      'neha', 'of', 'she', 'tell', 'the', 'what', 'which', 'who', 'with'
    ]);

    return text
      .split(/\s+/)
      .map(term => term.endsWith('ies')
        ? `${term.slice(0, -3)}y`
        : term.endsWith('s') && !term.endsWith('ss')
          ? term.slice(0, -1)
          : term)
      .filter(term => term.length > 2 && !stopWords.has(term));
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
