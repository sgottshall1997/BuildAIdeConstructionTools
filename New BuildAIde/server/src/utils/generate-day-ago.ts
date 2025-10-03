export function getDaysSince(dateString: Date) {
    const givenDate = new Date(dateString);
    const currentDate = new Date();

    // Reset time part for accurate full-day difference
    givenDate.setHours(0, 0, 0, 0);
    currentDate.setHours(0, 0, 0, 0);

    const diffTime = currentDate - givenDate;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
}