module.exports.createReview = async (req, res) => {
    const campground = await Campgrounds.findById(req.params.id);
    const Campgrounds = require('../models/campground');
    const Review = require('../models/review');
    const review = new Review(req.body.review);
    review.author = req.user._id;
    campground.reviews.push(review);
    await review.save();
    await campground.save();
    req.flash('success', 'Created new review!');
    res.redirect(`/campgrounds/${campground._id}`);
};
module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;
    await Campgrounds.findByIdAndUpdate(id);
    req.flash('success', 'Deleted review!');
    await Review.findByIdAndDelete(reviewId);
    res.redirect(`/campgrounds/${id}`);
}