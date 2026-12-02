import type { SearchCriteria } from "../types";

// Point d'entrée unique des appels HTTP du client.
// En développement, Vite relaie ces chemins vers le serveur Express (voir vite.config.ts) ;
// en production, le client est servi par le même serveur (même origine).
// `VITE_API_URL` permet de cibler une autre origine si besoin.

export const API_BASE_URL: string = import.meta.env.VITE_API_URL ?? "";

// Images produits servies par le serveur (`MADARIS_IMAGES_DIR`)
export const IMAGES_BASE_URL = "/ImagesRIMSoft/";

// Routes d'écriture (URL conservées du v4.2)
export const SAVE_REPORT_URL = "/Appro/save-report";
export const UPLOAD_PHOTO_URL = "/upload-photo";

const buildUrl = (path: string): string => `${API_BASE_URL}${path}`;

// URL absolue d'une route de l'API (écritures `fetch` directes)
export const apiUrl = buildUrl;

export const fetchJson = async <T>(path: string): Promise<T> => {
  const response = await fetch(buildUrl(path));

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return (await response.json()) as T;
};

// Liste de produits (tableau ou carousel : le serveur renvoie toujours le JSON complet)
export const productsUrl = ({
  searchType,
  searchValue,
  page,
}: SearchCriteria & { page: number }): string => {
  const searchParams = new URLSearchParams({ page: String(page) });

  if (searchType && searchValue) {
    searchParams.set("searchType", searchType);
    searchParams.set("searchValue", searchValue);
  }

  return `/consu0?${searchParams.toString()}`;
};

// Liste des articles de la vue Appro
export const approUrl = ({
  searchType,
  searchValue,
  page,
}: SearchCriteria & { page: number }): string => {
  const searchParams = new URLSearchParams({ page: String(page) });

  if (searchType && searchValue) {
    searchParams.set("search", `${searchType}=${searchValue}`);
  }

  return `/Appro?${searchParams.toString()}`;
};

// Listes en cascade
export const RAYONS_URL = "/consu0/api/listeRayons";

export const famillesUrl = (rayon: string): string =>
  `/consu0/api/listeFamilles?rayon=${encodeURIComponent(rayon)}`;

export const sousFamillesUrl = (rayon: string, famille: string): string =>
  `/consu0/api/listeSousFamilles?rayon=${encodeURIComponent(
    rayon,
  )}&famille=${encodeURIComponent(famille)}`;
