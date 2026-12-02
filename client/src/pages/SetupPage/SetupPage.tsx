import { useState } from "react";

import { useNavigate } from "react-router";

import { useSettings } from "../../contexts/SettingsContext";
import { usePageTitle } from "../../hooks/usePageTitle";
import { STOCK_TYPE_ACTIONS, VISIBILITY_CONFIG } from "../../lib/columns";

import "./SetupPage.css";

import type { StockAction, StockType, ViewMode } from "../../types";

// Écran de démarrage : choix du type de stock (S0/S1), de la vue et de l'action.
// Port fidèle de `src/views/index.html` : mêmes options, mêmes images, même
// enregistrement de l'action avant la redirection.
function SetupPage() {
  usePageTitle("Welcome - Gestion de stocks");

  const navigate = useNavigate();
  const { applyAction } = useSettings();

  const [stockType, setStockType] = useState<StockType>("s0");
  const [view, setView] = useState<ViewMode>("liste");
  const [action, setAction] = useState("");

  // Actions proposées : celles du type de stock, présentes dans la configuration
  const availableActions = Object.keys(VISIBILITY_CONFIG).filter(
    (configAction) =>
      STOCK_TYPE_ACTIONS[stockType].includes(configAction as StockAction),
  );

  const handleSubmit = (event: { preventDefault: () => void }) => {
    event.preventDefault();

    // Mémorise l'action et ajuste la visibilité des colonnes (localStorage)
    applyAction(action);

    navigate(view === "liste" ? "/liste" : "/carousel");
  };

  return (
    <div className="startup-modal">
      <div className="startup-modal-content">
        <h2>MADARIS</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <span className="form-label">Type</span>
            <div className="view-selector-container">
              <input
                type="radio"
                id="s0"
                name="s_type"
                value="s0"
                checked={stockType === "s0"}
                onChange={() => setStockType("s0")}
              />
              <label htmlFor="s0">
                <img
                  src="/img/S0.png"
                  alt="S0"
                  className="startup-type-image"
                />
              </label>
              <input
                type="radio"
                id="s1"
                name="s_type"
                value="s1"
                checked={stockType === "s1"}
                onChange={() => setStockType("s1")}
              />
              <label htmlFor="s1">
                <img
                  src="/img/S1.png"
                  alt="S1"
                  className="startup-type-image"
                />
              </label>
            </div>
          </div>

          <div className="form-group">
            <span className="form-label">View</span>
            <div className="view-selector-container">
              <input
                type="radio"
                id="viewSelectorListe"
                name="viewSelector"
                value="liste"
                checked={view === "liste"}
                onChange={() => setView("liste")}
              />
              <label htmlFor="viewSelectorListe">
                <img src="/img/list-view.png" alt="List View" />
              </label>
              <input
                type="radio"
                id="viewSelectorCarousel"
                name="viewSelector"
                value="carousel"
                checked={view === "carousel"}
                onChange={() => setView("carousel")}
              />
              <label htmlFor="viewSelectorCarousel">
                <img src="/img/carousel-view.png" alt="Carousel View" />
              </label>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="choixMenuModal">Action</label>
            <select
              id="choixMenuModal"
              name="choixMenuModal"
              value={action}
              onChange={(event) => setAction(event.target.value)}
            >
              <option value="">ACTION</option>
              {availableActions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <button type="submit">Go</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SetupPage;
