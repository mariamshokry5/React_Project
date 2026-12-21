
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useAppStore = create(
  persist(
    (set) => ({
      profile: {
        name: "Mariam Shokry",
        email: "mariam@example.com",
        phone: "01000000000"
      },

      favorites: [],

      updateProfile: (newProfile) =>
        set({
          profile: newProfile
        }),

      addFavorite: (doctor) =>
        set((state) => {
          const alreadyExists = state.favorites.some(
            (item) => item.id === doctor.id
          );

          if (alreadyExists) {
            return state;
          }

          return {
            favorites: [...state.favorites, doctor]
          };
        }),

      removeFavorite: (doctorId) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (doctor) => doctor.id !== doctorId
          )
        }))
    }),
    {
      name: "medical-booking-storage"
    }
  )
);

export default useAppStore;