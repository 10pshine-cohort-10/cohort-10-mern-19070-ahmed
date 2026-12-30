import { Router, Request, Response } from 'express';
import { supabase } from '../config/supabase';

const router = Router();

router.get('/', async (req: Request, res: Response) => {
  const { error } = await supabase.from('notes').select('id').limit(1);

  if (error) {
    res.status(500).json({ status: 'error', message: error.message });
    return;
  }

  res.status(200).json({ status: 'ok', database: 'connected' });
});

export default router;