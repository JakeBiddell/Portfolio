import React from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';

import { } from '../../common';
import { OrbBackground, Maxify, FadeIn } from '../animations';

interface DateMenuProps {

}

interface DateTimeState {
    currentDate: Date;
    pickMonth: boolean;
    pickYear: boolean;
    year: number;
    month: number;
    slideDirection: string;
}

export class DateMenu extends React.Component<DateMenuProps, DateTimeState>{

    constructor(props) {
        super(props);
        const currentDate = new Date();
        this.state = ({
            currentDate: currentDate,
            pickMonth: false,
            pickYear: false,
            year: currentDate.getFullYear(),
            month: currentDate.getMonth(),
            slideDirection: "down",
        });
        this.previous = this.previous.bind(this);
        this.next = this.next.bind(this);
        this.GetFirstDayOfMonth = this.GetFirstDayOfMonth.bind(this);
        this.selectMonth = this.selectMonth.bind(this);
    }
    private GetFirstDayOfMonth = (): Date => new Date(Date.parse(`${this.state.year}-${this.state.month + 1}-01`));

    private GetFirstDayOfCalanderMonth(): Date {
        const firstDay = this.GetFirstDayOfMonth();
        return firstDay.addDays(-(firstDay.getDay() === 0 ? 7 : firstDay.getDay()) + 1);
    }

    private selectDate = (date: Date) => this.setState({ currentDate: date });

    private previous() {
        let state = {};
        if (this.state.pickYear) {
            state = { year: this.state.year - 10 }
        } else if (this.state.pickMonth) {
            state = { year: this.state.year - 1 }
        } else {
            this.state.month === 0
                ? state = { month: 11, year: this.state.year - 1 }
                : state = { month: this.state.month - 1 };
        }
        this.setState({
            ...state,
            slideDirection: "up",
        });
    }

    private next() {
        let state = {};
        if (this.state.pickYear) {
            state = { year: this.state.year + 10 }
        } else if (this.state.pickMonth) {
            state = { year: this.state.year + 1 }
        } else {
            this.state.month === 11
                ? state = { month: 0, year: this.state.year + 1 }
                : state = { month: this.state.month + 1 };
        }
        this.setState({
            ...state,
            slideDirection: "down",
        });
    }

    private selectMonth = (month: number) => this.setState({
        pickMonth: false,
        month: month,
        slideDirection:"na"
    });

    private createYearArray() {
        const startYear = Math.floor(this.state.year / 10) * 10;
        const yearArray: number[] = []
        for (let i = 0; i < 16; i++) {
            yearArray.push(startYear + i)
        }
        return yearArray;
    }


    render = () => {
        let menu: JSX.Element[] = [];
        let title;
        if (this.state.pickYear) {
            const yearArray = this.createYearArray();
            title = <a onClick={() => this.setState({ pickYear: true })}>{`${yearArray[0]} - ${yearArray[yearArray.length - 1]}`}</a>;
            menu =
                yearArray.map((year) =>
                    <div className={`item year`} onClick={() => this.setState({ year: year, pickYear: false, slideDirection:"na" })}>
                        <div className="content">
                            <div className="value">
                                {year}
                            </div>
                        </div>
                    </div>
                )
        } else if (this.state.pickMonth) {
            title = <a onClick={() => this.setState({ pickYear: true })}>{this.state.year}</a>;
            menu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((day: string, index: number) =>
                <div className={`item month`} onClick={() => this.selectMonth(index)}>
                    <div className="content">
                        <div className="value">
                            {day}
                        </div>
                    </div>
                </div>
            )
        } else {
            title = <a onClick={() => this.setState({ pickMonth: true })}>{this.GetFirstDayOfMonth().getMonthName()} {this.state.year}</a>;
            let firstDay = this.GetFirstDayOfCalanderMonth();
            let days: Date[] = [];
            for (let i = 0; i < 42; i++)
                days.push(firstDay.addDays(i));
            menu = days.map((day) =>
                <div onClick={() => this.selectDate(new Date(day))} className={`item day ${day.getMonth() != this.state.month && "notThisMonth"} ${day.toDateString() === this.state.currentDate.toDateString() && "selectedDay"} ${day.toDateString() === new Date().toDateString() && "today"}`}>
                    <div className="content">
                        <div className="value">
                            {day.getDate()}
                        </div>
                    </div>
                </div>)
        }
        let headers;
        if (!this.state.pickMonth) {
            headers = <div className="itemWrap">{
                ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) =>
                    <div className="item header">
                        <div>{day}</div>
                    </div>)
            }</div>
        }
        return (
            <Maxify>
                <div className={"dateMenu " + (this.state.pickMonth ? this.state.pickYear ? "year": "month" : "day")}>
                    {title}
                    <FontAwesomeIcon className="monthChanger" onClick={this.previous} icon={faChevronUp}></FontAwesomeIcon>
                    <FontAwesomeIcon className="monthChanger" onClick={this.next} icon={faChevronDown}></FontAwesomeIcon>
                    {headers}
                    <FadeIn>
                        <OrbBackground className={"calander slideDirection-" + this.state.slideDirection}>
                            <TransitionGroup>
                                <CSSTransition
                                    key={`${this.state.year}-${this.state.month}`}
                                    timeout={300}
                                    classNames={"slide"}>
                                    <div className="itemWrap">
                                        {menu}
                                    </div>
                                </CSSTransition>
                            </TransitionGroup>
                        </OrbBackground>
                    </FadeIn>
                </div>
            </Maxify>
        )
    }
}