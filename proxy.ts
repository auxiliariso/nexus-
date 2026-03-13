import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function proxy(req) {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/iso/:path*",
    "/marketing/:path*",
    "/ventas/:path*",
    "/produccion/:path*",
    "/rrhh/:path*",
    "/mensajes/:path*",
    "/calidad/:path*",
    "/facturacion/:path*",
    "/diseno/:path*",
  ],
};