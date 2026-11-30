// breakout-rooms-v2 (Nov 2026): the server-owned breakout timer on screen. The deadline lives in mediasfu-shared's
// timer store, which breakoutRoomUpdated fills from the server's updates.
import { ChangeDetectorRef, Component, Directive, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  BREAKOUT_DURATION_CHOICES,
  BREAKOUT_WARNING_MS,
  breakoutRemainingMs,
  formatBreakoutRemaining,
  subscribeBreakoutTimer,
} from 'mediasfu-shared';

/** Ticks once a second while mounted and re-reads the time left. */
@Directive()
abstract class BreakoutCountdownBase implements OnInit, OnDestroy {
  remaining: number | null = breakoutRemainingMs();
  private unsubscribe: (() => void) | null = null;
  private interval: ReturnType<typeof setInterval> | null = null;

  constructor(protected cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const tick = () => {
      this.remaining = breakoutRemainingMs();
      this.cdr.markForCheck();
    };
    this.unsubscribe = subscribeBreakoutTimer(tick);
    this.interval = setInterval(tick, 1000);
    tick();
  }

  ngOnDestroy(): void {
    this.unsubscribe?.();
    if (this.interval) clearInterval(this.interval);
  }

  get warning(): boolean {
    return this.remaining !== null && this.remaining <= BREAKOUT_WARNING_MS;
  }

  get label(): string {
    return formatBreakoutRemaining(this.remaining);
  }
}

/** Time left, e.g. "4:05". Renders nothing when no timer runs; red in the last minute. */
@Component({
  selector: 'app-breakout-countdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span
      *ngIf="remaining !== null"
      role="timer"
      [attr.aria-live]="warning ? 'polite' : 'off'"
      [attr.data-warning]="warning ? 'true' : null"
      [ngStyle]="{ 'font-variant-numeric': 'tabular-nums', 'font-weight': warning ? 700 : null, color: warning ? '#d64545' : null, 'font-size': fontSize }"
      >{{ prefix ? prefix + ' ' : '' }}{{ label }}</span
    >
  `,
})
export class BreakoutCountdownComponent extends BreakoutCountdownBase {
  /** Text before the time, e.g. "Ends in". */
  @Input() prefix = '';
  @Input() fontSize: string | null = null;

  constructor(cdr: ChangeDetectorRef) {
    super(cdr);
  }
}

/** The host's timer controls: a length before starting; while running, the time left and +5 min. */
@Component({
  selector: 'app-breakout-timer-controls',
  standalone: true,
  imports: [CommonModule, BreakoutCountdownComponent],
  template: `
    <div class="breakout-timer" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:8px 0">
      <ng-container *ngIf="!running; else runningTpl">
        <label for="breakoutDuration">Timer:</label>
        <select
          id="breakoutDuration"
          [class]="selectClass"
          [value]="durationSeconds"
          (change)="onDuration($event)"
        >
          <option *ngFor="let choice of choices" [value]="choice.seconds" [selected]="choice.seconds === durationSeconds">
            {{ choice.label }}
          </option>
        </select>
      </ng-container>
      <ng-template #runningTpl>
        <span *ngIf="remaining === null">No timer</span>
        <app-breakout-countdown *ngIf="remaining !== null" prefix="Ends in"></app-breakout-countdown>
        <button type="button" [class]="buttonClass" (click)="extend.emit(300)">+5 min</button>
      </ng-template>
    </div>
  `,
})
export class BreakoutTimerControlsComponent extends BreakoutCountdownBase {
  /** Breakout rooms are running (time left and +5 min) or not yet (the timer length). */
  @Input() running = false;
  @Input() durationSeconds = 0;
  @Input() selectClass = 'form-control';
  @Input() buttonClass = 'btn';
  @Output() durationSecondsChange = new EventEmitter<number>();
  @Output() extend = new EventEmitter<number>();

  readonly choices = BREAKOUT_DURATION_CHOICES;

  constructor(cdr: ChangeDetectorRef) {
    super(cdr);
  }

  onDuration(event: Event): void {
    this.durationSecondsChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
