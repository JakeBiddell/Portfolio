import React from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronUp, faChevronDown } from '@fortawesome/free-solid-svg-icons';

import css from './dateMenu.style.scss';
import { OrbBackground, Maxify, FadeIn } from '../../animations';

interface DateMenuProps {
    // css: {
    //     menu: string;
    //     header: string;
    //     monthChanger: string;
    //     itemWrap: string;
    //     slideDirectionUp: string;
    //     slideDirectionDown: string;
    //     calander: string;
    //     day: string;
    //     month: string;
    //     year: string;
    //     slide: string;
    //     slideEnter: string;
    //     slideEnterActive: string;
    //     slideExit: string;
    //     slideExitActive: string;
    //     item: string;
    //     content: string;
    //     value: string;
    //     notThisMonth: string;
    //     selectedDay: string;
    //     today: string;
    // };
}

interface DateTimeState {
    currentDate: Date;
    pickMonth: boolean;
    pickYear: boolean;
    year: number;
    month: number;
    slideDirection: string;
}


export default class DateMenu extends React.Component<DateMenuProps, DateTimeState>{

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
            slideDirection: css.slideDirectionUp,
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
            slideDirection: css.slideDirectionDown,
        });
    }

    private selectMonth = (month: number) => this.setState({
        pickMonth: false,
        month: month,
        slideDirection: "na"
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
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const weeks = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
        if (this.state.pickYear) {
            const yearArray = this.createYearArray();
            title = <a onClick={() => this.setState({ pickYear: true })}>{`${yearArray[0]} - ${yearArray[yearArray.length - 1]}`}</a>;
            menu = yearArray.map((year) =>
                <div className={`${css.item} ${css.year}`} onClick={() => this.setState({ year: year, pickYear: false, slideDirection: "na" })}>
                    <div className={css.content}>
                        <div className={css.value}>
                            {year}
                        </div>
                    </div>
                </div>
            )
        } else if (this.state.pickMonth) {
            title = <a onClick={() => this.setState({ pickYear: true })}>{this.state.year}</a>;
            menu = months.map((day: string, index: number) =>
                <div className={`${css.item} ${css.month}`} onClick={() => this.selectMonth(index)}>
                    <div className={css.content}>
                        <div className={css.value}>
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
            menu = days.map((day) => {
                let cssString = `${css.item} ${css.day}`;
                if (day.getMonth() != this.state.month)
                    cssString += ` ${css.notThisMonth}`;
                if (day.toDateString() === this.state.currentDate.toDateString())
                    cssString +=  ` ${css.selectedDay}`;
                if (day.toDateString() === new Date().toDateString())
                    cssString +=  ` ${css.today}`;
                return <div onClick={() => this.selectDate(new Date(day))} className={cssString}>
                    <div className={css.content}>
                        <div className={css.value}>
                            {day.getDate()}
                        </div>
                    </div>
                </div>
            })
        }
        let headers;
        if (!this.state.pickMonth) {
            headers = <div className={css.itemWrap}>{
                weeks.map((day) =>
                    <div className={`${css.item} ${css.header}`}>
                        <div>{day}</div>
                    </div>)
            }</div>
        }
        const pickerType = this.state.pickMonth ? this.state.pickYear ? css.year : css.month : css.day;
        return (
            <Maxify>
                <div className={`${css.menu} ${pickerType}`}>
                    {title}
                    <FontAwesomeIcon className={css.monthChanger} onClick={this.previous} icon={faChevronUp}></FontAwesomeIcon>
                    <FontAwesomeIcon className={css.monthChanger} onClick={this.next} icon={faChevronDown}></FontAwesomeIcon>
                    {headers}
                    <FadeIn>
                        <OrbBackground className={`${css.calander} ${this.state.slideDirection}`}>
                            <TransitionGroup>
                                <CSSTransition
                                    key={`${this.state.year}-${this.state.month}`}
                                    timeout={300}
                                    classNames={{
                                        enter: css.slideEnter,
                                        enterActive: css.slideEnterActive,
                                        exit: css.slideExit,
                                        exitActive: css.slideExitActive,

                                    }}>
                                    <div className={`${pickerType} ${css.slide} ${css.itemWrap}`}>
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
