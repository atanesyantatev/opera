import { Box, Button, MenuItem, Modal, Select, TextField } from "@mui/material"
import { ActionTypes, FilterTypes, type IEvent } from "../lib/types"
import { useContext, useEffect } from "react"
import { Context } from "../lib/Context"
import { useForm, type SubmitHandler } from "react-hook-form"
import { getEventById, updateEvent } from "../lib/api"

export const EditEvent: React.FC = () => {


    const context = useContext(Context);
    if (!context) {
        throw new Error("Outside Provider...")
    }

    const { state, dispatch } = context;

    const { register, handleSubmit, reset } = useForm<IEvent>();

    useEffect(() => {
        if (state.editable) {
            getEventById(state.editable)
                .then(res => {
                    reset(res)

                })
        }

    }, [state.editable]);


    const handleUpdate: SubmitHandler<IEvent> = (data) => {
        updateEvent(data)
            .then(res => {
                dispatch({ type: ActionTypes.updateEditable, payload: res });
                dispatch({ type: ActionTypes.setEditable, payload: "" })

            })
    }

    return <>

        <Modal open={!!state.editable} onClose={() => dispatch({ type: ActionTypes.setEditable, payload: "" })}>
            <Box
                sx={{
                    width: 400,
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    bgcolor: "rgba(15, 23, 42, 0.9)",
                    p: 4,
                    borderRadius: 3,
                    boxShadow: "0 8px 24px rgba(0,0,0,0.6)",
                    color: "#f0f0f5",
                    backdropFilter: "blur(8px)",
                }}
            >
                <form onSubmit={handleSubmit(handleUpdate)}>
                    <Box my={2}>
                        <TextField
                            label="Title"
                            {...register("title")}
                            fullWidth
                            variant="filled"
                            InputLabelProps={{ style: { color: "#a0aec0" } }}
                            sx={{
                                input: { color: "#e0e0e0" },
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 1,
                                "& .MuiFilledInput-root": {
                                    backgroundColor: "rgba(255,255,255,0.1)",
                                },
                                "&.Mui-focused": {
                                    backgroundColor: "rgba(255,255,255,0.15)",
                                },
                            }}
                        />
                    </Box>

                    <Box my={2}>
                        <TextField
                            label="Date"
                            {...register("date")}
                            fullWidth
                            variant="filled"
                            InputLabelProps={{ style: { color: "#a0aec0" } }}
                            sx={{
                                input: { color: "#e0e0e0" },
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Box my={2}>
                        <TextField
                            label="Time"
                            {...register("time")}
                            fullWidth
                            variant="filled"
                            InputLabelProps={{ style: { color: "#a0aec0" } }}
                            sx={{
                                input: { color: "#e0e0e0" },
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Box my={2}>
                        <Select
                            {...register("type")}
                            fullWidth
                            variant="filled"
                            sx={{
                                backgroundColor: "rgba(30, 40, 60, 0.9)",
                                borderRadius: 1,
                                color: "#e0e0e0",
                                "& .MuiSelect-icon": { color: "#a0aec0" },
                                "& .Mui-selected": { backgroundColor: "rgba(255,255,255,0.15)" },
                                "&:focus": { backgroundColor: "rgba(30, 40, 60, 1)" },
                            }}
                        >
                            <MenuItem value={FilterTypes.opera} >Opera</MenuItem>
                            <MenuItem value={FilterTypes.ballet}>Ballet</MenuItem>

                        </Select>
                    </Box>

                    <Box my={2}>
                        <TextField
                            label="Composer"
                            {...register("composer")}
                            fullWidth
                            variant="filled"
                            InputLabelProps={{ style: { color: "#a0aec0" } }}
                            sx={{
                                input: { color: "#e0e0e0" },
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Box my={2}>
                        <TextField
                            label="Cover"
                            {...register("cover")}
                            fullWidth
                            variant="filled"
                            InputLabelProps={{ style: { color: "#a0aec0" } }}
                            sx={{
                                input: { color: "#e0e0e0" },
                                backgroundColor: "rgba(255, 255, 255, 0.1)",
                                borderRadius: 1,
                            }}
                        />
                    </Box>

                    <Button
                        variant="contained"
                        type="submit"
                        sx={{
                            mt: 3,
                            px: 5,
                            fontWeight: "bold",
                            fontSize: "1.1rem",
                            borderRadius: 3,
                            background: "linear-gradient(135deg, #0D1B2A, #1B263B)",
                            color: "white",
                            boxShadow: "0 6px 15px rgba(13, 27, 42, 0.7)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #1B263B, #415A77)",
                                boxShadow: "0 8px 20px rgba(65, 90, 119, 0.8)",
                            },
                            display: "block",
                            mx: "auto",
                        }}
                    >
                        Submit
                    </Button>
                </form>
            </Box>
        </Modal>


    </>
}