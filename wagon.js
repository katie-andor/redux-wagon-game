import { configureStore, createSlice } from "@reduxjs/toolkit";

const wagonSlice = createSlice({
  name: "wagon",
  initialState: {
    supplies: 100,
    distance: 0,
    days: 0,
    cash: 200,
  },
  reducers: {
    gather(state) {
      state.supplies += 15;
      state.days += 1;
    },
    travel(state, action) {
      if (state.supplies - 20 * action.payload < 0) return;
      (state.supplies -= 20 * action.payload),
        (state.distance += 10 * action.payload),
        (state.days += action.payload);
    },
    tippedWagon(state) {
      state.supplies -= 30;
      state.days += 1;
    },
    sell(state) {
      state.supplies -= 20;
      state.days += 1;
      state.cash += 5;
    },
    buy(state) {
      state.supplies += 25;
      state.days += 1;
      state.cash -= 15;
    },
    theft(state) {
      state.cash /= 2;
    },
  },
});

const store = configureStore({
  reducer: wagonSlice.reducer
});

const { gather, travel, tippedWagon, sell, buy, theft } = wagonSlice.actions;

console.log(store.getState());

store.dispatch(travel(1));
console.log(store.getState());

store.dispatch(gather());
console.log(store.getState());

store.dispatch(tippedWagon());
console.log(store.getState());

store.dispatch(travel(3));
console.log(store.getState());

store.dispatch(theft());
console.log(store.getState());

store.dispatch(buy());
console.log(store.getState());

store.dispatch(sell());
console.log(store.getState());
