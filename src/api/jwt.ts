import jwt from "jsonwebtoken";
import type { JwtPayload } from "jsonwebtoken";
import { UnauthorizedError } from "../errors.js";
import { Request } from "express";
type Payload = Pick<JwtPayload, "iss" | "sub" | "iat" | "exp">;

export function makeJWT(userID: string, expiresIn: number, secret: string): string {
    
    const payload: Payload = {
        iss: "chirpy",
        sub: userID,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + expiresIn,
    };
    const token = jwt.sign(payload, secret);
    if (!token) {
        throw new Error("Error creating Jwt")
    }
    return token;
}

export function validateJWT(tokenString: string, secret: string): string {
    try {
        const verified: Payload = jwt.verify(tokenString, secret) as JwtPayload;
        if (!verified.sub) {
            throw new UnauthorizedError("Invalid Token");
        }
        return verified.sub;
    } catch (err) {
        throw new UnauthorizedError("Invalid Token");
    }
}

export function getBearerToken(req: Request): string {
    const auth = req.get("Authorization");
    if (!auth) {
        throw new UnauthorizedError("No authorization");
    }
    return auth.split(" ")[1];
}