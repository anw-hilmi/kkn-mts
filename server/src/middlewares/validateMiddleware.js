import InvariantError from "../exceptions/invariantError.js";

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true,
  });

  if (error) {
    const message = error.details.map((d) => d.message).join(", ");
    return next(new InvariantError(message));
  }

  req.body = value;
  next();
};

export default validate;
