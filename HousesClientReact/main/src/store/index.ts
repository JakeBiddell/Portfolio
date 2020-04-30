import { createStore, applyMiddleware } from 'redux';
import { composeWithDevTools } from 'redux-devtools-extension';
import { createEpicMiddleware } from 'redux-observable';

import { ApplicationEpics } from './epics';
import { ApplicationReducer } from './reducers';

export * from './actions';
export * from './actiontypes';
export * from './selectors'

const epicMiddleware = createEpicMiddleware();

export const ApplicationStore = () => {
    const store = createStore(
        ApplicationReducer,
        {},
        composeWithDevTools(applyMiddleware(epicMiddleware))
    );
    epicMiddleware.run(ApplicationEpics);
    return store;
}