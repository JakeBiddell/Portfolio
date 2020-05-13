import React from 'react';

import './TestPage.style.css';
import { DatePickerButton, TimeMenu } from 'components';

export default () => {
    return <div id="testPage">
        <DatePickerButton></DatePickerButton>
        <br/><br/><br/><br/>
        <TimeMenu></TimeMenu>
    </div>
}
