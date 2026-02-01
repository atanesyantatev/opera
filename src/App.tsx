
import { useEffect, useReducer } from 'react'
import './App.css'
import { reducer } from './lib/reducer'
import { initialState } from './lib/initialState'
import { Context } from './lib/Context'
import { Filter } from './components/Filter'
import { EventList } from './components/EventList'
import { AddEvent } from './components/AddEvent'
import { EditEvent } from './components/EditEvent'
import { getEvents } from './lib/api'
import { ActionTypes } from './lib/types'

function App() {

  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    getEvents(state.filter)
      .then(res => {
        dispatch({ type: ActionTypes.setEvents, payload: res });


      })

  }, [state.filter])


  return (
    <>
      <div className="app-container">
        <Context.Provider value={{ state, dispatch }}>
          <div className='main-container'>
            <Filter />

            <EventList />

            <AddEvent />
            <EditEvent />

          </div>
        </Context.Provider>
      </div>

    </>
  )
}

export default App
