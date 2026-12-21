import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should present the senior software engineering profile title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toContain('Senior Software Engineer');
    expect(app.title).toContain('Backend Integration');
  });

  it('should clearly show the senior technology roles Neha is targeting', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const roleLabels = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.role-targets span')
    ).map(label => label.textContent?.trim());

    expect(roleLabels).toContain('Senior Software Engineer');
    expect(roleLabels).toContain('Senior Technical Lead / Manager');
    expect(roleLabels).toContain('Solution Architect');
    expect(roleLabels).toContain('AI Transformation Engineer / Specialist');
  });

  it('should render the profile owner', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Neha Bhat');
  });

  it('should answer every suggested chatbot question with relevant profile information', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const expectedAnswers = [
      '9.5+ years',
      'Angular',
      'Selected work',
      'Solution Architect',
      'Model Institute of Engineering and Technology',
      'email or WhatsApp links'
    ];

    app.quickQuestions.forEach((question, index) => {
      app.askQuickQuestion(question);
      expect(app.chatMessages[app.chatMessages.length - 1].text).toContain(expectedAnswers[index]);
    });
  });

  it('should hide suggested questions after one is selected', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.chatOpen = true;
    fixture.detectChanges();
    const firstSuggestion = fixture.nativeElement.querySelector(
      '.assistant-suggestions button'
    ) as HTMLButtonElement;

    firstSuggestion.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.assistant-suggestions')).toBeNull();
  });

  it('should match paraphrased questions to relevant profile answers', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const questions = [
      { text: 'Which frameworks does she use for the front end?', expected: 'Angular and React' },
      { text: 'What jobs is she looking for?', expected: 'Solution Architect' },
      { text: 'What qualifications has she completed?', expected: 'ARISA' },
      { text: 'Where did she study?', expected: 'Model Institute of Engineering and Technology' },
      { text: 'What technologies are in her stack?', expected: 'Spring Boot' }
    ];

    questions.forEach(({ text, expected }) => {
      app.askQuickQuestion(text);
      expect(app.chatMessages[app.chatMessages.length - 1].text).toContain(expected);
    });
  });

  it('should respond naturally to greetings and common conversational messages', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    const messages = [
      { text: 'Hello!', expected: 'Hello!' },
      { text: 'How are you?', expected: 'ready to help' },
      { text: 'Thanks!', expected: 'You’re welcome!' },
      { text: 'Goodbye', expected: 'Have a great day' }
    ];

    messages.forEach(({ text, expected }) => {
      app.askQuickQuestion(text);
      expect(app.chatMessages[app.chatMessages.length - 1].text).toContain(expected);
    });
  });

  it('should clearly identify itself as an automated assistant when asked', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    app.askQuickQuestion('Are you a bot?');

    expect(app.chatMessages[app.chatMessages.length - 1].text).toContain('automated assistant');
    expect(app.chatMessages[app.chatMessages.length - 1].text).toContain('not Neha replying live');
  });

  it('should provide topic-based entry points, contextual follow-ups, and a way to restart', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;

    expect(app.quickQuestions).toEqual([
      'Experience',
      'Skills & technology',
      'Projects',
      'Career goals',
      'Education',
      'Contact'
    ]);

    app.askQuickQuestion('Projects');
    expect(app.followUpQuestions).toContain('What technologies were used?');
    expect(app.chatMessages.length).toBe(3);

    app.clearChat();
    expect(app.chatMessages.length).toBe(1);
    expect(app.showQuickQuestions).toBeTrue();
    expect(app.followUpQuestions).toEqual([]);
  });

  it('should render an animated bot avatar and disclose the automated identity', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.chatOpen = true;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.assistant-avatar-art').length).toBe(3);
    expect(compiled.querySelector('.assistant-avatar img')).toBeNull();
    expect(compiled.querySelector('#assistant-title')?.textContent).toBe('Neha’s AI Profile Guide');
    expect(compiled.querySelector('.assistant-kicker')?.textContent).toContain('AUTOMATED PROFILE ASSISTANT');
    expect(compiled.querySelector('.assistant-privacy')?.textContent).toContain('matched locally');
  });

  it('should provide direct email and Singapore phone links in the main contact actions', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const actions = fixture.nativeElement.querySelector('.hero-actions') as HTMLElement;

    expect(actions.querySelector('a[href^="mailto:nehabhat345@gmail.com"]')?.textContent).toContain('Email Neha');
    expect(actions.querySelector('a[href="tel:+6582877436"]')?.textContent).toContain('Call Singapore +65');
  });

  it('should expose only the Singapore WhatsApp contact link', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.componentInstance.chatOpen = true;
    fixture.detectChanges();
    const links = fixture.nativeElement.querySelectorAll('a[href^="https://wa.me/"]') as NodeListOf<HTMLAnchorElement>;
    const phoneLink = fixture.nativeElement.querySelector('.assistant-contact a[href="tel:+6582877436"]') as HTMLAnchorElement;

    expect(Array.from(links).map(link => link.href)).toEqual([
      'https://wa.me/6582877436?text=Hello%20Neha%2C%20I%20found%20your%20portfolio.'
    ]);
    expect(phoneLink.textContent).toBe('Call +65');
  });
});
