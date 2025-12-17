import { MS_PER_HR } from "./Constants";

export class Timer {
    onFinished: (() => void) | null = null;
    #intervalId: ReturnType<typeof setInterval> | null = null;
    #duration: number = 0;
    #remaining: number = 0;
    #endTime: number | null = null;

    constructor(time = 0) {
        this.setDuration(time);
        this.setRemaining(time);
    }

    getRemaining(): number {
        if (this.#endTime === null || this.#intervalId == null)
            return this.#remaining;

        this.#remaining = Math.max(0, this.#endTime - Date.now());
        return this.#remaining;
    }

    setDuration(duration: number) {
        if (duration < 0 || duration >= 24 * MS_PER_HR)
            throw new Error("Duration must be between 0 and 24 hours exclusive");

        this.#duration = duration;
    }

    setRemaining(remaining: number) {
        if (remaining < 0 || remaining > this.#duration)
            throw Error("Remaining time must be between 0 and the available duration");

        this.#remaining = remaining;
    }        



    #startInterval() {
        if (this.#intervalId) clearInterval(this.#intervalId);

        this.#intervalId = setInterval(() => {
            if (this.getRemaining() <= 0) {
                this.stop();
                if (this.onFinished) this.onFinished();
            }
        }, 100);
    }

    start() {
        if (this.#endTime === null)
            this.#endTime = Date.now() + this.#duration;

        this.#startInterval();
    }

    stop() {
        if (this.#intervalId) {
            clearInterval(this.#intervalId);
            this.#intervalId = null;
        }
    }

    reset() {
        this.stop();
        this.setRemaining(this.#duration);
    }

    toString(): string {
        const ms = this.getRemaining();
        const totalSecs = Math.floor(ms / 1000);
        const hrs = Math.floor(ms / 3600000);
        const mins = Math.floor((totalSecs % 3600) / 60);
        const secs = totalSecs % 60;

        const msRemaining = ms % 1000;


        return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(msRemaining).padStart(3, '0')}`;
    }
}
