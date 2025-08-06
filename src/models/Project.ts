import mongoose, { Schema, Document } from 'mongoose';
import { IProject } from '../types';

export interface IProjectDocument extends Omit<IProject, '_id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const ProjectSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [100, 'Title must not exceed 100 characters']
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: [2000, 'Description must not exceed 2000 characters']
    },
    imageUrl: {
      type: String,
      validate: {
        validator: function(v: string) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'Image URL must be a valid URL'
      }
    },
    githubUrl: {
      type: String,
      validate: {
        validator: function(v: string) {
          return !v || /^https?:\/\/(www\.)?github\.com\/.+/.test(v);
        },
        message: 'GitHub URL must be a valid GitHub repository URL'
      }
    },
    liveUrl: {
      type: String,
      validate: {
        validator: function(v: string) {
          return !v || /^https?:\/\/.+/.test(v);
        },
        message: 'Live URL must be a valid URL'
      }
    },
    technologies: [{
      type: String,
      required: true,
      trim: true
    }],
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Author is required']
    }
  },
  {
    timestamps: true,
    toJSON: {
      transform: function(doc: any, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        
        // Transform authorId to author when populated
        if (ret.authorId && typeof ret.authorId === 'object') {
          ret.author = ret.authorId;
          delete ret.authorId;
        }
        
        return ret;
      }
    }
  }
);

// Indexes for better query performance
ProjectSchema.index({ authorId: 1 });
ProjectSchema.index({ technologies: 1 });
ProjectSchema.index({ createdAt: -1 });
ProjectSchema.index({ title: 'text', description: 'text' });

export default mongoose.model<IProjectDocument>('Project', ProjectSchema);
