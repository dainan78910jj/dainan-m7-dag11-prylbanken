// Dag 11 · Refaktorering: favorit-logiken ligger i App. Flytta den hit.
// UPPGIFT: använd useLocalStorage<number[]>("favoriter", []) och toggleFavorit (utils/favoriter.ts).
//   toggla(id) ska göra setFavoriter((prev) => toggleFavorit(prev, id)).
//   Returnera { favoriter, toggla }. Byt sedan ut raderna i App.tsx mot: const { favoriter, toggla } = useFavoriter();

import { useLocalStorage } from "./useLocalStorage";
import { toggleFavorit } from "../utils/favoriter";

export function useFavoriter(): {
  favoriter: number[];
  toggla: (id: number) => void;
} {
  const [favoriter, setFavoriter] = useLocalStorage<number[]>("favoriter", []);

  const toggla = (id: number) => {
    const calcNewFav: React.SetStateAction<number[]> = (
      previousFavoriterArray,
    ) => {
      const newFavoriterArray = toggleFavorit(previousFavoriterArray, id);
      return newFavoriterArray;
    };

    setFavoriter(calcNewFav);
  };

  return { favoriter, toggla };
}
