import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice ({
    name: "user",
    initialState: {
        userData: null,
        userLoading: true
    },
    reducers: {
        setUserLoading: (state, action) => { state.userLoading = action.payload },
        setUserData: (state, action) => {
            state.userData = action.payload
        }
    }
})

export const {setUserData, setUserLoading} = userSlice.actions
export default userSlice.reducer
