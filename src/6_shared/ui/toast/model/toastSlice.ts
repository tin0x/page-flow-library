import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { InitialState } from '@shared/slices/toast/types';

const initialState: InitialState = {
  type: 'success',
  isOpen: false,
};

const toastSlice = createSlice({
  name: 'toastSlice',
  initialState,
  reducers: {
    showToast: (
      state,
      action: PayloadAction<{ type: InitialState['type']; customMessage?: InitialState['customMessage'] }>,
    ) => {
      state.customMessage = action.payload.customMessage;
      state.type = action.payload.type;
      state.isOpen = true;
    },
    hiddenToast: (state) => {
      state.isOpen = false;
    },
  },
});

export default toastSlice.reducer;
export const { showToast, hiddenToast } = toastSlice.actions;
