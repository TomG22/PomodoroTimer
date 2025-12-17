import { Timer } from './Timer'
import { MS_PER_MIN } from './Constants'

export class Pomodoro {
    timer: Timer;
    workLength: number;
    breakLength: number;
    pomoFlag = true;

    constructor(workLength = 20 * MS_PER_MIN,
                breakLength = 5 * MS_PER_MIN) {

        this.workLength = workLength;
        this.breakLength = breakLength;

        this.timer = new Timer(this.workLength);

        this.timer.onFinished = () => this.#flipMode();
    }

    #flipMode() {
        this.pomoFlag = !this.pomoFlag;

        const next = this.pomoFlag ? this.workLength : this.breakLength;
        this.timer.setDuration(next);
        this.timer.reset();
    }

    getRemaining() { return this.timer.getRemaining(); }
    start() { this.timer.start(); }
    stop() { this.timer.stop(); }
    reset() { this.timer.reset(); }

    toString(): string {
        return `${this.pomoFlag ? "Pomodoro" : "Break"} Timer: ${this.timer.toString()}`
    }
}
