const Joi = require('joi');

const generalSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email().required(),
  phone: Joi.string().required(),
  organization: Joi.string().allow('', null),
  cityCountry: Joi.string().required(),
  serviceInterest: Joi.array()
    .items(Joi.string().valid('Enroll in Virtual Academy', 'Request Cybersecurity Services'))
    .min(1)
    .max(2)
    .required(),
  referralSource: Joi.string().required(),

  // Common to all
  hasFiles: Joi.boolean().default(false),
  additionalInfo: Joi.string().allow('', null),
  mentorshipInterest: Joi.boolean(),
  subscribe: Joi.boolean().default(false),

  // Virtual Academy
  courseInterest: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  experienceLevel: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  learningMode: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  motivation: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  careerSupport: Joi.string().valid('Yes', 'No', 'Maybe later').when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  startDate: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Enroll in Virtual Academy', 'Both')).has('Enroll in Virtual Academy').required(),
    then: Joi.required()
  }),
  questions: Joi.string().allow('', null),

  // Cybersecurity
  cyberServices: Joi.array().items(Joi.string()).when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  cyberChallenge: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  businessType: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  staffSize: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  existingProvider: Joi.string().valid('Yes', 'No', 'Partially').when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  engagementModel: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  projectStart: Joi.string().when('serviceInterest', {
    is: Joi.array().items(Joi.string().valid('Request Cybersecurity Services', 'Both')).has('Request Cybersecurity Services').required(),
    then: Joi.required()
  }),
  budget: Joi.string().allow('', null)
});

module.exports = generalSchema;
