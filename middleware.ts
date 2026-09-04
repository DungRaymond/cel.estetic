import { NextRequest, NextResponse } from 'next/server';

// Bảo vệ tạm thời cho /admin bằng HTTP Basic Auth (đặt qua env).
// Đây là giải pháp tạm thời — khi có thời gian nên chuyển sang Supabase Auth
// (email/password hoặc magic link) và kiểm tra role admin trong DB.
//
// ⚠️ Nếu project đã có middleware.ts riêng, hãy MERGE nội dung dưới đây vào
// thay vì ghi đè file hiện tại.

function isAuthorized(request: NextRequest): boolean {
  const header = request.headers.get('authorization');
  if (!header) return false;

  const [scheme, encoded] = header.split(' ');
  if (scheme !== 'Basic' || !encoded) return false;

  const decoded = Buffer.from(encoded, 'base64').toString('utf-8');
  const separatorIndex = decoded.indexOf(':');
  if (separatorIndex === -1) return false;

  const user = decoded.slice(0, separatorIndex);
  const pass = decoded.slice(separatorIndex + 1);

  const expectedUser = process.env.ADMIN_BASIC_AUTH_USER;
  const expectedPass = process.env.ADMIN_BASIC_AUTH_PASSWORD;

  if (!expectedUser || !expectedPass) {
    // Chưa cấu hình env => chặn hết, tránh mở admin công khai vì thiếu config.
    return false;
  }

  return user === expectedUser && pass === expectedPass;
}

export function middleware(request: NextRequest) {
  if (isAuthorized(request)) {
    return NextResponse.next();
  }

  return new NextResponse('Yêu cầu đăng nhập', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="CEL Estetic Admin", charset="UTF-8"',
    },
  });
}

export const config = {
  matcher: ['/admin/:path*'],
};
