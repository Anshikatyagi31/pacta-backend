import { Request, Response } from 'express';
import { Comment, Project } from '../models';
import { getPagination, buildSortObject, formatResponse, getPaginationMeta } from '../utils';

interface AuthRequest extends Request {
  user?: any;
}

export const createComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { content, projectId } = req.body;
    const authorId = req.user._id;

    // Validation
    if (!content || !projectId) {
      res.status(400).json({
        success: false,
        message: 'Content and project ID are required'
      });
      return;
    }

    // Check if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Project not found'));
      return;
    }

    const comment = new Comment({
      content,
      projectId,
      authorId
    });

    await comment.save();

    // Populate author information
    await comment.populate('authorId', '-password');

    res.status(201).json(formatResponse(
      true, 
      { comment }, 
      'Comment created successfully'
    ));
  } catch (error) {
    console.error('Create comment error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const getCommentsByProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;
    const { page, limit, skip } = getPagination(req.query);
    const sortObj = buildSortObject(req.query.sort as string, req.query.order as 'asc' | 'desc');

    // Check if project exists
    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Project not found'));
      return;
    }

    // Get comments and total count
    const [comments, total] = await Promise.all([
      Comment.find({ projectId })
        .populate('authorId', '-password')
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      Comment.countDocuments({ projectId })
    ]);

    const meta = getPaginationMeta(page, limit, total);

    res.json({
      ...formatResponse(true, { comments, ...meta }),
      message: 'Comments retrieved successfully'
    });
  } catch (error) {
    console.error('Get comments error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const updateComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user._id;

    if (!content) {
      res.status(400).json({
        success: false,
        message: 'Content is required'
      });
      return;
    }

    // Find comment and check ownership
    const comment = await Comment.findById(id);
    if (!comment) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Comment not found'));
      return;
    }

    if (comment.authorId.toString() !== userId.toString()) {
      res.status(403).json(formatResponse(false, undefined, undefined, 'Not authorized to update this comment'));
      return;
    }

    const updatedComment = await Comment.findByIdAndUpdate(
      id,
      { content },
      { new: true, runValidators: true }
    ).populate('authorId', '-password');

    res.json(formatResponse(true, { comment: updatedComment }, 'Comment updated successfully'));
  } catch (error) {
    console.error('Update comment error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};

export const deleteComment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Find comment and check ownership
    const comment = await Comment.findById(id);
    if (!comment) {
      res.status(404).json(formatResponse(false, undefined, undefined, 'Comment not found'));
      return;
    }

    if (comment.authorId.toString() !== userId.toString()) {
      res.status(403).json(formatResponse(false, undefined, undefined, 'Not authorized to delete this comment'));
      return;
    }

    await Comment.findByIdAndDelete(id);

    res.json(formatResponse(true, undefined, 'Comment deleted successfully'));
  } catch (error) {
    console.error('Delete comment error:', error);
    res.status(500).json(formatResponse(false, undefined, undefined, 'Internal server error'));
  }
};
