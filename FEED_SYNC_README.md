# Seeman Stylo — Supplier feed integration

## Included in this update

- Stylo.pk catalogue reader using its Shopify-style public `products.json` feed (250 products per page).
- Mustafa Khattak Fabrics catalogue reader using the public WooCommerce Store API (`/wp-json/wc/store/v1/products`, up to 100 products per page).
- A `supplier_products` database table and upsert logic. Repeated syncs update existing items, add new items, and deactivate products that disappear from a successfully fetched supplier catalogue.
- Product images, product names, prices, sale/regular prices, available sizes/attributes, source links and stock state are imported where the source feed exposes them.
- Rs. 2,000 is added to both current and compare-at prices. Order totals are revalidated on the server using the stored base price plus the same margin.
- Storefront loads the synced in-stock catalogue from the database. Until the first successful sync, the existing local fallback products remain visible.
- An owner-only **Supplier Feeds Sync Karein** button is added beside the owner orders link.

## First deployment steps

1. Apply migration `src/migrations/0002_supplier_products.sql` in the same way the existing orders migration is applied.
2. Deploy the updated source.
3. Sign in with the shop-owner account and press **Supplier Feeds Sync Karein** in the footer. The server-side permission check rejects non-owner users.
4. Confirm the sync counts shown under the button and check several product pages, sizes and prices before accepting orders.

## Important limits / follow-up setup

- This build includes an owner-triggered sync. A recurring schedule (for example, every 6 hours) still needs to be configured in the hosting/runtime scheduler after deployment; no scheduler or hosting credentials were included in the supplied source archive.
- The source websites can change or restrict their public feed endpoints. The importer reports errors and preserves the previously synced catalogue when a source cannot be read.
- WooCommerce's public Store API exposes published customer-facing product data; some product-specific variation stock/size detail may not be present in the standard product response. In that case the importer uses the attributes exposed by the feed and only claims the overall stock status returned by WooCommerce.
- The source archive supplied for editing did not include package/build configuration, deployment configuration, or an owner login setup. A full production build and live endpoint test therefore cannot be run from this archive alone.
