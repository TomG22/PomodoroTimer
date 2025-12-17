import { Pomodoro } from './Pomodoro';
import { MS_PER_SEC } from './Constants';

function sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function main() {
    const pomo = new Pomodoro(2 * MS_PER_SEC,
                              1 * MS_PER_SEC);

    console.log("Before start:", pomo.toString());

    pomo.start();

    while (true) {
        console.log(pomo.toString());
        await sleep(100);
    }
}

main();
