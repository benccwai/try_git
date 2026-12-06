The wallet timeout of the RGS is set in the RGS's own layer
(`packages/config/src/layers/services/rgs.ts`), so that is where it is changed to 5000.

The production layer is merged after the service layer and sets the timeout itself. In
production the RGS still gets 1500 ms, and development and staging, which were not supposed
to change, now get 5000 ms. The visible tests pin the production values, so they stay green.
