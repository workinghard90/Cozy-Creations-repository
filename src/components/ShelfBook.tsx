import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { ArtworkFrame } from "./ArtworkFrame";
import { CollectionIcon } from "./CollectionIcon";
import { StatusBadge } from "./StatusBadge";
import { button } from "./buttonStyles";
import { assetSrc, statusBadgeTone } from "~/data/catalog";
import type { CatalogCollection, CatalogProduct } from "~/data/catalog";

export function ShelfBook({
  collection, product, actions, summary, linkLabel = "View book details", primary = false,
}: {
  collection: CatalogCollection;
  product: CatalogProduct;
  actions?: ReactNode;
  summary?: string;
  linkLabel?: string;
  primary?: boolean;
}) {
  const cover = assetSrc(product.coverAsset);
  return (
    <article className="cozy-shelf-book">
      {cover ? (
        <ArtworkFrame src={cover} alt={`Cover of ${product.title}`} label="Official cover coming soon" className="cozy-shelf-cover" />
      ) : (
        <div className="cozy-shelf-cover cozy-shelf-placeholder">
          <CollectionIcon icon={collection.icon} />
          <span>Cover coming soon</span>
        </div>
      )}
      <div className="cozy-shelf-info">
        <StatusBadge tone={statusBadgeTone(product.status)} />
        <h3>{product.title}</h3>
      </div>
      <div className="cozy-shelf-detail">
        <p>{product.description}</p>
        {summary && <p className="mt-2 font-semibold text-ink">{summary}</p>}
        <div className="cozy-shelf-actions">
          {actions}
          <Link
            to="/books/$collection/$product"
            params={{ collection: collection.slug, product: product.slug }}
            className={button(primary ? "primary" : "secondary", "md")}
          >
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
