import { MenuItem, Select } from "@mui/material"
import { ActionTypes, FilterTypes } from "../lib/types"
import { useContext } from "react"
import { Context } from "../lib/Context"

export const Filter: React.FC = () => {

  const context = useContext(Context);

  if (!context) {
    throw new Error("Outside Provider...")
  }

  const { state, dispatch } = context

  return <>
    <Select
      value={state.filter}
      onChange={(e) =>
        dispatch({ type: ActionTypes.filterEvents, payload: e.target.value })
      }
      sx={{
        width: 260,
        background: 'rgba(255, 255, 255, 0.08)',
        color: '#f1f1f1',
        borderRadius: '12px',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.15)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
        '& .MuiSvgIcon-root': {
          color: '#f1f1f1',
        },
        '& .MuiOutlinedInput-notchedOutline': {
          border: 'none',
        },
        '&:hover': {
          background: 'rgba(255, 255, 255, 0.12)',
        }
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            backgroundColor: 'rgba(30, 30, 30, 0.9)',
            color: '#f1f1f1',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.6)',
          }
        }
      }}
    >
      <MenuItem
        value={FilterTypes.all}
        sx={{
          color: '#ffffff',
          '&.Mui-selected': {
            backgroundColor: 'rgba(255,255,255,0.15)',
          },
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.1)',
          }
        }}
      >
        All
      </MenuItem>
      <MenuItem
        value={FilterTypes.opera}
        sx={{
          color: '#ffffff',
          '&.Mui-selected': {
            backgroundColor: 'rgba(255,255,255,0.15)',
          },
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.1)',
          }
        }}
      >
        Opera
      </MenuItem>
      <MenuItem
        value={FilterTypes.ballet}
        sx={{
          color: '#ffffff',
          '&.Mui-selected': {
            backgroundColor: 'rgba(255,255,255,0.15)',
          },
          '&:hover': {
            backgroundColor: 'rgba(255,255,255,0.1)',
          }
        }}
      >
        Ballet
      </MenuItem>
    </Select>


  </>
}