declare global {
    interface Date {
        addDays(days: number): Date;
        getMonthName(): string;
    }
}

Date.prototype.addDays = function (this: Date, days: number): Date {
    const date = new Date(this)
    date.setDate(this.getDate() + days);
    return date;
}

Date.prototype.getMonthName = function (this: Date): string {
    switch (this.getMonth()) {
        case 0:
            return "January";
        case 1:
            return "Febuary";
        case 2:
            return "March";
        case 3:
            return "April";
        case 4:
            return "May";
        case 5:
            return "June";
        case 6:
            return "July";
        case 7:
            return "August";
        case 8:
            return "September";
        case 9:
            return "October";
        case 10:
            return "Novemer";
        case 11:
            return "December";
        default:
            throw "Month must be between 0 & 11";
    }
}

export { };




const months = {

}