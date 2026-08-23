const Faculty = require('../models/Faculty');

exports.getFaculty = async (req, res) => {
  try {
    const { page = 1, limit = 10, department } = req.query;
    
    const query = { status: 'active' };
    if (department) {
      query.department = department;
    }
    
    const faculty = await Faculty.find(query)
      .populate('department', 'name slug')
      .populate('officeRoom', 'name roomNumber block')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ name: 1 });
    
    const count = await Faculty.countDocuments(query);
    
    res.status(200).json({
      success: true,
      data: faculty,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
      },
      message: 'Faculty fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty',
      error: error.message,
    });
  }
};

exports.getFacultyById = async (req, res) => {
  try {
    const faculty = await Faculty.findById(req.params.id)
      .populate('department', 'name slug description')
      .populate('officeRoom', 'name roomNumber block');
    
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty member not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: faculty,
      message: 'Faculty fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching faculty',
      error: error.message,
    });
  }
};

exports.searchFaculty = async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required',
      });
    }
    
    const searchRegex = new RegExp(q, 'i');
    
    const faculty = await Faculty.find({
      $or: [
        { name: searchRegex },
        { designation: searchRegex },
      ],
      status: 'active',
    })
      .populate('department', 'name slug')
      .limit(20);
    
    res.status(200).json({
      success: true,
      data: faculty,
      message: 'Faculty search completed successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error searching faculty',
      error: error.message,
    });
  }
};
