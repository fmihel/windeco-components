/* eslint-disable array-callback-return */
import translate from './translate';

class TimerClass {
    constructor() {
        this.startTime = (new Date()).getTime();
    }

    time() {
        return (new Date()).getTime();
    }

    // время в сек от начала сеанса
    sec() {
        return this.millisec() / 1000;
    }

    // время в мсек от начала сеанса
    millisec() {
        return (this.time() - this.startTime);
    }

    /** вызывает onStep в течении timeMSec с интервалом
     * deltaMSec. параметры changesParams пересчитываются на каждом шаге,
     * с учетом прошедшего времени.
     *
    */
    step({
        onStart = undefined,
        onStep = undefined,
        onStop = undefined,
        timeMSec = 1000,
        deltaMSec = 10,
        changeParams = {
            // len:{from:10,to:20} (10->20)
        },
    }) {
        const start = this.millisec();
        const stop = start + timeMSec;
        let current = start;

        const params = {};
        const names = Object.keys(changeParams);
        names.map((name) => { params[name] = changeParams[name].from; });

        const _step = () => {
            names.map((name) => {
                params[name] = (current >= stop) ? changeParams[name].to : translate(current, start, stop, changeParams[name].from, changeParams[name].to);
            });
        };
        if (onStart) {
            onStart(params);
        }
        if (onStep) {
            onStep(params);
        }

        const interval = setInterval(() => {
            const nowtime = this.millisec();
            if (nowtime - current >= deltaMSec) {
                current = nowtime;
                _step();
                let stopForced = false;
                if (onStep) {
                    stopForced = (onStep(params) === false);
                }
                if (current >= stop || stopForced) {
                    if (onStop) {
                        onStop(params);
                    }
                    clearInterval(interval);
                }
            }
        }, 1);
    }
}

const timer = new TimerClass();
export default timer;
