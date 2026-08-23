const Facility = require('../models/Facility');

exports.getFacilities = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, department } = req.query;
    
    const query = { status: 'active' };
    
    if (type) query.type = type;
    if (department) query.department = department;
    
    const facilities = await Facility.find(query)
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .populate('department', 'name slug')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });
    
    const count = await Facility.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: facilities,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
      },
      message: 'Facilities fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching facilities',
      error: error.message,
    });
  }
};

exports.getFacilityById = async (req, res) => {
  try {
    const facility = await Facility.findById(req.params.id)
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('room', 'name roomNumber')
      .populate('department', 'name slug description');
    
    if (!facility) {
      return res.status(404).json({
        success: false,
        message: 'Facility not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: facility,
      message: 'Facility fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching facility',
      error: error.message,
    });
  }
};

exports.getFacilityBySlug = async (req, res) => {
  try {
    const facility = await Facility.findOne({ slug: req.params.slug })
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('room', 'name roomNumber')
      .populate('department', 'name slug description');
    
    if (!facility) {
      return res.status(404).json({
        success: false,
        message: 'Facility not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: facility,
      message: 'Facility fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching facility',
      error: error.message,
    });
  }
};
