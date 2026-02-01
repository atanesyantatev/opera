import { FilterTypes, type IState } from "./types";

export const initialState:IState = {
    events: [],
    filter: FilterTypes.all,
    editable: ""
}