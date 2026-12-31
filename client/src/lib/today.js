// The Swedish format gives "2027-01-03", which can be compared as text
export const todayInAlbania = () =>
    new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Tirane' });
