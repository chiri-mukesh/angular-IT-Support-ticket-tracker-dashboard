import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Status = 'Open' | 'In Progress' | 'Resolved';
interface Ticket { id: number; title: string; application: string; priority: 'Low' | 'Medium' | 'High' | 'Critical'; status: Status; createdAt: string; }
const initial: Ticket[] = [
  { id: 1001, title: 'Billing application not responding', application: 'Billing', priority: 'Critical', status: 'Open', createdAt: '2026-12-22' },
  { id: 1002, title: 'Login failure for users', application: 'Customer Portal', priority: 'High', status: 'In Progress', createdAt: '2026-12-21' },
  { id: 1003, title: 'Report export issue', application: 'Reporting', priority: 'Medium', status: 'Resolved', createdAt: '2026-12-20' }
];
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./app.component.html'})
export class AppComponent {
  tickets = signal<Ticket[]>(this.load());
  search = signal('');
  filter = signal('All');
  title = ''; application = ''; priority: Ticket['priority'] = 'Medium';
  filtered = computed(() => this.tickets().filter(t => (this.filter() === 'All' || t.status === this.filter()) && `${t.title} ${t.application} ${t.id}`.toLowerCase().includes(this.search().toLowerCase())));
  count = (s: Status) => this.tickets().filter(t => t.status === s).length;
  load(): Ticket[] { try { const raw = localStorage.getItem('support-tickets'); const parsed: unknown = raw ? JSON.parse(raw) : null; return Array.isArray(parsed) ? parsed as Ticket[] : initial; } catch { return initial; } }
  save(items: Ticket[]) { this.tickets.set(items); localStorage.setItem('support-tickets', JSON.stringify(items)); }
  add() { const title = this.title.trim(); const application = this.application.trim(); if (!title || !application) return; const nextId = Math.max(1000, ...this.tickets().map(t => t.id)) + 1; this.save([{id:nextId,title,application,priority:this.priority,status:'Open',createdAt:new Date().toISOString().slice(0,10)},...this.tickets()]); this.title=''; this.application=''; this.priority='Medium'; }
  update(id: number, status: Status) { this.save(this.tickets().map(t => t.id === id ? {...t,status} : t)); }
  remove(id: number) { if (confirm('Delete this ticket?')) this.save(this.tickets().filter(t => t.id !== id)); }
  reset() { if (confirm('Restore sample tickets? This replaces current tickets.')) this.save(initial); }
}
