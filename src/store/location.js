import { create } from "zustand";
import { locations } from "#constants";
import { immer } from "zustand/middleware/immer";

const DEFAULT_LOCATION = locations.work;

const useLocationStore = create(
    immer((set) => ({
        activeLocation: DEFAULT_LOCATION,

        // 1. Fixed default parameter syntax (= instead of :)
        setActiveLocation: (location) =>
            set((state) => {
                if(location === undefined) return;
                state.activeLocation = location;
            }),

        // 2. Fixed state property name (activeLocation instead of location)
        resetActiveLocation: () =>
            set((state) => {
                state.activeLocation = DEFAULT_LOCATION;
            }),
    }))
);

export default useLocationStore;