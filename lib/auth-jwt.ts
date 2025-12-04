// lib/auth-jwt.ts
import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.JWT_SECRET;
const encodedKey = new TextEncoder().encode(secretKey);

export type JwtPayload = {
  userId: string;
  email: string;
};

export async function signJwt(payload: JwtPayload, expiresIn = "7d") {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .sign(encodedKey);
}

export async function verifyJwt(token: string): Promise<JwtPayload | null> {
  try {
    const { payload } = await jwtVerify(token, encodedKey);
    return {
      userId: payload.userId as string,
      email: payload.email as string,
    };
  } catch (err) {
    return null;
  }
}
