import { ActionTypes, type Action, type IEvent, type IState, type  FilterTypes } from "./types";

export const reducer = ( state: IState, action: Action): IState => {
    switch (action.type) {
        case ActionTypes.setEvents:
            return {
                ...state,
                events: action.payload as IEvent[]
            }

        case ActionTypes.filterEvents:
            return {
                ...state,
                filter: action.payload as FilterTypes
            }

        case ActionTypes.addEvent:
            return {
                ...state,
                events: [...state.events, action.payload as IEvent]
            }

        case ActionTypes.setEditable:
            return {
                ...state,
                editable: action.payload as string
            }

        case ActionTypes.updateEditable:
            return {
                ...state,
                events: state.events.map(e => 
                    e.id !== (action.payload as IEvent).id ? e : action.payload as IEvent
                )
            }

        case ActionTypes.deleteEvent:
            return {
                ...state,
                events: state.events.filter( e => e.id !== action.payload as string)
            }

        default:
            return state;
    }
}



