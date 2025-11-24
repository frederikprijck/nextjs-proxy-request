import { NextRequestHint } from 'next/dist/server/web/adapter';
import { NextRequest } from 'next/server';

// It looks like request is typed as `NextRequest`, while at run-time it's just a `Request`, and we are trying to figure out if this is expected or not.
// Some documentation (https://nextjs.org/docs/app/getting-started/proxy) mentions `request: NextRequest` as parameter, but in practice we have noticed it's just `instanceof Request`.
// In middleware, `request instanceof NextRequest` is true, but not in proxy.
export default function proxy(request: Request): any {
  console.log('-- Proxy --');

  // When running in the proxy, request is of type `Request`, not `NextRequest`
  console.log(`Is request instanceof Request: ${request instanceof Request}`); // true
  console.log(
    `Is request instanceof NextRequest: ${request instanceof NextRequest}`
  ); // false
  console.log(
    `Is request instanceof NextRequestHint: ${request instanceof NextRequestHint}`
  ); // false
  console.log(
    `Constructor name of request: ${request.constructor.name}`
  ); // NextRequestHint
}

export const config = {
  matcher: [
    '/',
  ],
};
