import { productImageUrl } from "../../lib/image";

import StockInput from "../catalog/StockInput";

import "./ApproTable.css";

import type { ApproArticle } from "../../types";

type ApproTableProps = {
  articles: ApproArticle[];
};

// Tableau de la vue Appro : 10 colonnes dont 3 champs de saisie.
// Équivalent de `generateTableRows.mjs` + en-têtes de `appro.html` (v4.2).
function ApproTable({ articles }: ApproTableProps) {
  return (
    <table className="appro-table">
      <thead>
        <tr>
          <th>Image</th>
          <th>Code</th>
          <th>Designation</th>
          <th>Casier</th>
          <th>Stk0</th>
          <th>Stk1</th>
          <th>Appro</th>
          <th>Qty</th>
          <th>NCasier</th>
          <th>NStk1</th>
        </tr>
      </thead>
      <tbody>
        {articles.map((article) => {
          const imageUrl = productImageUrl(article.url);

          return (
            <tr key={article.code}>
              <td>
                {imageUrl ? (
                  <img src={imageUrl} alt={article.designation} />
                ) : null}
              </td>
              <td>{article.code}</td>
              <td>{article.designation}</td>
              <td>{article.Casier}</td>
              <td>{article.Stk0}</td>
              <td>{article.Stk1}</td>
              <td>{article.Appro}</td>
              <td>
                <StockInput
                  field="ApproStk0"
                  code={article.code}
                  stk0={article.Stk0}
                />
              </td>
              <td>
                <StockInput field="NCasier" code={article.code} />
              </td>
              <td>
                <StockInput
                  field="NStk1"
                  code={article.code}
                  stk1={article.Stk1}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export default ApproTable;
