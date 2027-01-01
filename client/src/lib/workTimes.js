import { HOURS } from '../constants/hours';
import { todayInAlbania } from './today';

const WEEKDAYS = ['Die', 'Hën', 'Mar', 'Mër', 'Enj', 'Pre', 'Sht']; // getUTCDay() starts on Sunday
const DAYS_AHEAD = 60;

// The hours a provider works on a date, without the ones that have already passed today
export const getWorkHours = ({ startTime, endTime }, date) => {
    const now = new Date().toLocaleTimeString('sv-SE', { timeZone: 'Europe/Tirane' });

    return HOURS.filter((hour) => {
        const isWorking =
            startTime < endTime
                ? hour >= startTime && hour < endTime
                : hour >= startTime || hour < endTime; // works past midnight
        return isWorking && (date !== todayInAlbania() || hour > now);
    });
};

// The next dates when a provider works, for example ["2027-01-08", "2027-01-09"]
export const getWorkDates = (provider) => {
    const [year, month, day] = todayInAlbania().split('-').map(Number);

    return Array.from({ length: DAYS_AHEAD }, (_, index) =>
        new Date(Date.UTC(year, month - 1, day + index)).toISOString().slice(0, 10),
    ).filter(
        (date) =>
            provider.workdays.includes(WEEKDAYS[new Date(date).getUTCDay()]) &&
            getWorkHours(provider, date).length > 0,
    );
};
