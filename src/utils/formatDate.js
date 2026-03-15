const options = {
    weekday: 'long', // 'long', 'short', 'narrow'
    year: 'numeric',
    month: 'long', // 'long', 'short', 'numeric'
    day: 'numeric'
};

export const formatter = new Intl.DateTimeFormat('en-GB', options);