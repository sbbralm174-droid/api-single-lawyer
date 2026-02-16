import mongoose from 'mongoose';

const contactInfoSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['office', 'phone', 'email', 'hours', 'social', 'map']
  },
  title: {
    type: String,
    required: true
  },
  details: [{
    type: String,
    required: true
  }],
  icon: {
    type: String,
    default: 'FiMapPin'
  },
  iconColor: {
    type: String,
    default: 'text-blue-600'
  },
  bgColor: {
    type: String,
    default: 'bg-blue-100'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  order: {
    type: Number,
    default: 0
  },
  metadata: {
  type: Object,
  default: {}
}

}, {
  timestamps: true
});

const ContactInfo = mongoose.models.ContactInfo || mongoose.model('ContactInfo', contactInfoSchema);
export default ContactInfo;