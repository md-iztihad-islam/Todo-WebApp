export const validate = (schema) => {
    return async (req, res, next) => {
        try {
            schema.parse(req.body);
            next();
        } catch (error) {
            return res.status(400).json({
                success: false,
                message: error.errors ? error.errors[0] : "Zod Validation error",
                errors: error.errors
            });
        }
    }
}