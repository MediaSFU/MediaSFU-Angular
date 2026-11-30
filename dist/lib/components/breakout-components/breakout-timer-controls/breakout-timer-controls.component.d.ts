import { ChangeDetectorRef, EventEmitter, OnDestroy, OnInit } from '@angular/core';
import * as i0 from "@angular/core";
/** Ticks once a second while mounted and re-reads the time left. */
declare abstract class BreakoutCountdownBase implements OnInit, OnDestroy {
    protected cdr: ChangeDetectorRef;
    remaining: number | null;
    private unsubscribe;
    private interval;
    constructor(cdr: ChangeDetectorRef);
    ngOnInit(): void;
    ngOnDestroy(): void;
    get warning(): boolean;
    get label(): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<BreakoutCountdownBase, never>;
    static ɵdir: i0.ɵɵDirectiveDeclaration<BreakoutCountdownBase, never, never, {}, {}, never, never, true, never>;
}
/** Time left, e.g. "4:05". Renders nothing when no timer runs; red in the last minute. */
export declare class BreakoutCountdownComponent extends BreakoutCountdownBase {
    /** Text before the time, e.g. "Ends in". */
    prefix: string;
    fontSize: string | null;
    constructor(cdr: ChangeDetectorRef);
    static ɵfac: i0.ɵɵFactoryDeclaration<BreakoutCountdownComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BreakoutCountdownComponent, "app-breakout-countdown", never, { "prefix": { "alias": "prefix"; "required": false; }; "fontSize": { "alias": "fontSize"; "required": false; }; }, {}, never, never, true, never>;
}
/** The host's timer controls: a length before starting; while running, the time left and +5 min. */
export declare class BreakoutTimerControlsComponent extends BreakoutCountdownBase {
    /** Breakout rooms are running (time left and +5 min) or not yet (the timer length). */
    running: boolean;
    durationSeconds: number;
    selectClass: string;
    buttonClass: string;
    durationSecondsChange: EventEmitter<number>;
    extend: EventEmitter<number>;
    readonly choices: {
        label: string;
        seconds: number;
    }[];
    constructor(cdr: ChangeDetectorRef);
    onDuration(event: Event): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BreakoutTimerControlsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BreakoutTimerControlsComponent, "app-breakout-timer-controls", never, { "running": { "alias": "running"; "required": false; }; "durationSeconds": { "alias": "durationSeconds"; "required": false; }; "selectClass": { "alias": "selectClass"; "required": false; }; "buttonClass": { "alias": "buttonClass"; "required": false; }; }, { "durationSecondsChange": "durationSecondsChange"; "extend": "extend"; }, never, never, true, never>;
}
export {};
