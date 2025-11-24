# Turborepo starter

Reproduction for issue X.

## Steps

1. Clone the repo
2. Run `pnpm install`
3. Run `pnpm dev`
4. Open http://localhost:3000 to see the proxy logs
5. Open http://localhost:3001 to see the middleware logs

When inspecting the logs, you will see that in the proxy, the `request` is of type `Request`, while in the middleware, it is of type `NextRequest`.