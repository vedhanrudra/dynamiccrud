
import { createSlice } from "@reduxjs/toolkit";

const Savedusers = JSON.parse(localStorage.getItem("user")) || [];

const userSlice = createSlice({
    name: "user",
    initialState: Savedusers,
    reducers: {
        adduser: (state, action) => {
            state.push(action.payload);
            localStorage.setItem("user", JSON.stringify(state));
        },

        Updateuser: (state, action) => {
            const { id, description, image, date, combinations } = action.payload;
            const existinguser = state.find((user) => user.id === id);
            if (existinguser) {
                existinguser.description = description;
                existinguser.image = image;
                existinguser.date = date;

                if (Array.isArray(combinations)) {
                    existinguser.combinations = combinations;
                }

                localStorage.setItem("user", JSON.stringify(state));
            }
        },

        Deleteuser: (state, action) => {
            const { id } = action.payload;
            const updatedState = state.filter((user) => user.id !== id);
            localStorage.setItem("user", JSON.stringify(updatedState));
            return updatedState;
        },

        DeleteCombination: (state, action) => {
            const { userId, comboIndex } = action.payload;
            const user = state.find((u) => u.id === userId);
            if (user && Array.isArray(user.combinations)) {
                user.combinations.splice(comboIndex, 1);
                localStorage.setItem("user", JSON.stringify(state));
            }
        },
    },
});

export const { adduser, Updateuser, Deleteuser, DeleteCombination } = userSlice.actions;
export default userSlice.reducer;
