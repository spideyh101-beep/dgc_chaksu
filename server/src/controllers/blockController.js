const Block = require('../models/Block');

exports.getBlocks = async (req, res) => {
  try {
    const blocks = await Block.find({ status: 'active' })
      .sort({ name: 1 });
    
    res.status(200).json({
      success: true,
      data: blocks,
      message: 'Blocks fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching blocks',
      error: error.message,
    });
  }
};

exports.getBlockById = async (req, res) => {
  try {
    const block = await Block.findById(req.params.id);
    
    if (!block) {
      return res.status(404).json({
        success: false,
        message: 'Block not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: block,
      message: 'Block fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching block',
      error: error.message,
    });
  }
};

exports.getBlockBySlug = async (req, res) => {
  try {
    const block = await Block.findOne({ slug: req.params.slug });
    
    if (!block) {
      return res.status(404).json({
        success: false,
        message: 'Block not found',
      });
    }
    
    res.status(200).json({
      success: true,
      data: block,
      message: 'Block fetched successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching block',
      error: error.message,
    });
  }
};
