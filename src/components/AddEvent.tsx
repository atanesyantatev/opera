import { Box, Button, MenuItem, Modal, Select, TextField } from "@mui/material"
import { useContext, useState } from "react"
import { useForm, type SubmitHandler } from "react-hook-form"
import { ActionTypes, EventTypes, FilterTypes } from "../lib/types";
import axios from "axios";
import { Context } from "../lib/Context";

export interface Event {
    title: string
    date: string
    time: string
    type: EventTypes
    composer: string
    cover: string
}

export const AddEvent: React.FC = () => {

    const [open, setOpen] = useState<boolean>(false);

    const context = useContext(Context);

    if (!context) {
        throw new Error("Outside Provider...")
    }

    const { dispatch } = context

    const { register, handleSubmit, formState: { errors }, reset } = useForm<Event>();

    const handleAdd: SubmitHandler<Event> = (data) => {
        axios
            .post("http://localhost:3005/events", data)
            .then(res => {
                dispatch({ type: ActionTypes.addEvent, payload: res.data })
                reset();
                setOpen(false);

            })

    }

    return <>
        <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{
                margin: "50px auto 70px",
                padding: "18px 48px",
                fontSize: "1.3rem",
                fontWeight: 700,
                borderRadius: "40px",
                background: "linear-gradient(135deg, #0000ff, #ff0000)",
                color: "white",
                boxShadow: "0 8px 25px rgba(0, 0, 255, 0.6)",
                textTransform: "uppercase",
                display: "block",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover": {
                    background: "linear-gradient(135deg, #ff0000, #0000ff)",
                    boxShadow: "0 10px 30px rgba(255, 0, 0, 0.8)",
                    transform: "scale(1.07)",
                },
            }}
        >
            Add
        </Button>



        <Modal open={open} onClose={() => setOpen(false)}>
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
                <form onSubmit={handleSubmit(handleAdd)}>
                    <Box my={2}>
                        {errors.title && <p style={{ color: "red" }}>Title is required</p>}
                        <TextField
                            label="title"
                            {...register("title", { required: true })}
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
                        {errors.date && <p style={{ color: "red" }}>Date is required</p>}
                        <TextField
                            label="date"
                            {...register("date", { required: true })}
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
                        {errors.time && <p style={{ color: "red" }}>Time is required</p>}
                        <TextField
                            label="time"
                            {...register("time", { required: true })}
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
                        {errors.type && <p style={{ color: "red" }}>Type is required</p>}
                        <Select
                            {...register("type", { required: true })}
                            fullWidth
                            variant="filled"
                            sx={{
                                backgroundColor: "rgba(30, 40, 60, 0.9)",
                                borderRadius: 1,
                                color: "#e0e0e0",
                                "& .MuiSelect-icon": { color: "#a0aec0" },
                                "& .Mui-selected": { backgroundColor: "rgba(238, 9, 121, 0.8)" },
                                "&:focus": { backgroundColor: "rgba(30, 40, 60, 1)" },
                            }}
                        >
                            <MenuItem
                                value={FilterTypes.all}

                            >
                                All
                            </MenuItem>
                            <MenuItem
                                value={FilterTypes.opera}

                            >
                                Opera
                            </MenuItem>
                            <MenuItem
                                value={FilterTypes.ballet}

                            >
                                Ballet
                            </MenuItem>
                        </Select>
                    </Box>

                    <Box my={2}>
                        {errors.composer && <p style={{ color: "red" }}>Composer is required</p>}
                        <TextField
                            label="composer"
                            {...register("composer", { required: true })}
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
                        {errors.cover && <p style={{ color: "red" }}>Cover is required</p>}
                        <TextField
                            label="cover"
                            {...register("cover", { required: true })}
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

                    {/* <Button
                        className="add_but"
                        variant="contained"
                        type="submit"
                        sx={{
                            mt: 3,
                            px: 5,
                            fontWeight: "bold",
                            fontSize: "1.1rem",
                            borderRadius: 3,
                            background: "linear-gradient(135deg, #ff6a00, #ee0979)",
                            color: "white",
                            boxShadow: "0 6px 15px rgba(255, 106, 0, 0.7)",
                            "&:hover": {
                                background: "linear-gradient(135deg, #ee0979, #ff6a00)",
                                boxShadow: "0 8px 20px rgba(238, 9, 121, 0.8)",
                            },
                            display: "block",
                            mx: "auto",
                        }}
                    >
                        Submit
                    </Button>  */}

                    <Button
                        variant="contained"
                        type="submit"
                        sx={{
                            mt: 3,
                            px: 7,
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