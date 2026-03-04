import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";
import { SignupDTO, LoginDTO, RefreshTokenDTO } from "../dtos/authDTO";

export const signup = async (req: Request, res: Response) => {
  try {
    const data: SignupDTO = req.body;
    const tokens = await AuthService.signup(data);
    res.status(201).json(tokens);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data: LoginDTO = req.body;
    const tokens = await AuthService.login(data);
    res.json(tokens);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const data: RefreshTokenDTO = req.body;
    const tokens = await AuthService.refreshTokens(data.refreshToken);
    res.json(tokens);
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
