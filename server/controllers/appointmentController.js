const Appointment = require('../models/Appointment');
const User = require('../models/User');

// @desc    Book an appointment
const bookAppointment = async (req, res) => {
    try {
        console.log("========== BOOK APPOINTMENT HIT ==========");
        console.log("Body:", req.body);
        console.log("User:", req.user);

        const { counselorId, date, time, concern } = req.body;

        if (!counselorId || !date || !time || !concern) {
            return res.status(400).json({
                success: false,
                message: 'Please add all fields'
            });
        }

        const counselor = await User.findById(counselorId);

        if (!counselor || counselor.role !== 'counselor') {
            return res.status(400).json({
                success: false,
                message: 'Invalid counselor'
            });
        }

        if (!req.user || !req.user.id) {
            return res.status(401).json({
                success: false,
                message: "User not authenticated"
            });
        }

        const appointment = new Appointment({
            userId: req.user.id,
            counselorId,
            date,
            time,
            concern,
            status: "pending"
        });

        await appointment.save();

        console.log("Appointment saved successfully!");
        console.log(appointment);

        res.status(201).json({
            success: true,
            data: appointment
        });

    } catch (error) {
        console.error("BOOK APPOINTMENT ERROR:");
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get my appointments
const getMyAppointments = async (req, res) => {
    try {

        const appointments = await Appointment.find({
            userId: req.user.id
        })
            .populate('counselorId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get appointments for counselor
const getCounselorAppointments = async (req, res) => {
    try {

        const appointments = await Appointment.find({
            counselorId: req.user.id
        })
            .populate('userId', 'name email')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            data: appointments
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update appointment status
const updateAppointmentStatus = async (req, res) => {
    try {

        const { status } = req.body;

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        appointment.status = status;

        await appointment.save();

        res.status(200).json({
            success: true,
            data: appointment
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    bookAppointment,
    getMyAppointments,
    getCounselorAppointments,
    updateAppointmentStatus
};