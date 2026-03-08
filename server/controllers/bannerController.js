const { Banner, Product } = require('../models/index');

// @route   GET api/banners
// @desc    Get all active banners
// @access  Public
exports.getBanners = async (req, res) => {
    try {
        const banners = await Banner.findAll({
            where: { is_active: true },
            include: [{ model: Product, attributes: ['name', 'price', 'image_url'] }]
        });
        res.json(banners);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   POST api/banners
// @desc    Add new banner
// @access  Private/Admin
exports.addBanner = async (req, res) => {
    try {
        const newBanner = await Banner.create(req.body);
        res.json(newBanner);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// @route   DELETE api/banners/:id
// @desc    Delete a banner
// @access  Private/Admin
exports.deleteBanner = async (req, res) => {
    try {
        const banner = await Banner.findByPk(req.params.id);
        if (!banner) {
            return res.status(404).json({ msg: 'Banner not found' });
        }
        await banner.destroy();
        res.json({ msg: 'Banner removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
