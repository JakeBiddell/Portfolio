import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import './TestPage.style.css';
import { } from '../common';

export default () => {


    return <div id="testPage">
        <DateTimeButton></DateTimeButton>>
    </div>
}


interface DateTimeButtonProps {

}

interface DateTimeButtonState {
    isMenuOpen: boolean;
}

class DateTimeButton extends React.Component<DateTimeButtonProps, DateTimeButtonState> {
    constructor(props) {
        super(props);
        this.state = ({
            isMenuOpen: false,
        })
    }
    public DateTime: Date = new Date();

    render = () =>
        <div>
            <button onClick={() => this.setState({ isMenuOpen: !this.state.isMenuOpen })}>{this.DateTime.toDateString()}</button>
            {this.state.isMenuOpen && <DateTimeMenu></DateTimeMenu>}
        </div>

}

interface DateTimeMenuProps {

}

interface DateTimeMenuState {
    currentDate: Date;
    mouseX: number;
    mouseY: number;
    year: number;
    month: number;
}

class DateTimeMenu extends React.Component<DateTimeMenuProps, DateTimeMenuState>{

    constructor(props) {
        super(props);
        const currentDate = new Date();
        this.state = ({
            currentDate: currentDate,
            mouseX: 0,
            mouseY: 0,
            year: currentDate.getFullYear(),
            month: currentDate.getMonth(),
        });
        const test = this.createDateArray();
        console.log(test)
        this.UpdateOrb = this.UpdateOrb.bind(this);
        this.previousMonth = this.previousMonth.bind(this);
        this.nextMonth = this.nextMonth.bind(this);
        this.GetFirstDayOfMonth = this.GetFirstDayOfMonth.bind(this);
    }

    private divElement;

    private GetFirstDayOfMonth = (): Date => new Date(Date.parse(`${this.state.year}-${this.state.month + 1}-01`));

    private GetFirstDayOfCalanderMonth(): Date {
        const firstDay = this.GetFirstDayOfMonth();
        return firstDay.addDays(-(firstDay.getDay() === 0 ? 7 : firstDay.getDay()) + 1);
    }

    private createDateArray() {
        const dates: Date[] = [];
        const isInMonth = (date) => {
            const month = date.getMonth();
            return this.state.month === 0
                ? month === 0 || month === 11
                : this.state.month === 11
                    ? month === 10 || month === 11
                    : month <= this.state.month
        }
        for (let cDate = this.GetFirstDayOfCalanderMonth(); isInMonth(cDate) || cDate.getDay() != 1; cDate = cDate.addDays(1))
            dates.push(cDate);
        return dates;
    }

    private UpdateOrb(e) {
        var rect = this.divElement.getBoundingClientRect();
        this.setState({ mouseX: e.clientY - rect.y + window.scrollY });
        this.setState({ mouseY: e.clientX - rect.x + window.scrollX });
    }

    private selectDate = (date: Date) => this.setState({ currentDate: date });

    private previousMonth = () =>
        this.state.month === 0
            ? this.setState({ month: 11, year: this.state.year - 1 })
            : this.setState({ month: this.state.month - 1 });

    private nextMonth = () =>
        this.state.month === 11
            ? this.setState({ month: 0, year: this.state.year + 1 })
            : this.setState({ month: this.state.month + 1 });

    render = () =>
        <div className="dateTimeMenu">
            <div>
                <div className="dateTimeTitle">
                    <span>{this.GetFirstDayOfMonth().getMonthName()} {this.state.year}</span>
                    <div className="dateTimeMonthChanger">
                        <div className="dateTimeMonthChangeIcon" onClick={this.nextMonth}><FontAwesomeIcon icon={faChevronUp}></FontAwesomeIcon></div>
                        <div className="dateTimeMonthChangeIcon" onClick={this.previousMonth}> <FontAwesomeIcon icon={faChevronDown}></FontAwesomeIcon></div>
                    </div>
                </div>

            </div>
            <div className="dateTimeCalander" onMouseMove={this.UpdateOrb} ref={(divElement) => { this.divElement = divElement }}>
                <div className="dateTimeOrb" style={
                    {
                        top: `${this.state.mouseX}px`,
                        left: `${this.state.mouseY}px`
                    }}></div>
                {
                    this.createDateArray().map((day: Date) =>
                        <div onClick={() => this.selectDate(day)} className={`dateTimeDay ${day.getMonth() != this.state.month && "notThisMonth"} ${day.toDateString() === this.state.currentDate.toDateString() && "selectedDay"} ${day.toDateString() === new Date().toDateString() && "today"}`}>
                            <div className="dateTimeDayContent">
                                <div className="dateTimeDayNumber">
                                    {day.getDate()}
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
}