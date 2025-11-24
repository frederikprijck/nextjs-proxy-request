import { NextRequestHint } from 'next/dist/server/web/adapter';
import { NextRequest } from 'next/server';

export default function middleware(request: NextRequest): any {
  console.log('-- Middleware --');

  // When running in the middleware, request is of type `NextRequest`
  console.log(`Is request instanceof Request: ${request instanceof Request}`); // true
  console.log(
    `Is request instanceof NextRequest: ${request instanceof NextRequest}`
  ); // true
  console.log(
    `Is request instanceof NextRequestHint: ${request instanceof NextRequestHint}`
  ); // true
  console.log(
    `Constructor name of request: ${request.constructor.name}`
  ); // NextRequestHint
}

export const config = {
  // Only run the middleware on the `/` request.
  matcher: ['/'],
};
