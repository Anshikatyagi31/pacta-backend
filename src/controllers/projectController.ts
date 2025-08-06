import { Request, Response } from 'express';
import { Project, User } from '../models';
import { getPagination, buildSortObject, formatResponse, getPaginationMeta } from '../utils';

interface AuthRequest extends Request {
  user?: any;
}

export const createProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, githubUrl, liveUrl, technologies } = req.body;
    const authorId = req.user._id;

    // Validation
    if (!title || !description || !technologies || technologies.length === 0) {
      res.status(400).json({
        success: false,
        message: 'Title, description, and technologies are required'
      });
      return;
    }

    // Handle uploaded image
    let imageUrl;
    if (req.file) {
      imageUrl = `/uploads/projects/${req.file.filename}`;
    }

    const project = new Project({
      title,
      description,
      imageUrl,
      githubUrl,
      liveUrl,
      technologies,
      authorId
    });

    await project.save();

    // Populate author information
    await project.populate('authorId', '-password');

    res.status(201).json(formatResponse(
      true, 
      { project }, 
      'Project created successfully'
    ));
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    const { page, limit, skip } = getPagination(req.query);
    const sortObj = buildSortObject(req.query.sort as string, req.query.order as 'asc' | 'desc');

    // Build search filter
    const filter: any = {};
    
    if (req.query.q) {
      filter.$or = [
        { title: { $regex: req.query.q, $options: 'i' } },
        { description: { $regex: req.query.q, $options: 'i' } }
      ];
    }

    if (req.query.technologies) {
      const techArray = Array.isArray(req.query.technologies) 
        ? req.query.technologies 
        : [req.query.technologies];
      filter.technologies = { $in: techArray };
    }

    if (req.query.author) {
      filter.authorId = req.query.author;
    }

    // Get projects and total count
    const [projects, total] = await Promise.all([
      Project.find(filter)
        .populate('authorId', '-password')
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      Project.countDocuments(filter)
    ]);

    const meta = getPaginationMeta(page, limit, total);

    res.json({
      ...formatResponse(true, { projects, ...meta }),
      message: 'Projects retrieved successfully'
    });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getProjectById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const project = await Project.findById(id).populate('authorId', '-password');
    
    if (!project) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Project not found'));
      return;
    }

    res.json(formatResponse(true, { project }, 'Project retrieved successfully'));
  } catch (error) {
    console.error('Get project by ID error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const updateProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, description, githubUrl, liveUrl, technologies } = req.body;
    const userId = req.user._id;

    // Find project and check ownership
    const project = await Project.findById(id);
    if (!project) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Project not found'));
      return;
    }

    if (project.authorId.toString() !== userId.toString()) {
      res.status(403).json(formatResponse(false, undefined, undefined, 'Not authorized to update this project'));
      return;
    }

    // Build update object
    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (githubUrl !== undefined) updateData.githubUrl = githubUrl;
    if (liveUrl !== undefined) updateData.liveUrl = liveUrl;
    if (technologies) updateData.technologies = technologies;

    // Handle uploaded image
    if (req.file) {
      updateData.imageUrl = `/uploads/projects/${req.file.filename}`;
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('authorId', '-password');

    res.json(formatResponse(true, { project: updatedProject }, 'Project updated successfully'));
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const deleteProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Find project and check ownership
    const project = await Project.findById(id);
    if (!project) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Project not found'));
      return;
    }

    if (project.authorId.toString() !== userId.toString()) {
      res.status(403).json(formatResponse(false, undefined, undefined, 'Not authorized to delete this project'));
      return;
    }

    await Project.findByIdAndDelete(id);

    res.json(formatResponse(true, undefined, 'Project deleted successfully'));
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getProjectsByUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const { page, limit, skip } = getPagination(req.query);
    const sortObj = buildSortObject(req.query.sort as string, req.query.order as 'asc' | 'desc');

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'User not found'));
      return;
    }

    // Get user's projects
    const [projects, total] = await Promise.all([
      Project.find({ authorId: userId })
        .populate('authorId', '-password')
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      Project.countDocuments({ authorId: userId })
    ]);

    const meta = getPaginationMeta(page, limit, total);

    res.json({
      ...formatResponse(true, { projects, ...meta }),
      message: 'User projects retrieved successfully'
    });
  } catch (error) {
    console.error('Get projects by user error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};
