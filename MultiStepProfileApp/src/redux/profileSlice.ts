import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Profile } from '../types/types';

interface ProfileState {
  profiles: Profile[];
  draft: Partial<Profile>;
}

const initialState: ProfileState = {
  profiles: [],
  draft: {},
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setBasicInfo: (
      state,
      action: PayloadAction<{ fullName: string; email: string; age: string }>
    ) => {
      state.draft = { ...state.draft, ...action.payload };
    },
    setAddressInfo: (
      state,
      action: PayloadAction<{ city: string; stateName: string; country: string }>
    ) => {
      state.draft = { ...state.draft, ...action.payload };
    },
    saveProfile: (state) => {
      if (state.draft.fullName && state.draft.email) {
        state.profiles.push(state.draft as Profile);
        state.draft = {};
      }
    },
    deleteProfile: (state, action: PayloadAction<number>) => {
      state.profiles.splice(action.payload, 1);
    },
    editProfile: (state, action: PayloadAction<number>) => {
      state.draft = { ...state.profiles[action.payload] };
      state.profiles.splice(action.payload, 1);
    },
  },
});

export const { setBasicInfo, setAddressInfo, saveProfile, deleteProfile, editProfile } =
  profileSlice.actions;

export default profileSlice.reducer;
