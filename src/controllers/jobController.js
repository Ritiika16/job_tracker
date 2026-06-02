const Job = require("../models/Job");
const Application = require("../models/Application");

const createJob = async (req, res) => {

  try {

    const {
      title,
      company,
      location,
      salary,
      description,
      skillsRequired,
    } = req.body;

    const job = await Job.create({
      title,
      company,
      location,
      salary,
      description,
      skillsRequired,
      createdBy: req.user._id,
    });

    res.status(201).json(job);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


const getAllJobs = async (req, res) => {
     try {

    const search = req.query.search || "";
    const location = req.query.location || "";
    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 5;
    const skip = (page - 1) * limit;
    

    const query = {
      $or: [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          company: {
            $regex: search,
            $options: "i",
          },
        },
        
        {
          skillsRequired: {
            $regex: search,
            $options: "i",
          },
        }
      ],

      location: {
        $regex: location,
        $options: "i",
      },
    };

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalJobs = await Job.countDocuments(query);

    res.status(200).json({
      totalJobs,
      currentPage: page,
      totalPages: Math.ceil(totalJobs / limit),
      jobs});

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
}


const applyToJob = async (req, res) => {

  try {

    const jobId = req.params.id;

    const { resumeLink } = req.body;

    const alreadyApplied =
      await Application.findOne({
        userId: req.user._id,
        jobId,
      });

    if (alreadyApplied) {
      return res.status(400).json({
        message: "Already applied",
      });
    }

    const application =
      await Application.create({
        userId: req.user._id,
        jobId,
        resumeLink,
      });

    res.status(201).json(application);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const updateJob = async (req, res) => {

  try {

    const updatedJob =
      await Job.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    if (!updatedJob) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json(updatedJob);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};


const getMyApplications = async (req, res) => {

  try {

    const applications =
      await Application.find({
        userId: req.user._id,
      })
      .populate("jobId");

    res.status(200).json(applications);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

const deleteJob = async (req, res) => {

  try {

    const deletedJob =
      await Job.findByIdAndDelete(
        req.params.id
      );

    if (!deletedJob) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json({
      message: "Job deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

module.exports = {
    createJob,
    getAllJobs,
    applyToJob,
    getMyApplications,
    updateJob,
    deleteJob,
};