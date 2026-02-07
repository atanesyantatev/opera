import axios from "axios"
import { FilterTypes, type IEvent } from "./types"

const URL = "http://localhost:3005/events/"

export const getEvents = async (type: FilterTypes): Promise<IEvent[]> => {
    const response = await axios.get(
        URL + (type !== FilterTypes.all ? "?type=" + type : "")
    )
    return response.data
}


export const getEventById = async (id: string): Promise<IEvent> => {
    const response = await axios.get(URL + id);
    return response.data;
}


export const updateEvent = async (body: IEvent): Promise<IEvent> => {
    const response = await axios.put(URL + body.id, body);
    return response.data;
}


export const deleteEvent = async (id: string): Promise<IEvent> => {
    const response = await axios.delete(URL + id);
    return response.data;
}

