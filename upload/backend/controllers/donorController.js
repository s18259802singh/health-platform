// Handles: searching for blood donors by blood group and/or location.
// This is the "AJAX search" feature, done the React way - the frontend calls this
// API through Axios every time the search box changes, and the list updates
// without a page reload.

const User = require('../models/User');
const escapeRegex = require('../utils/escapeRegex');

// GET /api/donors?bloodGroup=B+&location=Surat
const searchDonors = async (req, res) => {
  try {
    const { bloodGroup, location } = req.query;

    const filter = { isDonor: true };
    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (location) filter.location = { $regex: escapeRegex(location), $options: 'i' }; // case-insensitive partial match

    // The donor map only needs a count per town, so it asks for a summary:
    // towns only, without names or phone numbers.
    if (req.query.summary) {
      const towns = await User.find(filter).select('location -_id');
      return res.json(towns);
    }

    // Results are capped so the whole register (with phone numbers) cannot be
    // downloaded in one request. Use the blood group or town filter to narrow it.
    const donors = await User.find(filter)
      .select('name bloodGroup phone location')
      .sort({ name: 1 })
      .limit(200);
    res.json(donors);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { searchDonors };
