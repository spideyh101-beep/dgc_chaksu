const Department = require('../models/Department');

exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find({ status: 'active' })
      .populate('block', 'name slug')
      .populate('floor', 'floorNumber')
      .sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: departments,
      message: 'Departments fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching departments',
      error: error.message,
    });
  }
};

exports.getDepartmentById = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id)
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('officeRoom', 'name roomNumber');
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: department,
      message: 'Department fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching department',
      error: error.message,
    });
  }
};

exports.getDepartmentBySlug = async (req, res) => {
  try {
    const department = await Department.findOne({ slug: req.params.slug })
      .populate('block', 'name slug description')
      .populate('floor', 'floorNumber description')
      .populate('officeRoom', 'name roomNumber');
    
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: department,
      message: 'Department fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching department',
      error: error.message,
    });
  }
};
