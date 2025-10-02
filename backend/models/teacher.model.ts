import { Schema, model, Document } from 'mongoose';

// Interface to define the Teacher document structure for TypeScript
export interface ITeacher extends Document {
  name: string;
  contactInfo: string;
  specializations: string[];
  availability: { day: string; slots: string[] }[]; // Example: { day: 'Monday', slots: ['09:00-10:00', '11:00-12:00'] }
}

// Mongoose Schema corresponding to the ITeacher interface
const TeacherSchema = new Schema<ITeacher>({
  name: {
    type: String,
    required: [true, 'Teacher name is required.'],
    trim: true,
  },
  contactInfo: {
    type: String,
    required: [true, 'Contact information is required.'],
  },
  specializations: {
    type: [String],
    default: [],
  },
  availability: {
    type: [{
      day: String,
      slots: [String]
    }],
    default: [],
  },
}, { timestamps: true }); // Automatically add createdAt and updatedAt fields

// Create and export the Mongoose model
export const Teacher = model<ITeacher>('Teacher', TeacherSchema);
