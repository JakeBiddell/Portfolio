import { combineEpics } from "redux-observable";

import { AccountEpics } from './account.epics';
import { PropertyThreadEpics } from './propertyThread.epics';

export const ApplicationEpics = combineEpics(AccountEpics, PropertyThreadEpics);
