import { CustomError } from "../utils/customError.js";

const validator = (schema) => {
  return async (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      return next(new CustomError(error.message, 400));
    }

    next();
  };
};

export default validator;
