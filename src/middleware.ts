import { MiddlewareConfig, NextRequest, NextResponse } from "next/server";
import { decode as jwtDecode, JwtPayload } from 'jsonwebtoken';
const publicRoutes = [ 
  { path: '/sign-in', whenAuthenticated: 'redirect' },
  { path: '/sign-up', whenAuthenticated: 'next' },
  { path: '/dashboard', whenAuthenticated: 'next' },
] as const;
const REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE = "/sign-in"

const redirectUser = (request: NextRequest, pathName:string) => {
  const redirectUrl = request.nextUrl.clone();
    
  redirectUrl.pathname = pathName;

  return NextResponse.redirect(redirectUrl);
}

export const middleware = async (request:NextRequest) => {
  const path = request.nextUrl.pathname;
  const publicRoute = publicRoutes.find(route => route.path === path);
  const authToken = request.cookies.get('authToken');

  if (path === "/" && authToken) {
    return redirectUser(request, "/dashboard");
  }


  if (path === "/login") {
    return redirectUser(request, "/sign-in");
  }
  
  if(!authToken && publicRoute){
    return NextResponse.next();
  }

  if(!authToken && !publicRoute){
    return redirectUser(request, REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE)
  }

  if(authToken && publicRoute && publicRoute.whenAuthenticated === 'redirect'){
    return redirectUser(request, '/dashboard')
  }

  if(authToken && !publicRoute){
    // Check if JWT isn't expired using JWT decode
    
    const decodedAuthToken = jwtDecode(authToken.value) as JwtPayload;
    if(decodedAuthToken.exp && decodedAuthToken.exp < Date.now() / 1000){
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = REDIRECT_WHEN_NOT_AUTHENTICATED_ROUTE;
    }
  }
  
  return NextResponse.next();
}

export const config:MiddlewareConfig = {
    matcher: [
      '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
    ],
  }