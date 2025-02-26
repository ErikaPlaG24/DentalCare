const Diagnostic = require('../models/diagnostic');

exports.createDiagnostic = async (req, res) => {
  try {
    const diagnostic = new Diagnostic(req.body);
    await diagnostic.save();
    res.status(201).send(diagnostic);
  } catch (error) {
    res.status(400).send(error);
  }
};



exports.getDiagnostics = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const diagnostics = await Diagnostic.find()
      .skip((page - 1) * limit)
      .limit(parseInt(limit, 10));

    const totalDiagnostics = await Diagnostic.countDocuments();

    res.status(200).json({
      total: totalDiagnostics,
      page: parseInt(page, 10),
      limit: parseInt(limit, 10),
      diagnostics,
    });
  } catch (error) {
    next(error);
  }
};


//exports.getDiagnostics = async (req, res) => {
// try {
//    const diagnostics = await Diagnostic.find();
//    res.status(200).send(diagnostics);
//  } catch (error) {
//    res.status(500).send(error);
//  }
//};



exports.updateDiagnostic = async (req, res) => {
    try {
      const diagnostic = await Diagnostic.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!diagnostic) {
        return res.status(404).send('Diagnostico no encontradod');
      }
      res.status(200).send(diagnostic);
    } catch (error) {
      res.status(500).send(error);
    }
  };
  
  exports.deleteDiagnostic = async (req, res) => {
    try {
      const diagnostic = await Diagnostic.findByIdAndDelete(req.params.id);
      if (!diagnostic) {
        return res.status(404).send('Diagnostico no encontrado');
      }
      res.status(200).send();
    } catch (error) {
      res.status(404).send(error);
    }
  };

  
exports.getDiagnosticById = async (req, res) => {
  try {
    const diagnostics = await Diagnostic.findById(req.params.id);
    if (!diagnostic) {
      return res.status(404).send('Diagnostico no encontradod');
    }
    res.status(200).send(diagnostics);
  } catch (error) {
    res.status(500).send(error);
  }
};


