import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import * as AuthDAL from "../dals/auth.dal";
import { SignupDTO, LoginDTO, TokenDTO, UserRoleDTO } from "../dtos/authDTO";

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || "accesssecret";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "refreshsecret";

export const signup = async (data: SignupDTO): Promise<TokenDTO> => {
  const existing = await AuthDAL.findUserByEmail(data.email);
  if (existing) throw new Error("Email already registered");

  const hashedPassword = await bcrypt.hash(data.password, 10);
  const user = await AuthDAL.createUserWithRole({
    ...data,
    password: hashedPassword,
  });

  return generateTokens(user.id, user.role);
};

export const login = async (data: LoginDTO): Promise<TokenDTO> => {
  const user = await AuthDAL.findUserByEmail(data.email);
  if (!user) throw new Error("Invalid credentials");

  const isValid = await bcrypt.compare(data.password, user.password);
  if (!isValid) throw new Error("Invalid credentials");

  return generateTokens(user.id, user.role);
};

export const refreshTokens = async (
  refreshToken: string,
): Promise<TokenDTO> => {
  try {
    const payload: any = jwt.verify(refreshToken, REFRESH_TOKEN_SECRET);
    return generateTokens(payload.userId, payload.role);
  } catch {
    throw new Error("Invalid refresh token");
  }
};

const generateTokens = (userId: string, role: UserRoleDTO): TokenDTO => {
  const accessToken = jwt.sign({ userId, role }, ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });
  const refreshToken = jwt.sign({ userId, role }, REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
  return { accessToken, refreshToken };
};
