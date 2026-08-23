const Floor = require('../models/Floor');

exports.getFloors = async (req, res) => {
  try {
    const { block } = req.query;
    
    const query = { status: 'active' };
    if (block) {
      query.block = block;
    }
    
    const floors = await Floor.find(query)
      .populate('block', 'name slug')
      .sort({ floorNumber: 1 });
    
    res.status(200).json({
      success: true,
      data: floors,
      message: 'Floors fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching floors',
      error: error.message,
    });
  }
};

exports.getFloorById = async (req, res) => {
  try {
    const floor = await Floor.findById(req.params.id)
      .populate('block', 'name slug description');
    
    if (!floor) {
      return res.status(404).json({
        success: false,
        message: 'Floor not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: floor,
      message: 'Floor fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching floor',
      error: error.message,
    });
  }
};
