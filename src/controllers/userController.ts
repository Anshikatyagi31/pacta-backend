import { Request, Response } from 'express';
import { User } from '../models';
import { getPagination, buildSortObject, formatResponse, getPaginationMeta } from '../utils';

export const getUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const sortObj = buildSortObject(req.query.sort as string, req.query.order as 'asc' | 'desc');

    // Build search filter
    const filter: any = {};
    if (req.query.q) {
      filter.$or = [
        { username: { $regex: req.query.q, $options: 'i' } },
        { fullName: { $regex: req.query.q, $options: 'i' } },
        { bio: { $regex: req.query.q, $options: 'i' } }
      ];
    }

    if (req.query.skills) {
      const skillsArray = Array.isArray(req.query.skills) 
        ? req.query.skills 
        : [req.query.skills];
      filter.skills = { $in: skillsArray };
    }

    // Get users and total count
    const [users, total] = await Promise.all([
      User.find(filter)
        .select('-password')
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      User.countDocuments(filter)
    ]);

    const meta = getPaginationMeta(page, limit, total);

    res.json({
      ...formatResponse(true, { users, ...meta }),
      message: 'Users retrieved successfully'
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select('-password');
    
    if (!user) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'User not found'));
      return;
    }

    res.json(formatResponse(true, { user }, 'User retrieved successfully'));
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getUserByUsername = async (req: Request, res: Response): Promise<void> => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username }).select('-password');
    
    if (!user) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'User not found'));
      return;
    }

    res.json(formatResponse(true, { user }, 'User retrieved successfully'));
  } catch (error) {
    console.error('Get user by username error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};
