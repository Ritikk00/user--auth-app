exports.getCurrentUser = async (req, res, next) => {
    try {
        if (!req.user) {
            return res.status(401).json({ message: 'Unauthorized access' });
        }

        res.json({
            message: 'User information retrieved successfully',
            user: req.user
        });
    } catch (error) {
        next(error);
    }
};
