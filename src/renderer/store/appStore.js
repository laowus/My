import { defineStore } from "pinia";

export const useAppStore = defineStore("appStore", {
  state: () => ({
    curIndex: 0,
    start: 0
  }),
  getters: {},
  actions: {
    setStart(start) {
      this.start = start;
    }
  },
  persist: {
    enabled: true,
    strategies: [
      {
        storage: localStorage,
        paths: ["curIndex"]
      }
    ]
  }
});
