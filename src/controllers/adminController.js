const Application = require("../models/Application");

const getJobApplicants = async (req, res) => {

  try {

    const jobId = req.params.id;

    const applications =
      await Application.find({ jobId })
      .populate("userId", "name email")
      .populate("jobId", "title company");

    res.status(200).json(applications);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


const updateApplicationStatus =
  async (req, res) => {

    try {

      const applicationId = req.params.id;

      const { status } = req.body;

      const application =
        await Application.findById(applicationId);

      if (!application) {
        return res.status(404).json({
          message: "Application not found",
        });
      }

      application.status = status;

      await application.save();

      res.status(200).json({
        message: "Status updated",
        application,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }
}; 
module.exports = {
  getJobApplicants,
  updateApplicationStatus,
};