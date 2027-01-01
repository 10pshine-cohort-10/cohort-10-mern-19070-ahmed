import { Response, NextFunction } from 'express';
import { supabase } from '../config/supabase';
import { AuthRequest } from '../middlewares/auth.middleware';

export const createNote = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { title, content } = req.body;
    const userId = req.user?.id;

    if (!title || title.trim() === '') {
      res.status(400).json({ status: 'error', message: 'Title is required' });
      return;
    }

    const { data, error } = await supabase
      .from('notes')
      .insert({
        user_id: userId,
        title: title.trim(),
        content: content || '',
      })
      .select()
      .single();

    if (error) {
      res.status(400).json({ status: 'error', message: error.message });
      return;
    }

    res.status(201).json({ status: 'ok', note: data });
  } catch (err) {
    next(err);
  }
};

export const getNotes = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const userId = req.user?.id;

    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (error) {
      res.status(400).json({ status: 'error', message: error.message });
      return;
    }

    res.status(200).json({ status: 'ok', notes: data });
  } catch (err) {
    next(err);
  }
};

export const getNoteById = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();

    if (error || !data) {
      res.status(404).json({ status: 'error', message: 'Note not found' });
      return;
    }

    res.status(200).json({ status: 'ok', note: data });
  } catch (err) {
    next(err);
  }
};

export const updateNote = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;
    const userId = req.user?.id;

    const updates: { title?: string; content?: string } = {};
    if (title !== undefined) updates.title = title.trim();
    if (content !== undefined) updates.content = content;

    if (Object.keys(updates).length === 0) {
      res.status(400).json({ status: 'error', message: 'No fields to update' });
      return;
    }

    const { data, error } = await supabase
      .from('notes')
      .update(updates)
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error || !data) {
      res.status(404).json({ status: 'error', message: 'Note not found or unauthorized' });
      return;
    }

    res.status(200).json({ status: 'ok', note: data });
  } catch (err) {
    next(err);
  }
};

export const deleteNote = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user?.id;

    const { data, error } = await supabase
      .from('notes')
      .delete()
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();

    if (error || !data) {
      res.status(404).json({ status: 'error', message: 'Note not found or unauthorized' });
      return;
    }

    res.status(200).json({ status: 'ok', message: 'Note deleted successfully' });
  } catch (err) {
    next(err);
  }
};