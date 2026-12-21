import Joi from "joi";

export const siteDataSchema = Joi.object({
  profile: Joi.object({
    fullName: Joi.string().required(),
    npsn: Joi.string().required(),
    status: Joi.string().required(),
    foundation: Joi.string().required(),
    accreditation: Joi.string().required(),
    accreditationBadge: Joi.string().max(5).required(),
    visionQuote: Joi.string().required(),
    missions: Joi.array().items(Joi.string().allow("")).required(),
  }).required(),

  stats: Joi.object({
    students: Joi.number().integer().min(0).required(),
    teachers: Joi.number().integer().min(0).required(),
    classes: Joi.number().integer().min(0).required(),
  }).required(),

  spmb: Joi.object({
    badge: Joi.string().required(),
    registrationUrl: Joi.string().uri().allow("").required(),
    brochureImage: Joi.string().allow("").required(),
  }).required(),

  contact: Joi.object({
    whatsapp: Joi.string().allow(""),
    whatsappDisplay: Joi.string().required(),
    email: Joi.string().email().required(),
    operatingHours: Joi.array().items(Joi.string().allow("")).required(),
    socials: Joi.object({
      instagram: Joi.string().uri().allow(""),
      facebook: Joi.string().uri().allow(""),
      tiktok: Joi.string().uri().allow(""),
    }).required(),
  }).required(),

  activities: Joi.array()
    .items(
      Joi.object({
        id: Joi.alternatives().try(Joi.number(), Joi.string()).optional(),
        title: Joi.string().required(),
        desc: Joi.string().allow(""),
        image: Joi.string().allow(""),
      }),
    )
    .default([]),

  achievements: Joi.array()
    .items(
      Joi.object({
        id: Joi.alternatives().try(Joi.number(), Joi.string()).optional(),
        medal: Joi.string().allow(""),
        studentName: Joi.string().allow(""),

        title: Joi.string().required(),
        year: Joi.string().allow(""),
        image: Joi.string().allow(""),
      }),
    )
    .default([]),

  faqs: Joi.array()
    .items(
      Joi.object({
        id: Joi.alternatives().try(Joi.number(), Joi.string()).optional(),
        question: Joi.string().required(),
        answer: Joi.string().allow(""),
      }),
    )
    .default([]),
});
