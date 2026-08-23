const Room = require('../models/Room');

exports.getRooms = async (req, res) => {
  try {
    const { page = 1, limit = 10, block, floor, type, department } = req.query;
    
    const query = { status: 'active' };
    
    if (block) query.block = block;
    if (floor) query.floor = floor;
    if (type) query.type = type;
    if (department) query.department = department;
    
    const rooms = await Room.find(query)
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .populate('department', 'name slug')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });
    
    const count = await Room.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: rooms,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
      },
      message: 'Rooms fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching rooms',
      error: error.message,
    });
  }
};

exports.searchRooms = async (req, res) => {
  try {
    const { q = '' } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.status(200).json({
        success: true,
        data: [],
        message: 'Search query is required',
      });
    }
    
    const searchRegex = new RegExp(q, 'i');
    
    const rooms = await Room.find({
      status: 'active',
      $or: [
        { name: searchRegex },
        { roomNumber: searchRegex },
        { description: searchRegex },
      ],
    })
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .populate('department', 'name slug')
      .limit(20)
      .sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: rooms,
      message: 'Search completed successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching rooms',
      error: error.message,
    });
  }
};

exports.getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id)
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('department', 'name slug description');
    
    if (!room) {
      return res.status(404).json({
        success: false,
        message: 'Room not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: room,
      message: 'Room fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching room',
      error: error.message,
    });
  }
};
