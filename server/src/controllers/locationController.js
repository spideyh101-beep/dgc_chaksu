const Location = require('../models/Location');

exports.getLocations = async (req, res) => {
  try {
    const { page = 1, limit = 10, type, block, department } = req.query;
    
    const query = { status: 'active' };
    
    if (type) query.type = type;
    if (block) query.block = block;
    if (department) query.department = department;
    
    const locations = await Location.find(query)
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .populate('department', 'name slug')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });
    
    const count = await Location.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: locations,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
      },
      message: 'Locations fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching locations',
      error: error.message,
    });
  }
};

exports.getLocationById = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id)
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('department', 'name slug description')
      .populate('room', 'name roomNumber');
    
    if (!location) {
      return res.status(404).json({
        success: false,
        message: 'Location not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: location,
      message: 'Location fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching location',
      error: error.message,
    });
  }
};

exports.searchLocations = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }
    
    const searchRegex = new RegExp(q, 'i');
    
    const locations = await Location.find({
      $or: [
        { name: searchRegex },
        { description: searchRegex },
        { roomNumber: searchRegex },
      ],
      status: 'active',
    })
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .populate('department', 'name slug')
      .limit(20);
    
    res.status(200).json({
      success: true,
      data: locations,
      message: 'Search completed successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching locations',
      error: error.message,
    });
  }
};
