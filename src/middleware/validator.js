
const validator = (schema) => {
  return async (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
       return res.status(400).json({ message: error.message });//throw new CustomError(error.message, 400);
    }

    next();
  };
};

export default validator;
