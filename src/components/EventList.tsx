import { useContext } from "react"
import { Context } from "../lib/Context"
import { Button } from "@mui/material";
import { ActionTypes } from "../lib/types";
import { deleteEvent } from "../lib/api";

export const EventList: React.FC = () => {

    const context = useContext(Context);

    if (!context) {
        throw new Error("Outside Provider...")

    }

    const { state, dispatch } = context;

    const deleteEventFinally = (evId: string) => {
        deleteEvent(evId)
            .then(res => {
                dispatch({ type: ActionTypes.deleteEvent, payload: res.id });
            })
    }

    return <>
        <h2>Event List</h2>
        <div className="list">
            {
                state.events.map(event => <div key={event.id}>
                    <img src={event.cover} />
                    <p>{event.title}</p>
                    <div className="button-group">
                        <Button
                            variant="contained"
                            onClick={() =>
                                dispatch({ type: ActionTypes.setEditable, payload: event.id })
                            }
                            color="primary"
                        >
                            Edit
                        </Button>
                        <Button
                            variant="contained"
                            sx={{ bgcolor: "red" }}
                            onClick={() => deleteEventFinally(event.id)}
                        >
                            Delete
                        </Button>
                    </div>

                </div>)
            }

        </div>
    </>
}