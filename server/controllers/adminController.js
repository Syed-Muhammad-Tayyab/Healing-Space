const User = require('../models/User');
const Appointment = require('../models/Appointment');

const getAllUsers = async (req, res) => {
    const users = await User.find().select('-password');
    res.status(200).json({ success: true, count: users.length, data: users });
};

const getAllAppointments = async (req, res) => {
    const appointments = await Appointment.find().populate('userId counselorId');
    res.status(200).json({ success: true, count: appointments.length, data: appointments });
};

const deleteUser = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'User deleted' });
};

const getStats = async (req, res) => {
    const studentCount = await User.countDocuments({ role: 'student' });
    const counselorCount = await User.countDocuments({ role: 'counselor' });
    const appointmentCount = await Appointment.countDocuments();
    const pendingAppointments = await Appointment.countDocuments({ status: 'pending' });
    const pendingCounselors = await User.countDocuments({ role: 'counselor', isApproved: false });

    res.status(200).json({
        success: true,
        data: { students: studentCount, counselors: counselorCount, appointments: appointmentCount, pending: pendingAppointments, pendingCounselors }
    });
};

const getPendingCounselors = async (req, res) => {
    const counselors = await User.find({ role: 'counselor', isApproved: false });
    res.status(200).json({ success: true, count: counselors.length, data: counselors });
};

const approveCounselor = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, { isApproved: true });
    res.status(200).json({ success: true, message: 'Counselor approved' });
};

const rejectCounselor = async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Counselor rejected' });
};

module.exports = {
    getAllUsers, getAllAppointments, deleteUser, getStats, 
    getPendingCounselors, approveCounselor, rejectCounselor
};