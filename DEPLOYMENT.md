# Prime Detail deployment

Deploy the Next.js project on Vercel. Use the existing GitHub integration.

## Booking delivery

Set BOOKING_WEBHOOK_URL to an HTTPS endpoint owned by the studio that accepts POST JSON. Never put this value in a NEXT_PUBLIC variable. Requests contain name, email, phone, carModel, carYear, serviceTier, preferredDate, preferredTime and notes. A successful 2xx upstream response means accepted for delivery, not a confirmed appointment.

Without this setting the API returns 503 and the form preserves user input. Do not mark the booking integration complete until delivery has been tested with the actual receiving service. Rate limiting and abuse protection should be enabled at the hosting layer before opening a configured endpoint to public traffic.

Set NEXT_PUBLIC_SITE_URL to the real production domain. Verify business identity, location, prices, opening hours and commercial claims with the owner before launch. The gallery is labelled as stock illustration.

## Validation

Run npm run build. Check the mobile menu (including Escape), package selection and booking prefill, gallery slider keyboard controls and stage transitions. A submitted booking must only show success after the receiving service returns success.

The 3D chunk loads separately; the canvas pauses outside the viewport and while the tab is hidden. Mobile rendering is capped at DPR 1, desktop at 1.5. Browser WebGL errors fall back to a photograph.
