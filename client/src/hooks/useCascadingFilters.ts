import { useQuery } from "@tanstack/react-query";

import { fetchJson } from "../lib/api";
import { RAYONS_URL, famillesUrl, sousFamillesUrl } from "../lib/api";

// Listes en cascade utilisées par les filtres Rayon / Famille / SousFamille.
// Équivalent des `fetch('/consu0/api/listeRayons' | ...)` du v4.2, avec cache.

export const useRayons = () =>
  useQuery({
    queryKey: ["rayons"],
    queryFn: () => fetchJson<string[]>(RAYONS_URL),
  });

export const useFamilles = (rayon: string) =>
  useQuery({
    queryKey: ["familles", rayon],
    queryFn: () => fetchJson<string[]>(famillesUrl(rayon)),
    enabled: rayon !== "",
  });

export const useSousFamilles = (rayon: string, famille: string) =>
  useQuery({
    queryKey: ["sousFamilles", rayon, famille],
    queryFn: () => fetchJson<string[]>(sousFamillesUrl(rayon, famille)),
    enabled: rayon !== "" && famille !== "",
  });
