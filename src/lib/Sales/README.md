# Sales Module

Resumen breve del módulo de Ventas (`Sales`) — entidades, campos y endpoints disponibles.

## Entidades principales

- `Sale`
  - `id`: string
  - `businessId`: string (ref Business)
  - `sellerId`: string (ref User) optional
  - `client`: { name?, email?, documentId? } optional
  - `items`: SaleItem[]
  - `subtotal`: number
  - `tax`: number
  - `discount`: number
  - `total`: number
  - `currency`: string (ISO, e.g. `USD`)
  - `status`: `pending|completed|cancelled|refunded`
  - `paymentMethod`: string optional
  - `notes`: string optional
  - `createdAt`: string timestamp

- `SaleItem`
  - `productId`: string
  - `productNameSnapshot`: string
  - `productPriceSnapshot`: number
  - `quantity`: number
  - `subtotal`: number

- `Payment` (colección separada)
  - `id`, `saleId`, `businessId`, `amount`, `currency`, `method`, `provider`, `providerPaymentId`
  - `status`: `pending|authorized|captured|failed|partially_refunded|refunded|voided`
  - `statusHistory`, `refundedAmount`, `fees`, `netAmount`, `paymentDetailsSnapshot`, `refunds`, `createdAt`, `updatedAt`

Decisión clave: se almacenan snapshots (`productNameSnapshot`, `productPriceSnapshot`) en `SaleItem` para preservar historial aun si `Product` cambia.

## Modelos Mongoose

- `src/lib/Sales/infrastructure/SaleModel.ts`
- `src/lib/Sales/infrastructure/PaymentModel.ts`

Ambos modelos usan timestamps en formato string para mantener consistencia con el resto del proyecto.

## Endpoints expuestos

- `GET /api/sales` — lista paginada. Soporta query params: `page`, `pageSize`, `order`, `filter` (usa `queryParamsMiddleware`).
- `GET /api/sales/:id` — devuelve una venta.
- `POST /api/sales` — crea una venta. Body esperado: `businessId`, `items` (array con `productId`, `productPriceSnapshot`, `quantity`), opcionales `sellerId`, `client`, `tax`, `discount`, `currency`, `paymentMethod`, `notes`.
- `DELETE /api/sales/:id` — elimina una venta.
- `GET /api/sales/:id/payments` — devuelve el pago asociado a la venta (o `null`).

Ejemplos rápidos:

POST /api/sales body example:

{
  "businessId": "...",
  "sellerId": "...",
  "items": [
    { "productId": "...", "productPriceSnapshot": 12.5, "quantity": 2 }
  ],
  "currency": "USD",
  "tax": 1.5,
  "discount": 0,
  "paymentMethod": "card"
}

Response: 201 created with `Sale` primitive object.

## Notas de integración

- `Payment` es una colección separada (`PaymentModel`) y la integración entre `Sale` y `Payment` se hace por `saleId`.
- `Payment` es una colección separada (`PaymentModel`) y la integración entre `Sale` y `Payment` se hace por `saleId`.
  - Cada `Sale` puede tener un único `Payment`. Al crear un `Payment` se actualizará automáticamente `Sale.paymentId`.
- No se almacenan datos sensibles (PAN). Sólo `last4`, `brand` u otros datos no sensibles en `paymentDetailsSnapshot`.
- Validaciones y autorización (ownership) deben añadirse donde corresponda (middlewares/servicios) para producción.

## Siguientes pasos recomendados

- Añadir tests unitarios básicos para los casos de uso en `src/lib/Sales/application`.
- Añadir validaciones de negocio (p. ej. stock decrement al crear venta) y pruebas de integración.
