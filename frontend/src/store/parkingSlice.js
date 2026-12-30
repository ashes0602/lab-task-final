import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  occupancy: 0,
  capacity: 120,
  activity: []
};

const parkingSlice = createSlice({
  name: 'parking',
  initialState,
  reducers: {
    vehicleEntry: (state) => {
      if (state.occupancy < state.capacity) {
        state.occupancy += 1;
        state.activity.unshift({ type: 'entry', time: new Date().toISOString() });
      }
    },
    vehicleExit: (state) => {
      if (state.occupancy > 0) {
        state.occupancy -= 1;
        state.activity.unshift({ type: 'exit', time: new Date().toISOString() });
      }
    }
  }
});

export const { vehicleEntry, vehicleExit } = parkingSlice.actions;
export default parkingSlice.reducer;
