import type { Dispatch } from "react"

export interface IEvent {
    id: string
    title: string
    date: string
    time: string
    type: EventTypes
    composer: string
    cover: string
}


export enum EventTypes {
    opera,
    ballet
}

export enum FilterTypes {
    all = "all",
    opera = "opera",
    ballet = "ballet"
}


export interface IState {
    events: IEvent[]
    filter: FilterTypes.all
    editable: string
}

export enum ActionTypes {
    setEvents,
    addEvent,
    filterEvents,
    setEditable,
    updateEditable,
    deleteEvent
}


export interface Action {
    type: ActionTypes
    payload: unknown
}

export interface IContext {
     state: IState
     dispatch: Dispatch<Action>
}