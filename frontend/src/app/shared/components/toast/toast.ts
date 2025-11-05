import { Component, OnInit, OnDestroy, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription, timer } from 'rxjs';
import { NotificationService, Toast } from '../../../core/services/notification.service'; 

@Component({
    selector: 'app-toast',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './toast.html',
    styleUrls: ['./toast.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastComponent implements OnInit, OnDestroy {
    toasts: Toast[] = [];
    private subs = new Subscription();
    private timers = new Map<string, { sub: Subscription, remaining: number, startedAt: number }>();

    constructor(private notif: NotificationService, private cd: ChangeDetectorRef) {}

    ngOnInit() {
        this.subs.add(this.notif.toasts$.subscribe(t => this.addToast(t)));
        this.subs.add(this.notif.dismiss$.subscribe(id => this.removeToast(id)));
    }

    ngOnDestroy() {
        this.subs.unsubscribe();
        this.timers.forEach(t => t.sub.unsubscribe());
    }

    private addToast(t: Toast) {
        if (this.toasts.length >= 5) { this.toasts.shift(); }
        this.toasts.push(t);
        this.cd.markForCheck();
        const ttl = t.ttl ?? 4000;
        const sub = timer(ttl).subscribe(() => this.removeToast(t.id));
        this.timers.set(t.id, { sub, remaining: ttl, startedAt: Date.now() });
    }

    pause(id: string) {
        const meta = this.timers.get(id); if (!meta) return;
        meta.sub.unsubscribe();
        meta.remaining = Math.max(0, meta.remaining - (Date.now() - meta.startedAt));
        this.timers.set(id, meta);
    }

    resume(id: string) {
        const meta = this.timers.get(id); if (!meta) return;
        meta.startedAt = Date.now();
        meta.sub = timer(meta.remaining).subscribe(() => this.removeToast(id));
        this.timers.set(id, meta);
    }

    close(id: string) { this.notif.dismiss(id); }

    private removeToast(id: string) {
        this.toasts = this.toasts.filter(t => t.id !== id);
        this.cd.markForCheck();
        const meta = this.timers.get(id);
        if (meta) { meta.sub.unsubscribe(); this.timers.delete(id); }
    }
}