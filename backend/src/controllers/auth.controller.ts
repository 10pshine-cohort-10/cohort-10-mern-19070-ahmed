import { Request, Response, NextFunction } from 'express';
import { supabase } from '../config/supabase';
import { AuthRequest } from '../middlewares/auth.middleware';
export const signup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: 'error', message: 'Email and password are required' });
      return;
    }

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
      res.status(400).json({ status: 'error', message: error.message });
      return;
    }

    res.status(201).json({
      status: 'ok',
      message: 'User registered successfully',
      user: data.user,
      session: data.session,
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: 'error', message: 'Email and password are required' });
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      res.status(401).json({ status: 'error', message: error.message });
      return;
    }

    res.status(200).json({
      status: 'ok',
      message: 'Login successful',
      user: data.user,
      session: data.session,
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      res.status(400).json({ status: 'error', message: error.message });
      return;
    }

    res.status(200).json({ status: 'ok', message: 'Logged out successfully' });
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req: AuthRequest, res: Response): Promise<void> => {
  res.status(200).json({
    status: 'ok',
    user: req.user,
  });
};