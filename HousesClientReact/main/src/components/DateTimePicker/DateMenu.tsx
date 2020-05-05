import React from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';

import { } from '../../common';
import { OrbBackground } from '../animations';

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
                    <div className={`dateItem month`} onClick={() => this.setState({ year: year, pickYear: false })}>
                        <div className="dateDayContent">
                            <div className="dateDayNumber">
                                {year}
                            </div>
                        </div>
                    </div>
                )
        } else if (this.state.pickMonth) {
            title = <a onClick={() => this.setState({ pickYear: true })}>{this.state.year}</a>;
            menu = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((day: string, index: number) =>
                <div className={`dateItem month`} onClick={() => this.selectMonth(index)}>
                    <div className="dateDayContent">
                        <div className="dateDayNumber">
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
                <div onClick={() => this.selectDate(new Date(day))} className={`dateItem day ${day.getMonth() != this.state.month && "notThisMonth"} ${day.toDateString() === this.state.currentDate.toDateString() && "selectedDay"} ${day.toDateString() === new Date().toDateString() && "today"}`}>
                    <div className="dateDayContent">
                        <div className="dateDayNumber">
                            {day.getDate()}
                        </div>
                    </div>
                </div>)
        }
        let headers;
        if (!this.state.pickMonth) {
            headers = <div className="dateHeader">{
                ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((day) =>
                    <div className="dateHeaderDay">
                        <div>{day}</div>
                    </div>)
            }</div>
        }
        return (
            <CSSTransition
                in={true}
                appear={true}
                timeout={300}
                classNames="maxify">
                <div className="dateMenu"
                style={{maxHeight: this.state.pickMonth ? "254px" : "354px"}}>
                    <div>
                        <div className="dateTitle">
                            {title}
                            <div className="dateMonthChanger">
                                <div className="dateMonthChangeIcon" onClick={this.previous}><FontAwesomeIcon icon={faChevronUp}></FontAwesomeIcon></div>
                                <div className="dateMonthChangeIcon" onClick={this.next}> <FontAwesomeIcon icon={faChevronDown}></FontAwesomeIcon></div>
                            </div>
                        </div>
                        {headers}
                        <CSSTransition
                            in={true}
                            appear={true}
                            exit={true}
                            timeout={350}
                            classNames="fade">
                            <OrbBackground className={"dateCalander slideDirection-" + this.state.slideDirection}
                                style={{ height: this.state.pickMonth ? "180px" : "240px" }}>
                                <TransitionGroup>
                                    <CSSTransition
                                        key={`${this.state.year}-${this.state.month}`}
                                        timeout={300}
                                        classNames={"slide"}>
                                        <div className="dateItemWrapper">
                                            {menu}
                                        </div>
                                    </CSSTransition>
                                </TransitionGroup>
                            </OrbBackground>
                        </CSSTransition>
                    </div>
                </div >
            </CSSTransition>
        )
    }
}