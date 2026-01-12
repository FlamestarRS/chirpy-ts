import { describe, it, expect, beforeAll } from "vitest";
import { makeJWT, validateJWT } from "./jwt.js";
import { UnauthorizedError } from "../errors.js";

describe("Make/Validate Jwt", () => {
  const userID = "Greg24";
  const secret = "secretGreg";
  let createToken: string;
  let validateToken: string;

  beforeAll(async () => {
    createToken = await makeJWT(userID, 5, secret);
    validateToken = await validateJWT(createToken, secret);
  });

  it("should be userID", async () => {
    expect(validateToken).toBe(userID)
  });
});

describe("JWT Functions", () => {
  const secret = "secret";
  const wrongSecret = "wrong_secret";
  const userID = "some-unique-user-id";
  let validToken: string;

  beforeAll(() => {
    validToken = makeJWT(userID, 3600, secret);
  });

  it("should validate a valid token", () => {
    const result = validateJWT(validToken, secret);
    expect(result).toBe(userID);
  });

  it("should throw an error for an invalid token string", () => {
    expect(() => validateJWT("invalid.token.string", secret)).toThrow(
      UnauthorizedError,
    );
  });

  it("should throw an error when the token is signed with a wrong secret", () => {
    expect(() => validateJWT(validToken, wrongSecret)).toThrow(
      UnauthorizedError,
    );
  });
});