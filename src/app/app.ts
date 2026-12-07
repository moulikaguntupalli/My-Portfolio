import { Component, HostListener, computed, effect, inject, signal, afterNextRender } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Icon } from './icon';
import { AutoFocus, Reveal } from './directives';
import { RESUME_PDF } from './resume-pdf';
import { LOGOS } from './logos';
import {
  CORE_TECH, CREDENTIALS, EDUCATION, EXPERIENCE, FOCUS_DOMAINS, IMPACT, ORDER, P, PROJECTS,
  RESUME_SKILLS, SKILLS, SKILL_CATEGORIES, Project, SectionId,
} from './data';

type View = 'recruiter' | 'engineer';
interface PaletteItem { group: string; label: string; hint: string; icon: string; keywords: string; run: () => void; }

@Component({
  selector: 'app-root',
  imports: [Icon, Reveal, AutoFocus],
  templateUrl: './app.html',
})
export class App {
  readonly P = P;
  readonly LOGOS = LOGOS;
  readonly EXPERIENCE = EXPERIENCE;
  readonly PROJECTS = PROJECTS;
  readonly CREDENTIALS = CREDENTIALS;
  readonly RESUME_SKILLS = RESUME_SKILLS;
  readonly EDUCATION = EDUCATION;
  readonly FOCUS_DOMAINS = FOCUS_DOMAINS;
  readonly CORE_TECH = CORE_TECH;
  readonly IMPACT = IMPACT;
  readonly CATS = ['All', ...SKILL_CATEGORIES];
  readonly resumeUrl = inject(DomSanitizer).bypassSecurityTrustUrl(RESUME_PDF);
  readonly isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
  readonly kbd = this.isMac ? '⌘K' : 'Ctrl K';

  readonly navItems: { id: string; label: string }[] = [
    { id: 'overview', label: 'Overview' }, { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' }, { id: 'skills', label: 'Skills' },
    { id: 'resume', label: 'Resume' }, { id: 'contact', label: 'Contact' },
  ];

  theme = signal<'light' | 'dark'>(
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark') ? 'dark' : 'light',
  );
  view = signal<View>('recruiter');
  order = computed<SectionId[]>(() => ORDER[this.view()]);
  active = signal('overview');

  filter = signal<string>('All');
  skills = computed(() => SKILLS.filter((s) => this.filter() === 'All' || s.cat === this.filter()));
  highlight = signal('');

  expanded = signal<Record<string, boolean>>({ tcs: true });
  drawer = signal<Project | null>(null);

  paletteOpen = signal(false);
  query = signal('');
  cursor = signal(0);
  toast = signal('');
  private toastTimer: ReturnType<typeof setTimeout> | undefined;

  private items: PaletteItem[] = [
    ...this.navItems.map((n): PaletteItem => ({ group: 'Sections', label: n.label, hint: 'Jump to section', icon: 'arrow-right', keywords: n.id, run: () => this.goTo(n.id) })),
    { group: 'Sections', label: 'Credentials & Milestones', hint: 'Jump to section', icon: 'arrow-right', keywords: 'education degree highlights', run: () => this.goTo('credentials') },
    ...PROJECTS.map((p): PaletteItem => ({ group: 'Projects', label: p.title, hint: `${p.domain} · ${p.timeline}`, icon: 'layers', keywords: p.stack.join(' ') + ' ' + p.company, run: () => this.openProject(p) })),
    ...SKILLS.map((s): PaletteItem => ({ group: 'Skills', label: s.name, hint: s.cat, icon: 'code', keywords: s.ctx, run: () => this.jumpToSkill(s.name, s.cat) })),
    { group: 'Actions', label: 'Switch to Recruiter view', hint: 'Impact, timeline, resume first', icon: 'user', keywords: 'perspective', run: () => this.view.set('recruiter') },
    { group: 'Actions', label: 'Switch to Engineer view', hint: 'Architecture and stack first', icon: 'code', keywords: 'perspective', run: () => this.view.set('engineer') },
    { group: 'Actions', label: 'Toggle light / dark mode', hint: 'Theme', icon: 'moon', keywords: 'theme dark light', run: () => this.toggleTheme() },
    { group: 'Actions', label: 'Copy email address', hint: P.email, icon: 'copy', keywords: 'contact mail', run: () => this.copyEmail() },
    { group: 'Actions', label: 'Print / Save resume as PDF', hint: 'Opens print dialog', icon: 'printer', keywords: 'download pdf', run: () => { this.goTo('resume'); setTimeout(() => window.print(), 700); } },
    { group: 'Actions', label: 'Open LinkedIn', hint: P.linkedinLabel, icon: 'linkedin', keywords: 'social', run: () => window.open(P.linkedin, '_blank', 'noopener') },
  ];

  results = computed(() => {
    const q = this.query().trim().toLowerCase();
    const list = this.items.filter((i) => !q || (i.label + ' ' + i.keywords + ' ' + i.group).toLowerCase().includes(q)).slice(0, 14);
    const groups: { name: string; rows: { item: PaletteItem; idx: number }[] }[] = [];
    list.forEach((item, idx) => {
      let g = groups.find((x) => x.name === item.group);
      if (!g) { g = { name: item.group, rows: [] }; groups.push(g); }
      g.rows.push({ item, idx });
    });
    return { list, groups };
  });

  constructor() {
    effect(() => {
      const dark = this.theme() === 'dark';
      document.documentElement.classList.toggle('dark', dark);
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignore */ }
    });
    effect(() => {
      document.body.style.overflow = this.paletteOpen() || this.drawer() ? 'hidden' : '';
    });
    afterNextRender(() => this.onScroll());
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      this.paletteOpen() ? this.closePalette() : this.openPalette();
    } else if (e.key === 'Escape') {
      if (this.paletteOpen()) this.closePalette(); else if (this.drawer()) this.drawer.set(null);
    }
  }

  @HostListener('window:scroll')
  onScroll() {
    const ids = ['overview', ...this.order(), ];
    let cur = 'overview';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.35) cur = id;
    }
    if (cur === 'credentials') cur = 'experience';
    this.active.set(cur);
  }

  toggleTheme() { this.theme.update((t) => (t === 'dark' ? 'light' : 'dark')); }
  setView(v: View) { this.view.set(v); setTimeout(() => this.onScroll(), 50); }

  goTo(id: string) {
    this.closePalette();
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 30);
  }
  openPalette() { this.query.set(''); this.cursor.set(0); this.paletteOpen.set(true); }
  closePalette() { this.paletteOpen.set(false); }
  onQuery(v: string) { this.query.set(v); this.cursor.set(0); }
  onPaletteKey(e: KeyboardEvent) {
    const n = this.results().list.length;
    if (e.key === 'ArrowDown') { e.preventDefault(); this.cursor.update((c) => (c + 1) % Math.max(n, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); this.cursor.update((c) => (c - 1 + n) % Math.max(n, 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); this.runItem(this.results().list[this.cursor()]); }
  }
  runItem(item?: PaletteItem) {
    if (!item) return;
    this.closePalette();
    setTimeout(() => item.run(), 30);
  }

  jumpToSkill(name: string, cat: string) {
    this.filter.set(cat);
    this.highlight.set(name);
    this.goTo('skills');
    setTimeout(() => this.highlight.set(''), 3200);
  }
  openProject(p: Project) { this.drawer.set(p); }
  openFirstProject() { this.drawer.set(PROJECTS[0]); }
  toggleRole(id: string) { this.expanded.update((m) => ({ ...m, [id]: !m[id] })); }
  isOpen(id: string) { return !!this.expanded()[id]; }

  async copyEmail() {
    try { await navigator.clipboard.writeText(P.email); }
    catch {
      const t = document.createElement('textarea'); t.value = P.email; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      t.remove();
    }
    this.showToast('Copied!');
  }
  showToast(msg: string) {
    this.toast.set(msg);
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toast.set(''), 2000);
  }
  print() { window.print(); }
}
